import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DatabaseService } from '../../database/database.service.js';
import { normalizeEmail } from '../../lib/formatters.js';

@Injectable()
export class TicketsService {
  constructor(private db: DatabaseService) {}

  async getTicketsByEmail(email: string, status?: string) {
    return this.db.ticket.findMany({
      where: {
        order: { buyerEmail: normalizeEmail(email) },
        ...(status ? { status } : {}),
      },
      include: { ticketTier: { include: { event: true } }, order: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getMyTickets(userId: string, email: string, status?: string) {
    return this.db.ticket.findMany({
      where: {
        OR: [{ userId }, { order: { buyerEmail: normalizeEmail(email) } }],
        ...(status ? { status } : {}),
      },
      include: { ticketTier: { include: { event: true } }, order: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getTicketByCode(
    ticketCode: string,
    requester: { userId: string; email: string; role: string },
  ) {
    const cleanCode = ticketCode.trim().toUpperCase();
    const ticket = await this.db.ticket.findUnique({
      where: { ticketCode: cleanCode },
      include: { ticketTier: { include: { event: true } }, order: true },
    });
    if (!ticket) throw new NotFoundException('Kode QR tiket tidak ditemukan.');

    const isStaffOrAdmin = requester.role === 'STAFF' || requester.role === 'ADMIN';
    const isOwner =
      ticket.userId === requester.userId ||
      ticket.order.buyerEmail === normalizeEmail(requester.email);
    if (!isStaffOrAdmin && !isOwner) {
      throw new ForbiddenException('Anda tidak berhak melihat tiket ini.');
    }
    return ticket;
  }

  async scanTicket(ticketCode: string) {
    const cleanCode = ticketCode.trim().toUpperCase();
    const updated = await this.db.ticket.updateMany({
      where: { ticketCode: cleanCode, status: 'VALID' },
      data: { status: 'USED', checkedInAt: new Date() },
    });

    if (updated.count === 0) {
      const existing = await this.db.ticket.findUnique({ where: { ticketCode: cleanCode } });
      if (!existing) {
        throw new NotFoundException('Kode QR tiket tidak terdaftar di sistem.');
      }
      if (existing.status === 'CANCELLED') {
        throw new BadRequestException(`Tiket ${cleanCode} telah DIBATALKAN dan tidak berlaku.`);
      }
      throw new BadRequestException(
        `Tiket ${cleanCode} SUDAH DIGUNAKAN pada ${existing.checkedInAt?.toISOString()}`,
      );
    }

    return this.db.ticket.findUnique({
      where: { ticketCode: cleanCode },
      include: { ticketTier: { include: { event: true } }, order: true },
    });
  }

  async getGateStats(eventId?: string) {
    const whereBase = eventId ? { ticketTier: { eventId } } : {};
    const [totalValid, totalUsed, totalCancelled] = await Promise.all([
      this.db.ticket.count({ where: { ...whereBase, status: 'VALID' } }),
      this.db.ticket.count({ where: { ...whereBase, status: 'USED' } }),
      this.db.ticket.count({ where: { ...whereBase, status: 'CANCELLED' } }),
    ]);

    const totalActive = totalValid + totalUsed;
    return {
      totalValid,
      totalUsed,
      totalCancelled,
      totalActive,
      checkInRate: totalActive > 0 ? Number(((totalUsed / totalActive) * 100).toFixed(1)) : 0,
    };
  }

  async getRecentCheckIns(limit = 15) {
    return this.db.ticket.findMany({
      where: { status: 'USED', checkedInAt: { not: null } },
      include: { ticketTier: { include: { event: true } } },
      orderBy: { checkedInAt: 'desc' },
      take: Math.min(Math.max(limit, 1), 50),
    });
  }
}