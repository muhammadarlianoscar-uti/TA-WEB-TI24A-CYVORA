import * as runtime from "@prisma/client/runtime/index-browser";
export const Decimal = runtime.Decimal;
export const NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
export const DbNull = runtime.DbNull;
export const JsonNull = runtime.JsonNull;
export const AnyNull = runtime.AnyNull;
export const ModelName = {
    User: 'User',
    EventCategory: 'EventCategory',
    Event: 'Event',
    TicketTier: 'TicketTier',
    Order: 'Order',
    OrderItem: 'OrderItem',
    Ticket: 'Ticket',
    SiteSetting: 'SiteSetting'
};
export const TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
export const UserScalarFieldEnum = {
    id: 'id',
    email: 'email',
    name: 'name',
    password: 'password',
    firebaseUid: 'firebaseUid',
    role: 'role',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const EventCategoryScalarFieldEnum = {
    id: 'id',
    name: 'name',
    slug: 'slug'
};
export const EventScalarFieldEnum = {
    id: 'id',
    title: 'title',
    slug: 'slug',
    description: 'description',
    venue: 'venue',
    city: 'city',
    eventDate: 'eventDate',
    posterUrl: 'posterUrl',
    isFeatured: 'isFeatured',
    status: 'status',
    categoryId: 'categoryId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
export const TicketTierScalarFieldEnum = {
    id: 'id',
    name: 'name',
    price: 'price',
    quota: 'quota',
    sold: 'sold',
    eventId: 'eventId'
};
export const OrderScalarFieldEnum = {
    id: 'id',
    orderCode: 'orderCode',
    buyerName: 'buyerName',
    buyerEmail: 'buyerEmail',
    buyerPhone: 'buyerPhone',
    totalAmount: 'totalAmount',
    paymentStatus: 'paymentStatus',
    userId: 'userId',
    eventId: 'eventId',
    createdAt: 'createdAt'
};
export const OrderItemScalarFieldEnum = {
    id: 'id',
    quantity: 'quantity',
    unitPrice: 'unitPrice',
    orderId: 'orderId',
    ticketTierId: 'ticketTierId'
};
export const TicketScalarFieldEnum = {
    id: 'id',
    ticketCode: 'ticketCode',
    holderName: 'holderName',
    status: 'status',
    checkedInAt: 'checkedInAt',
    orderId: 'orderId',
    ticketTierId: 'ticketTierId',
    userId: 'userId',
    createdAt: 'createdAt'
};
export const SiteSettingScalarFieldEnum = {
    id: 'id',
    siteName: 'siteName',
    heroTitle: 'heroTitle',
    heroTagline: 'heroTagline'
};
export const SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
export const QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
export const NullsOrder = {
    first: 'first',
    last: 'last'
};
//# sourceMappingURL=prismaNamespaceBrowser.js.map