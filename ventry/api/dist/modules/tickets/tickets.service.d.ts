import { DatabaseService } from '../../database/database.service';
export declare class TicketsService {
    private db;
    constructor(db: DatabaseService);
    getTicketsByEmail(email: string): Promise<any>;
    scanTicket(ticketCode: string): Promise<any>;
}
