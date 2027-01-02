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
import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { DatabaseService } from '../../database/database.service';
let TicketsService = class TicketsService {
    db;
    constructor(db) {
        this.db = db;
    }
    async getTicketsByEmail(email) {
        return this.db.ticket.findMany({
            where: { order: { buyerEmail: email } },
            include: {
                ticketTier: { include: { event: true } },
                order: true,
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async scanTicket(ticketCode) {
        const ticket = await this.db.ticket.findUnique({
            where: { ticketCode },
            include: { ticketTier: { include: { event: true } } },
        });
        if (!ticket) {
            throw new NotFoundException('Kode QR tiket tidak terdaftar di sistem.');
        }
        if (ticket.status === 'USED') {
            throw new BadRequestException(`Tiket ${ticketCode} SUDAH DIGUNAKAN pada ${ticket.checkedInAt?.toISOString()}`);
        }
        return this.db.ticket.update({
            where: { id: ticket.id },
            data: { status: 'USED', checkedInAt: new Date() },
            include: { ticketTier: { include: { event: true } } },
        });
    }
};
TicketsService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [typeof (_a = typeof DatabaseService !== "undefined" && DatabaseService) === "function" ? _a : Object])
], TicketsService);
export { TicketsService };
//# sourceMappingURL=tickets.service.js.map