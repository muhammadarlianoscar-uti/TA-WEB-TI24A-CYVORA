import { TicketsService } from './tickets.service';
export declare class TicketsController {
    private ticketsService;
    constructor(ticketsService: TicketsService);
    getUserTickets(email: string): any;
    scanQrTicket(ticketCode: string): any;
}
