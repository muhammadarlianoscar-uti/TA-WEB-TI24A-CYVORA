var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service.js';
let EventsService = class EventsService {
    db;
    constructor(db) {
        this.db = db;
    }
    enrichEvent(event) {
        const tiers = (event.tiers || []).map((tier) => ({
            ...tier,
            remaining: Math.max(0, tier.quota - tier.sold),
        }));
        const lowestPrice = tiers.length
            ? Math.min(...tiers.map((t) => t.price))
            : 0;
        const totalRemaining = tiers.reduce((sum, t) => sum + t.remaining, 0);
        return {
            ...event,
            tiers,
            lowestPrice,
            totalRemaining,
        };
    }
    async findAll(query = {}) {
        const page = query.page || 1;
        const limit = query.limit || 12;
        const where = {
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
        const orderBy = query.sort === 'date_desc'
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
    async findOne(idOrSlug) {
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
};
EventsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [DatabaseService])
], EventsService);
export { EventsService };
//# sourceMappingURL=events.service.js.map