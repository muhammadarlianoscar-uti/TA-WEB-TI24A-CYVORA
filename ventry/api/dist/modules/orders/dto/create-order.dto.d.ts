export declare class OrderItemInputDto {
    ticketTierId: string;
    quantity: number;
}
export declare class CreateOrderDto {
    eventId: string;
    buyerName: string;
    buyerEmail: string;
    buyerPhone: string;
    items: OrderItemInputDto[];
}
