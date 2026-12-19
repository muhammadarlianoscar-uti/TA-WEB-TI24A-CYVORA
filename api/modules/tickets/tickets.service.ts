import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service';

@Injectable()
export class TicketsService {
  constructor(private db: DatabaseService) {}

  async getTicketsByEmail(email: string) {
    return this.db.ticket.findMany({
      where: { order: { buyerEmail: email } },
      include: {
        ticketTier: { include: { event: true } },
        order: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async scanTicket(ticketCode: string) {
    const ticket = await this.db.ticket.findUnique({
      where: { ticketCode },
      include: { ticketTier: { include: { event: true } } },
    });

    if (!ticket) {
      throw new NotFoundException('Kode QR tiket tidak terdaftar di sistem.');
    }
    if (ticket.status === 'USED') {
      throw new BadRequestException(
        `Tiket ${ticketCode} SUDAH DIGUNAKAN pada ${ticket.checkedInAt?.toISOString()}`,
      );
    }

    return this.db.ticket.update({
      where: { id: ticket.id },
      data: { status: 'USED', checkedInAt: new Date() },
      include: { ticketTier: { include: { event: true } } },
    });
  }
}