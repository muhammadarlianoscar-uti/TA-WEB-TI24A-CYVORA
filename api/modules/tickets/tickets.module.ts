// api/modules/tickets/tickets.controller.ts
import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { TicketsService } from './tickets.service';

@Controller('tickets')
export class TicketsController {
  constructor(private ticketsService: TicketsService) {}

  @Get()
  getUserTickets(@Query('email') email: string) {
    return this.ticketsService.getTicketsByEmail(email);
  }

  @Post('scan')
  scanQrTicket(@Body('ticketCode') ticketCode: string) {
    return this.ticketsService.scanTicket(ticketCode);
  }
}