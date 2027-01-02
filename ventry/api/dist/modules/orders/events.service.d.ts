import { DatabaseService } from '../../database/database.service.js';
export declare class EventsService {
    private db;
    constructor(db: DatabaseService);
    findAll(search?: string, category?: string): Promise<({
        category: {
            id: string;
            name: string;
            slug: string;
        };
        tiers: {
            id: string;
            name: string;
            price: number;
            quota: number;
            sold: number;
            eventId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        slug: string;
        title: string;
        description: string;
        venue: string;
        city: string;
        eventDate: Date;
        posterUrl: string;
        isFeatured: boolean;
        status: string;
        categoryId: string;
    })[]>;
}
