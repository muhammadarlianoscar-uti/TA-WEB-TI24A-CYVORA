import { DatabaseService } from '../../database/database.service';
export declare class AdminService {
    private db;
    constructor(db: DatabaseService);
    getDashboardSummary(): Promise<{
        totalUsers: any;
        totalEvents: any;
        totalOrders: any;
        totalTickets: any;
    }>;
    getAllOrders(): Promise<any>;
    createEvent(data: any): Promise<any>;
    deleteEvent(id: string): Promise<any>;
}
