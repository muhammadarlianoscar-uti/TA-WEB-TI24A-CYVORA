import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DatabaseService } from '../../database/database.service.js';
import {
  generateOrderCode,
  generateTicketCode,
  normalizeEmail,
} from '../../lib/formatters.js';

const MAX_TICKETS_PER_ORDER = 10;

@Injectable()
export class OrdersService {
  constructor(private db: DatabaseService) {}

  // CREATE ORDER
  async createOrder(payload: {
    eventId: string;
    buyerName: string;
    buyerEmail: string;
    buyerPhone: string;
    userId?: string;
    items: { ticketTierId: string; quantity: number }[];
  }) {
    const mergedMap = new Map<string, number>();

    for (const item of payload.items) {
      mergedMap.set(
        item.ticketTierId,
        (mergedMap.get(item.ticketTierId) || 0) + item.quantity,
      );
    }

    const totalQty = Array.from(mergedMap.values()).reduce(
      (sum, q) => sum + q,
      0,
    );

    if (totalQty > MAX_TICKETS_PER_ORDER) {
      throw new BadRequestException(
        `Maksimal pembelian ${MAX_TICKETS_PER_ORDER} tiket per transaksi.`,
      );
    }

    const cleanEmail = normalizeEmail(payload.buyerEmail);

    return this.db.$transaction(async (tx) => {
      const event = await tx.event.findUnique({
        where: { id: payload.eventId },
      });

      if (!event || event.status !== 'PUBLISHED') {
        throw new BadRequestException(
          'Acara tidak ditemukan atau belum dibuka untuk penjualan.',
        );
      }

      let totalAmount = 0;

      const orderItemsData: {
        ticketTierId: string;
        quantity: number;
        unitPrice: number;
      }[] = [];

      const ticketsToCreate: {
        ticketCode: string;
        holderName: string;
        ticketTierId: string;
        userId?: string;
      }[] = [];

      for (const [ticketTierId, quantity] of mergedMap.entries()) {
        const tier = await tx.ticketTier.findUnique({
          where: { id: ticketTierId },
        });

        if (!tier || tier.eventId !== event.id) {
          throw new BadRequestException(
            'Kategori tiket tidak valid untuk acara ini.',
          );
        }

        const affectedRows = await tx.$executeRaw`
          UPDATE "TicketTier"
          SET "sold" = "sold" + ${quantity}
          WHERE "id" = ${tier.id} AND ("quota" - "sold") >= ${quantity}
        `;

        if (affectedRows === 0) {
          const remaining = Math.max(0, tier.quota - tier.sold);
          throw new BadRequestException(
            `Stok tiket ${tier.name} tersisa ${remaining}.`,
          );
        }

        totalAmount += tier.price * quantity;

        orderItemsData.push({
          ticketTierId: tier.id,
          quantity,
          unitPrice: tier.price,
        });

        for (let i = 0; i < quantity; i++) {
          ticketsToCreate.push({
            ticketCode: generateTicketCode(),
            holderName: payload.buyerName.trim(),
            ticketTierId: tier.id,
            userId: payload.userId,
          });
        }
      }

      return tx.order.create({
        data: {
          orderCode: generateOrderCode(),
          buyerName: payload.buyerName.trim(),
          buyerEmail: cleanEmail,
          buyerPhone: payload.buyerPhone.trim(),
          totalAmount,
          eventId: event.id,
          userId: payload.userId,
          items: { create: orderItemsData },
          tickets: { create: ticketsToCreate },
        },
        include: {
          event: true,
          items: { include: { ticketTier: true } },
          tickets: true,
        },
      });
    });
  }

  // GET ORDERS BY EMAIL
  async getOrdersByEmail(email: string) {
    return this.db.order.findMany({
      where: { buyerEmail: normalizeEmail(email) },
      include: {
        event: true,
        items: { include: { ticketTier: true } },
        tickets: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  // GET MY ORDERS
  async getMyOrders(userId: string, email: string) {
    return this.db.order.findMany({
      where: {
        OR: [{ userId }, { buyerEmail: normalizeEmail(email) }],
      },
      include: {
        event: true,
        items: { include: { ticketTier: true } },
        tickets: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  // GET ORDER BY CODE
  async getOrderByCode(
    orderCode: string,
    requester: { userId: string; email: string; role: string },
  ) {
    const order = await this.db.order.findUnique({
      where: { orderCode },
      include: {
        event: true,
        items: { include: { ticketTier: true } },
        tickets: { include: { ticketTier: true } },
      },
    });

    if (!order) {
      throw new NotFoundException('Pesanan tidak ditemukan.');
    }

    const isOwner =
      order.userId === requester.userId ||
      order.buyerEmail === normalizeEmail(requester.email);

    if (!isOwner && requester.role !== 'ADMIN') {
      throw new ForbiddenException(
        'Anda tidak memiliki akses ke pesanan ini.',
      );
    }

    return order;
  }

  // CANCEL ORDER
  async cancelOrder(
    orderId: string,
    requester: { userId: string; email: string; role: string },
  ) {
    return this.db.$transaction(async (tx) => {
      const order = await tx.order.findUnique({
        where: { id: orderId },
        include: {
          items: true,
          tickets: true,
        },
      });

      if (!order) {
        throw new NotFoundException('Pesanan tidak ditemukan.');
      }

      const isOwner =
        order.userId === requester.userId ||
        order.buyerEmail === normalizeEmail(requester.email);

      if (!isOwner && requester.role !== 'ADMIN') {
        throw new ForbiddenException(
          'Anda tidak berhak membatalkan pesanan ini.',
        );
      }

      if (order.paymentStatus === 'CANCELLED') {
        throw new BadRequestException(
          'Pesanan sudah dibatalkan sebelumnya.',
        );
      }

      if (order.tickets.some((t) => t.status === 'USED')) {
        throw new BadRequestException(
          'Pesanan tidak dapat dibatalkan karena tiket sudah digunakan.',
        );
      }

      // Mengembalikan stok tiket.
      for (const item of order.items) {
        const tier = await tx.ticketTier.findUnique({
          where: { id: item.ticketTierId },
        });

        if (tier) {
          await tx.ticketTier.update({
            where: { id: tier.id },
            data: {
              sold: Math.max(0, tier.sold - item.quantity),
            },
          });
        }
      }

      // Membatalkan seluruh tiket dalam pesanan.
      await tx.ticket.updateMany({
        where: { orderId: order.id },
        data: { status: 'CANCELLED' },
      });

      // Memperbarui status pesanan.
      return tx.order.update({
        where: { id: order.id },
        data: {
          paymentStatus: 'CANCELLED',
        },
        include: {
          event: true,
          items: true,
          tickets: true,
        },
      });
    });
  }
}
