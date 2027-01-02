import { DatabaseService } from '../../database/database.service';
export declare class HealthService {
    private db;
    constructor(db: DatabaseService);
    checkSystemWithDogApi(): Promise<{
        status: string;
        service: string;
        timestamp: string;
        database: {
            connected: boolean;
            seededEventsCount: any;
        };
        externalApiCheck: {
            provider: string;
            status: any;
            sampleImageUrl: any;
        };
    }>;
}
