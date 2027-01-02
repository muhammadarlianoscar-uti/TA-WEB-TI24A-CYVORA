import { OrdersService } from './orders.service.js';
import { CreateOrderDto } from './dto/create-order.dto.js';
import type { SessionPayload } from '../../lib/session-token.js';
export declare class OrdersController {
    private ordersService;
    constructor(ordersService: OrdersService);
    create(body: CreateOrderDto, user: SessionPayload | null): Promise<{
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
    getMyOrders(user: SessionPayload): Promise<({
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
    findByEmail(email: string): Promise<({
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
    getByCode(orderCode: string, user: SessionPayload): Promise<{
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
    cancel(id: string, user: SessionPayload): Promise<{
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
