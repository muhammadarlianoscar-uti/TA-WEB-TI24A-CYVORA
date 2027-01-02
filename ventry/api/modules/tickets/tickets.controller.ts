import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { TicketsService } from './tickets.service.js';
import { ScanTicketDto, TicketQueryDto } from './dto/scan-ticket.dto.js';
import { AuthGuard, Roles } from '../../auth/auth.guards.js';
import { CurrentUser } from '../../auth/current-user.decorator.js';
import type { SessionPayload } from '../../lib/session-token.js';

@Controller('tickets')
export class TicketsController {
  constructor(private ticketsService: TicketsService) {}

  @Get('my')
  @UseGuards(AuthGuard)
  getMyTickets(@CurrentUser() user: SessionPayload, @Query() query: TicketQueryDto) {
    return this.ticketsService.getMyTickets(user.userId, user.email, query.status);
  }

  @Get('stats')
  @UseGuards(AuthGuard)
  @Roles('STAFF', 'ADMIN')
  getStats(@Query('eventId') eventId?: string) {
    return this.ticketsService.getGateStats(eventId);
  }

  @Get('recent')
  @UseGuards(AuthGuard)
  @Roles('STAFF', 'ADMIN')
  getRecent(@Query('limit') limit?: string) {
    return this.ticketsService.getRecentCheckIns(limit ? Number(limit) : 15);
  }

  @Post('scan')
  @UseGuards(AuthGuard)
  @Roles('STAFF', 'ADMIN')
  scanQrTicket(@Body() body: ScanTicketDto) {
    return this.ticketsService.scanTicket(body.ticketCode);
  }

  @Get()
  getUserTickets(@Query() query: TicketQueryDto) {
    return this.ticketsService.getTicketsByEmail(query.email || '', query.status);
  }

  @Get(':ticketCode')
  @UseGuards(AuthGuard)
  getByCode(@Param('ticketCode') ticketCode: string, @CurrentUser() user: SessionPayload) {
    return this.ticketsService.getTicketByCode(ticketCode, user);
  }
}