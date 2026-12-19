import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service';

@Injectable()
export class AdminService {
  constructor(private db: DatabaseService) {}

  async getDashboardSummary() {
    const [totalUsers, totalEvents, totalOrders, totalTickets] =
      await Promise.all([
        this.db.user.count(),
        this.db.event.count(),
        this.db.order.count(),
        this.db.ticket.count(),
      ]);

    return {
      totalUsers,
      totalEvents,
      totalOrders,
      totalTickets,
    };
  }

  async getAllOrders() {
    return this.db.order.findMany({
      include: {
        event: true,
        items: {
          include: {
            ticketTier: true,
          },
        },
        tickets: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }
}