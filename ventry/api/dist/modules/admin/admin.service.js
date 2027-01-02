var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var _a;
import { Injectable } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service';
let AdminService = class AdminService {
    db;
    constructor(db) {
        this.db = db;
    }
    async getDashboardSummary() {
        const [totalUsers, totalEvents, totalOrders, totalTickets] = await Promise.all([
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
    async createEvent(data) {
        return this.db.event.create({
            data: {
                title: data.title,
                slug: data.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') +
                    '-' +
                    Date.now(),
                description: data.description,
                venue: data.venue,
                city: data.city,
                eventDate: new Date(data.eventDate),
                posterUrl: data.posterUrl ||
                    '/assets/images/hero_mainstage_concert_1797145738997.jpg',
                categoryId: data.categoryId,
                tiers: { create: data.tiers || [] },
            },
            include: { tiers: true, category: true },
        });
    }
    async deleteEvent(id) {
        return this.db.event.delete({
            where: { id },
        });
    }
};
AdminService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [typeof (_a = typeof DatabaseService !== "undefined" && DatabaseService) === "function" ? _a : Object])
], AdminService);
export { AdminService };
//# sourceMappingURL=admin.service.js.map