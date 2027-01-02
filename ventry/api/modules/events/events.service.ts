import { Injectable, NotFoundException } from '@nestjs/common';
import type { Prisma } from '../../src/generated/prisma/client.js';
import { DatabaseService } from '../../database/database.service.js';
import { QueryEventsDto } from './dto/query-events.dto.js';

@Injectable()
export class EventsService {
  constructor(private db: DatabaseService) {}

  protected enrichEvent(event: any) {
    const tiers = (event.tiers || []).map((tier: any) => ({
      ...tier,
      remaining: Math.max(0, tier.quota - tier.sold),
    }));

    const lowestPrice = tiers.length
      ? Math.min(...tiers.map((t: any) => t.price))
      : 0;

    const totalRemaining = tiers.reduce(
      (sum: number, t: any) => sum + t.remaining,
      0,
    );

    return {
      ...event,
      tiers,
      lowestPrice,
      totalRemaining,
    };
  }

  // GET ALL EVENTS
  async findAll(query: QueryEventsDto = {}) {
    const page = query.page || 1;
    const limit = query.limit || 12;

    const where: Prisma.EventWhereInput = {
      status: 'PUBLISHED',
      ...(query.category && query.category !== 'all'
        ? { category: { slug: query.category } }
        : {}),
      ...(query.city && query.city !== 'all'
        ? { city: query.city }
        : {}),
      ...(query.featured === 'true'
        ? { isFeatured: true }
        : {}),
      ...(query.search
        ? {
            OR: [
              { title: { contains: query.search } },
              { city: { contains: query.search } },
              { venue: { contains: query.search } },
            ],
          }
        : {}),
    };

    const orderBy: Prisma.EventOrderByWithRelationInput =
      query.sort === 'date_desc'
        ? { eventDate: 'desc' }
        : query.sort === 'newest'
          ? { createdAt: 'desc' }
          : { eventDate: 'asc' };

    const [total, items] = await Promise.all([
      this.db.event.count({ where }),

      this.db.event.findMany({
        where,
        include: {
          category: true,
          tiers: true,
        },
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
      }),
    ]);

    return {
      data: items.map((e) => this.enrichEvent(e)),
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // GET EVENT BY ID OR SLUG
  async findOne(idOrSlug: string) {
    const event = await this.db.event.findFirst({
      where: {
        OR: [
          { id: idOrSlug },
          { slug: idOrSlug },
        ],
      },
      include: {
        category: true,
        tiers: true,
      },
    });

    if (!event) {
      throw new NotFoundException('Acara tidak ditemukan.');
    }

    return this.enrichEvent(event);
  }

  // GET EVENT CATEGORIES
  async getCategories() {
    return this.db.eventCategory.findMany({
      include: {
        _count: {
          select: {
            events: {
              where: { status: 'PUBLISHED' },
            },
          },
        },
      },
      orderBy: {
        name: 'asc',
      },
    });
  }

  // GET FEATURED EVENTS
  async getFeaturedEvents() {
    const events = await this.db.event.findMany({
      where: {
        status: 'PUBLISHED',
        isFeatured: true,
      },
      include: {
        category: true,
        tiers: true,
      },
      orderBy: {
        eventDate: 'asc',
      },
      take: 6,
    });

    return events.map((e) => this.enrichEvent(e));
  }

  // GET AVAILABLE EVENT CITIES
  async getCities() {
    const rows = await this.db.event.findMany({
      where: {
        status: 'PUBLISHED',
      },
      select: {
        city: true,
      },
      distinct: ['city'],
      orderBy: {
        city: 'asc',
      },
    });

    return rows.map((r) => r.city);
  }
}
