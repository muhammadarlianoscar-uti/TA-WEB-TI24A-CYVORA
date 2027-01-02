import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { DatabaseService } from '../../database/database.service.js';
import { slugify } from '../../lib/formatters.js';
import {
  CreateEventDto,
  TicketTierDto,
  UpdateEventDto,
  UpdateTicketTierDto,
} from './dto/admin-event.dto.js';
import { UpdateSiteSettingDto } from './dto/admin-management.dto.js';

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
  async getCategories() {
    return this.db.eventCategory.findMany({
      include: { _count: { select: { events: true } } },
      orderBy: { name: 'asc' },
    });
  }

  async createCategory(name: string) {
    const slug = slugify(name);
    const existing = await this.db.eventCategory.findFirst({
      where: { OR: [{ name: name.trim() }, { slug }] },
    });
    if (existing) throw new ConflictException('Kategori tersebut sudah tersedia.');
    return this.db.eventCategory.create({ data: { name: name.trim(), slug } });
  }

  async updateCategory(id: string, name: string) {
    const existing = await this.db.eventCategory.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Kategori tidak ditemukan.');
    return this.db.eventCategory.update({
      where: { id },
      data: { name: name.trim(), slug: slugify(name) },
    });
  }

  async deleteCategory(id: string) {
    const category = await this.db.eventCategory.findUnique({
      where: { id },
      include: { _count: { select: { events: true } } },
    });
    if (!category) throw new NotFoundException('Kategori tidak ditemukan.');
    if (category._count.events > 0) {
      throw new BadRequestException('Kategori masih digunakan oleh acara dan tidak dapat dihapus.');
    }
    return this.db.eventCategory.delete({ where: { id } });
  }
}