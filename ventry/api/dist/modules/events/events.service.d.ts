import { DatabaseService } from '../../database/database.service.js';
import { QueryEventsDto } from './dto/query-events.dto.js';
export declare class EventsService {
    private db;
    constructor(db: DatabaseService);
    protected enrichEvent(event: any): any;
    findAll(query?: QueryEventsDto): Promise<{
        data: any[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    findOne(idOrSlug: string): Promise<any>;
    getCategories(): Promise<({
        _count: {
            events: number;
        };
    } & {
        id: string;
        name: string;
        slug: string;
    })[]>;
    getFeaturedEvents(): Promise<any[]>;
    getCities(): Promise<string[]>;
}
