import { DatabaseService } from '../../database/database.service.js';
export declare class OrdersService {
    private db;
    constructor(db: DatabaseService);
    createOrder(payload: {
        eventId: string;
        buyerName: string;
        buyerEmail: string;
        buyerPhone: string;
        userId?: string;
        items: {
            ticketTierId: string;
            quantity: number;
        }[];
    }): Promise<{
        event: {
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
        };
        tickets: {
            id: string;
            createdAt: Date;
            status: string;
            userId: string | null;
            orderId: string;
            ticketTierId: string;
            ticketCode: string;
            holderName: string;
            checkedInAt: Date | null;
        }[];
        items: ({
            ticketTier: {
                id: string;
                name: string;
                price: number;
                quota: number;
                sold: number;
                eventId: string;
            };
        } & {
            id: string;
            quantity: number;
            unitPrice: number;
            orderId: string;
            ticketTierId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        eventId: string;
        orderCode: string;
        buyerName: string;
        buyerEmail: string;
        buyerPhone: string;
        totalAmount: number;
        paymentStatus: string;
        userId: string | null;
    }>;
    getOrdersByEmail(email: string): Promise<({
        event: {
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
        };
        tickets: {
            id: string;
            createdAt: Date;
            status: string;
            userId: string | null;
            orderId: string;
            ticketTierId: string;
            ticketCode: string;
            holderName: string;
            checkedInAt: Date | null;
        }[];
        items: ({
            ticketTier: {
                id: string;
                name: string;
                price: number;
                quota: number;
                sold: number;
                eventId: string;
            };
        } & {
            id: string;
            quantity: number;
            unitPrice: number;
            orderId: string;
            ticketTierId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        eventId: string;
        orderCode: string;
        buyerName: string;
        buyerEmail: string;
        buyerPhone: string;
        totalAmount: number;
        paymentStatus: string;
        userId: string | null;
    })[]>;
    getMyOrders(userId: string, email: string): Promise<({
        event: {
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
        };
        tickets: {
            id: string;
            createdAt: Date;
            status: string;
            userId: string | null;
            orderId: string;
            ticketTierId: string;
            ticketCode: string;
            holderName: string;
            checkedInAt: Date | null;
        }[];
        items: ({
            ticketTier: {
                id: string;
                name: string;
                price: number;
                quota: number;
                sold: number;
                eventId: string;
            };
        } & {
            id: string;
            quantity: number;
            unitPrice: number;
            orderId: string;
            ticketTierId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        eventId: string;
        orderCode: string;
        buyerName: string;
        buyerEmail: string;
        buyerPhone: string;
        totalAmount: number;
        paymentStatus: string;
        userId: string | null;
    })[]>;
    getOrderByCode(orderCode: string, requester: {
        userId: string;
        email: string;
        role: string;
    }): Promise<{
        event: {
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
        };
        tickets: ({
            ticketTier: {
                id: string;
                name: string;
                price: number;
                quota: number;
                sold: number;
                eventId: string;
            };
        } & {
            id: string;
            createdAt: Date;
            status: string;
            userId: string | null;
            orderId: string;
            ticketTierId: string;
            ticketCode: string;
            holderName: string;
            checkedInAt: Date | null;
        })[];
        items: ({
            ticketTier: {
                id: string;
                name: string;
                price: number;
                quota: number;
                sold: number;
                eventId: string;
            };
        } & {
            id: string;
            quantity: number;
            unitPrice: number;
            orderId: string;
            ticketTierId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        eventId: string;
        orderCode: string;
        buyerName: string;
        buyerEmail: string;
        buyerPhone: string;
        totalAmount: number;
        paymentStatus: string;
        userId: string | null;
    }>;
    cancelOrder(orderId: string, requester: {
        userId: string;
        email: string;
        role: string;
    }): Promise<{
        event: {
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
        };
        tickets: {
            id: string;
            createdAt: Date;
            status: string;
            userId: string | null;
            orderId: string;
            ticketTierId: string;
            ticketCode: string;
            holderName: string;
            checkedInAt: Date | null;
        }[];
        items: {
            id: string;
            quantity: number;
            unitPrice: number;
            orderId: string;
            ticketTierId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        eventId: string;
        orderCode: string;
        buyerName: string;
        buyerEmail: string;
        buyerPhone: string;
        totalAmount: number;
        paymentStatus: string;
        userId: string | null;
    }>;
}
