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

    return { totalUsers, totalEvents, totalOrders, totalTickets };
  }

  async getAllOrders() {
    return this.db.order.findMany({
      include: {
        event: true,
        items: { include: { ticketTier: true } },
        tickets: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  // Menambahkan event baru
  async createEvent(data: any) {
    return this.db.event.create({
      data: {
        title: data.title,
        slug:
          data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') +
          '-' +
          Date.now(),
        description: data.description,
        venue: data.venue,
        city: data.city,
        eventDate: new Date(data.eventDate),
        posterUrl:
          data.posterUrl ||
          '/assets/images/hero_mainstage_concert_1797145738997.jpg',
        categoryId: data.categoryId,
        tiers: { create: data.tiers || [] },
      },
      include: { tiers: true, category: true },
    });
  }

  // Menghapus event berdasarkan ID
  async deleteEvent(id: string) {
    return this.db.event.delete({
      where: { id },
    });
  }
}