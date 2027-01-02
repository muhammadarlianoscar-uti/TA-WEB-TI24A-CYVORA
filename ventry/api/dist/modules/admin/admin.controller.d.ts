import { AdminService } from './admin.service';
export declare class AdminController {
    private adminService;
    constructor(adminService: AdminService);
    getSummary(): any;
    getOrders(): any;
    createEvent(body: any): any;
    deleteEvent(id: string): any;
}
