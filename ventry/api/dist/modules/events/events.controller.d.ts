import { EventsService } from './events.service.js';
import { QueryEventsDto } from './dto/query-events.dto.js';
export declare class EventsController {
    private eventsService;
    constructor(eventsService: EventsService);
    getEvents(query: QueryEventsDto): Promise<{
        data: any[];
        meta: {
            total: number;
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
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
    getEventDetail(id: string): Promise<any>;
}
