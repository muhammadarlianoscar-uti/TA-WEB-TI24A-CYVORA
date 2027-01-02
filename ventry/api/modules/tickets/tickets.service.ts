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
    const ticket = await this.db.ticket.findUnique({
      where: { ticketCode: cleanCode },
      include: { ticketTier: { include: { event: true } } },
    });
    if (!ticket) throw new NotFoundException('Kode QR tiket tidak terdaftar di sistem.');
    if (ticket.status === 'USED') {
      throw new BadRequestException(
        `Tiket ${cleanCode} SUDAH DIGUNAKAN pada ${ticket.checkedInAt?.toISOString()}`,
      );
    }
    return this.db.ticket.update({
      where: { id: ticket.id },
      data: { status: 'USED', checkedInAt: new Date() },
      include: { ticketTier: { include: { event: true } } },
    });
  }
}