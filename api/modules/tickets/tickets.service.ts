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
}