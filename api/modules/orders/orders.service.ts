
import { Injectable, BadRequestException } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service';
import * as crypto from 'crypto';

@Injectable()
export class OrdersService {
  constructor(private db: DatabaseService) {}

  async createOrder(payload: {
    eventId: string;
    buyerName: string;
    buyerEmail: string;
    buyerPhone: string;
    userId?: string;
    items: { ticketTierId: string; quantity: number }[];
  }) {
    return this.db.$transaction(async (tx) => {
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

      for (const item of payload.items) {
        const tier = await tx.ticketTier.findUnique({
          where: { id: item.ticketTierId },
        });

        if (!tier) {
          throw new BadRequestException('Kategori tiket tidak valid.');
        }

        const remaining = tier.quota - tier.sold;

        if (remaining < item.quantity) {
          throw new BadRequestException(
            `Stok tiket ${tier.name} tersisa ${remaining}.`,
          );
        }

        await tx.ticketTier.update({
          where: { id: tier.id },
          data: { sold: { increment: item.quantity } },
        });

        totalAmount += tier.price * item.quantity;

        orderItemsData.push({
          ticketTierId: tier.id,
          quantity: item.quantity,
          unitPrice: tier.price,
        });

        for (let i = 0; i < item.quantity; i++) {
          ticketsToCreate.push({
            ticketCode: `VTR-${crypto.randomBytes(4).toString('hex').toUpperCase()}`,
            holderName: payload.buyerName,
            ticketTierId: tier.id,
            userId: payload.userId,
          });
        }
      }

      const orderCode = `ORD-${Date.now()}`;

      return tx.order.create({
        data: {
          orderCode,
          buyerName: payload.buyerName,
          buyerEmail: payload.buyerEmail,
          buyerPhone: payload.buyerPhone,
          totalAmount,
          eventId: payload.eventId,
          userId: payload.userId,
          items: { create: orderItemsData },
          tickets: { create: ticketsToCreate },
        },
        include: { tickets: true, event: true },
      });
    });
  }

  // Mengambil seluruh pesanan berdasarkan email pembeli
  async getOrdersByEmail(email: string) {
    return this.db.order.findMany({
      where: { buyerEmail: email },
      include: {
        event: true,
        items: {
          include: {
            ticketTier: true,
          },
        },
        tickets: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }
}
