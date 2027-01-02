var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var _a;
import { Body, Controller, Get, Post, Query, } from '@nestjs/common';
import { TicketsService } from './tickets.service';
let TicketsController = class TicketsController {
    ticketsService;
    constructor(ticketsService) {
        this.ticketsService = ticketsService;
    }
    getUserTickets(email) {
        return this.ticketsService.getTicketsByEmail(email);
    }
    scanQrTicket(ticketCode) {
        return this.ticketsService.scanTicket(ticketCode);
    }
};
__decorate([
    Get(),
    __param(0, Query('email')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TicketsController.prototype, "getUserTickets", null);
__decorate([
    Post('scan'),
    __param(0, Body('ticketCode')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], TicketsController.prototype, "scanQrTicket", null);
TicketsController = __decorate([
    Controller('tickets'),
    __metadata("design:paramtypes", [typeof (_a = typeof TicketsService !== "undefined" && TicketsService) === "function" ? _a : Object])
], TicketsController);
export { TicketsController };
//# sourceMappingURL=tickets.controller.js.map