import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service.js';

@Injectable()
export class EventsService {
  constructor(private db: DatabaseService) {}

  async findAll(search?: string, category?: string) {
    return this.db.event.findMany({
      where: {
        status: 'PUBLISHED',
        ...(category && category !== 'all'
          ? { category: { slug: category } }
          : {}),
        ...(search
          ? {
              OR: [
                { title: { contains: search } },
                { city: { contains: search } },
                { venue: { contains: search } },
              ],
            }
          : {}),
      },
      include: {
        category: true,
        tiers: true,
      },
      orderBy: { eventDate: 'asc' },
    });
  }
}