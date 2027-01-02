var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, ForbiddenException, Injectable, NotFoundException, } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service.js';
import { generateOrderCode, generateTicketCode, normalizeEmail, } from '../../lib/formatters.js';
const MAX_TICKETS_PER_ORDER = 10;
let OrdersService = class OrdersService {
    db;
    constructor(db) {
        this.db = db;
    }
    async createOrder(payload) {
        const mergedMap = new Map();
        for (const item of payload.items) {
            mergedMap.set(item.ticketTierId, (mergedMap.get(item.ticketTierId) || 0) + item.quantity);
        }
        const totalQty = Array.from(mergedMap.values()).reduce((sum, q) => sum + q, 0);
        if (totalQty > MAX_TICKETS_PER_ORDER) {
            throw new BadRequestException(`Maksimal pembelian ${MAX_TICKETS_PER_ORDER} tiket per transaksi.`);
        }
        const cleanEmail = normalizeEmail(payload.buyerEmail);
        return this.db.$transaction(async (tx) => {
            const event = await tx.event.findUnique({
                where: { id: payload.eventId },
            });
            if (!event || event.status !== 'PUBLISHED') {
                throw new BadRequestException('Acara tidak ditemukan atau belum dibuka untuk penjualan.');
            }
            let totalAmount = 0;
            const orderItemsData = [];
            const ticketsToCreate = [];
            for (const [ticketTierId, quantity] of mergedMap.entries()) {
                const tier = await tx.ticketTier.findUnique({
                    where: { id: ticketTierId },
                });
                if (!tier || tier.eventId !== event.id) {
                    throw new BadRequestException('Kategori tiket tidak valid untuk acara ini.');
                }
                const affectedRows = await tx.$executeRaw `
          UPDATE "TicketTier"
          SET "sold" = "sold" + ${quantity}
          WHERE "id" = ${tier.id} AND ("quota" - "sold") >= ${quantity}
        `;
                if (affectedRows === 0) {
                    const remaining = Math.max(0, tier.quota - tier.sold);
                    throw new BadRequestException(`Stok tiket ${tier.name} tersisa ${remaining}.`);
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
    async getOrdersByEmail(email) {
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
    async getMyOrders(userId, email) {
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
    async getOrderByCode(orderCode, requester) {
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
        const isOwner = order.userId === requester.userId ||
            order.buyerEmail === normalizeEmail(requester.email);
        if (!isOwner && requester.role !== 'ADMIN') {
            throw new ForbiddenException('Anda tidak memiliki akses ke pesanan ini.');
        }
        return order;
    }
    async cancelOrder(orderId, requester) {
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
            const isOwner = order.userId === requester.userId ||
                order.buyerEmail === normalizeEmail(requester.email);
            if (!isOwner && requester.role !== 'ADMIN') {
                throw new ForbiddenException('Anda tidak berhak membatalkan pesanan ini.');
            }
            if (order.paymentStatus === 'CANCELLED') {
                throw new BadRequestException('Pesanan sudah dibatalkan sebelumnya.');
            }
            if (order.tickets.some((t) => t.status === 'USED')) {
                throw new BadRequestException('Pesanan tidak dapat dibatalkan karena tiket sudah digunakan.');
            }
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
            await tx.ticket.updateMany({
                where: { orderId: order.id },
                data: { status: 'CANCELLED' },
            });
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
};
OrdersService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [DatabaseService])
], OrdersService);
export { OrdersService };
//# sourceMappingURL=orders.service.js.map