export declare class QueryEventsDto {
    search?: string;
    category?: string;
    city?: string;
    featured?: string;
    sort?: 'date_asc' | 'date_desc' | 'newest';
    page?: number;
    limit?: number;
}
