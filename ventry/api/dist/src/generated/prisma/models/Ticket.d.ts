import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type TicketModel = runtime.Types.Result.DefaultSelection<Prisma.$TicketPayload>;
export type AggregateTicket = {
    _count: TicketCountAggregateOutputType | null;
    _min: TicketMinAggregateOutputType | null;
    _max: TicketMaxAggregateOutputType | null;
};
export type TicketMinAggregateOutputType = {
    id: string | null;
    ticketCode: string | null;
    holderName: string | null;
    status: string | null;
    checkedInAt: Date | null;
    orderId: string | null;
    ticketTierId: string | null;
    userId: string | null;
    createdAt: Date | null;
};
export type TicketMaxAggregateOutputType = {
    id: string | null;
    ticketCode: string | null;
    holderName: string | null;
    status: string | null;
    checkedInAt: Date | null;
    orderId: string | null;
    ticketTierId: string | null;
    userId: string | null;
    createdAt: Date | null;
};
export type TicketCountAggregateOutputType = {
    id: number;
    ticketCode: number;
    holderName: number;
    status: number;
    checkedInAt: number;
    orderId: number;
    ticketTierId: number;
    userId: number;
    createdAt: number;
    _all: number;
};
export type TicketMinAggregateInputType = {
    id?: true;
    ticketCode?: true;
    holderName?: true;
    status?: true;
    checkedInAt?: true;
    orderId?: true;
    ticketTierId?: true;
    userId?: true;
    createdAt?: true;
};
export type TicketMaxAggregateInputType = {
    id?: true;
    ticketCode?: true;
    holderName?: true;
    status?: true;
    checkedInAt?: true;
    orderId?: true;
    ticketTierId?: true;
    userId?: true;
    createdAt?: true;
};
export type TicketCountAggregateInputType = {
    id?: true;
    ticketCode?: true;
    holderName?: true;
    status?: true;
    checkedInAt?: true;
    orderId?: true;
    ticketTierId?: true;
    userId?: true;
    createdAt?: true;
    _all?: true;
};
export type TicketAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TicketWhereInput;
    orderBy?: Prisma.TicketOrderByWithRelationInput | Prisma.TicketOrderByWithRelationInput[];
    cursor?: Prisma.TicketWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | TicketCountAggregateInputType;
    _min?: TicketMinAggregateInputType;
    _max?: TicketMaxAggregateInputType;
};
export type GetTicketAggregateType<T extends TicketAggregateArgs> = {
    [P in keyof T & keyof AggregateTicket]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateTicket[P]> : Prisma.GetScalarType<T[P], AggregateTicket[P]>;
};
export type TicketGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TicketWhereInput;
    orderBy?: Prisma.TicketOrderByWithAggregationInput | Prisma.TicketOrderByWithAggregationInput[];
    by: Prisma.TicketScalarFieldEnum[] | Prisma.TicketScalarFieldEnum;
    having?: Prisma.TicketScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: TicketCountAggregateInputType | true;
    _min?: TicketMinAggregateInputType;
    _max?: TicketMaxAggregateInputType;
};
export type TicketGroupByOutputType = {
    id: string;
    ticketCode: string;
    holderName: string;
    status: string;
    checkedInAt: Date | null;
    orderId: string;
    ticketTierId: string;
    userId: string | null;
    createdAt: Date;
    _count: TicketCountAggregateOutputType | null;
    _min: TicketMinAggregateOutputType | null;
    _max: TicketMaxAggregateOutputType | null;
};
export type GetTicketGroupByPayload<T extends TicketGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<TicketGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof TicketGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], TicketGroupByOutputType[P]> : Prisma.GetScalarType<T[P], TicketGroupByOutputType[P]>;
}>>;
export type TicketWhereInput = {
    AND?: Prisma.TicketWhereInput | Prisma.TicketWhereInput[];
    OR?: Prisma.TicketWhereInput[];
    NOT?: Prisma.TicketWhereInput | Prisma.TicketWhereInput[];
    id?: Prisma.StringFilter<"Ticket"> | string;
    ticketCode?: Prisma.StringFilter<"Ticket"> | string;
    holderName?: Prisma.StringFilter<"Ticket"> | string;
    status?: Prisma.StringFilter<"Ticket"> | string;
    checkedInAt?: Prisma.DateTimeNullableFilter<"Ticket"> | Date | string | null;
    orderId?: Prisma.StringFilter<"Ticket"> | string;
    ticketTierId?: Prisma.StringFilter<"Ticket"> | string;
    userId?: Prisma.StringNullableFilter<"Ticket"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Ticket"> | Date | string;
    order?: Prisma.XOR<Prisma.OrderScalarRelationFilter, Prisma.OrderWhereInput>;
    ticketTier?: Prisma.XOR<Prisma.TicketTierScalarRelationFilter, Prisma.TicketTierWhereInput>;
    user?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
};
export type TicketOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    ticketCode?: Prisma.SortOrder;
    holderName?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    checkedInAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    ticketTierId?: Prisma.SortOrder;
    userId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    order?: Prisma.OrderOrderByWithRelationInput;
    ticketTier?: Prisma.TicketTierOrderByWithRelationInput;
    user?: Prisma.UserOrderByWithRelationInput;
};
export type TicketWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    ticketCode?: string;
    AND?: Prisma.TicketWhereInput | Prisma.TicketWhereInput[];
    OR?: Prisma.TicketWhereInput[];
    NOT?: Prisma.TicketWhereInput | Prisma.TicketWhereInput[];
    holderName?: Prisma.StringFilter<"Ticket"> | string;
    status?: Prisma.StringFilter<"Ticket"> | string;
    checkedInAt?: Prisma.DateTimeNullableFilter<"Ticket"> | Date | string | null;
    orderId?: Prisma.StringFilter<"Ticket"> | string;
    ticketTierId?: Prisma.StringFilter<"Ticket"> | string;
    userId?: Prisma.StringNullableFilter<"Ticket"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Ticket"> | Date | string;
    order?: Prisma.XOR<Prisma.OrderScalarRelationFilter, Prisma.OrderWhereInput>;
    ticketTier?: Prisma.XOR<Prisma.TicketTierScalarRelationFilter, Prisma.TicketTierWhereInput>;
    user?: Prisma.XOR<Prisma.UserNullableScalarRelationFilter, Prisma.UserWhereInput> | null;
}, "id" | "ticketCode">;
export type TicketOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    ticketCode?: Prisma.SortOrder;
    holderName?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    checkedInAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    ticketTierId?: Prisma.SortOrder;
    userId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.TicketCountOrderByAggregateInput;
    _max?: Prisma.TicketMaxOrderByAggregateInput;
    _min?: Prisma.TicketMinOrderByAggregateInput;
};
export type TicketScalarWhereWithAggregatesInput = {
    AND?: Prisma.TicketScalarWhereWithAggregatesInput | Prisma.TicketScalarWhereWithAggregatesInput[];
    OR?: Prisma.TicketScalarWhereWithAggregatesInput[];
    NOT?: Prisma.TicketScalarWhereWithAggregatesInput | Prisma.TicketScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Ticket"> | string;
    ticketCode?: Prisma.StringWithAggregatesFilter<"Ticket"> | string;
    holderName?: Prisma.StringWithAggregatesFilter<"Ticket"> | string;
    status?: Prisma.StringWithAggregatesFilter<"Ticket"> | string;
    checkedInAt?: Prisma.DateTimeNullableWithAggregatesFilter<"Ticket"> | Date | string | null;
    orderId?: Prisma.StringWithAggregatesFilter<"Ticket"> | string;
    ticketTierId?: Prisma.StringWithAggregatesFilter<"Ticket"> | string;
    userId?: Prisma.StringNullableWithAggregatesFilter<"Ticket"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Ticket"> | Date | string;
};
export type TicketCreateInput = {
    id?: string;
    ticketCode: string;
    holderName: string;
    status?: string;
    checkedInAt?: Date | string | null;
    createdAt?: Date | string;
    order: Prisma.OrderCreateNestedOneWithoutTicketsInput;
    ticketTier: Prisma.TicketTierCreateNestedOneWithoutTicketsInput;
    user?: Prisma.UserCreateNestedOneWithoutTicketsInput;
};
export type TicketUncheckedCreateInput = {
    id?: string;
    ticketCode: string;
    holderName: string;
    status?: string;
    checkedInAt?: Date | string | null;
    orderId: string;
    ticketTierId: string;
    userId?: string | null;
    createdAt?: Date | string;
};
export type TicketUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    ticketCode?: Prisma.StringFieldUpdateOperationsInput | string;
    holderName?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    checkedInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    order?: Prisma.OrderUpdateOneRequiredWithoutTicketsNestedInput;
    ticketTier?: Prisma.TicketTierUpdateOneRequiredWithoutTicketsNestedInput;
    user?: Prisma.UserUpdateOneWithoutTicketsNestedInput;
};
export type TicketUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    ticketCode?: Prisma.StringFieldUpdateOperationsInput | string;
    holderName?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    checkedInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    orderId?: Prisma.StringFieldUpdateOperationsInput | string;
    ticketTierId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TicketCreateManyInput = {
    id?: string;
    ticketCode: string;
    holderName: string;
    status?: string;
    checkedInAt?: Date | string | null;
    orderId: string;
    ticketTierId: string;
    userId?: string | null;
    createdAt?: Date | string;
};
export type TicketUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    ticketCode?: Prisma.StringFieldUpdateOperationsInput | string;
    holderName?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    checkedInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TicketUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    ticketCode?: Prisma.StringFieldUpdateOperationsInput | string;
    holderName?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    checkedInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    orderId?: Prisma.StringFieldUpdateOperationsInput | string;
    ticketTierId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TicketListRelationFilter = {
    every?: Prisma.TicketWhereInput;
    some?: Prisma.TicketWhereInput;
    none?: Prisma.TicketWhereInput;
};
export type TicketOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type TicketCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    ticketCode?: Prisma.SortOrder;
    holderName?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    checkedInAt?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    ticketTierId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type TicketMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    ticketCode?: Prisma.SortOrder;
    holderName?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    checkedInAt?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    ticketTierId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type TicketMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    ticketCode?: Prisma.SortOrder;
    holderName?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    checkedInAt?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    ticketTierId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type TicketCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.TicketCreateWithoutUserInput, Prisma.TicketUncheckedCreateWithoutUserInput> | Prisma.TicketCreateWithoutUserInput[] | Prisma.TicketUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.TicketCreateOrConnectWithoutUserInput | Prisma.TicketCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.TicketCreateManyUserInputEnvelope;
    connect?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
};
export type TicketUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.TicketCreateWithoutUserInput, Prisma.TicketUncheckedCreateWithoutUserInput> | Prisma.TicketCreateWithoutUserInput[] | Prisma.TicketUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.TicketCreateOrConnectWithoutUserInput | Prisma.TicketCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.TicketCreateManyUserInputEnvelope;
    connect?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
};
export type TicketUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.TicketCreateWithoutUserInput, Prisma.TicketUncheckedCreateWithoutUserInput> | Prisma.TicketCreateWithoutUserInput[] | Prisma.TicketUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.TicketCreateOrConnectWithoutUserInput | Prisma.TicketCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.TicketUpsertWithWhereUniqueWithoutUserInput | Prisma.TicketUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.TicketCreateManyUserInputEnvelope;
    set?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    disconnect?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    delete?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    connect?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    update?: Prisma.TicketUpdateWithWhereUniqueWithoutUserInput | Prisma.TicketUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.TicketUpdateManyWithWhereWithoutUserInput | Prisma.TicketUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.TicketScalarWhereInput | Prisma.TicketScalarWhereInput[];
};
export type TicketUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.TicketCreateWithoutUserInput, Prisma.TicketUncheckedCreateWithoutUserInput> | Prisma.TicketCreateWithoutUserInput[] | Prisma.TicketUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.TicketCreateOrConnectWithoutUserInput | Prisma.TicketCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.TicketUpsertWithWhereUniqueWithoutUserInput | Prisma.TicketUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.TicketCreateManyUserInputEnvelope;
    set?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    disconnect?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    delete?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    connect?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    update?: Prisma.TicketUpdateWithWhereUniqueWithoutUserInput | Prisma.TicketUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.TicketUpdateManyWithWhereWithoutUserInput | Prisma.TicketUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.TicketScalarWhereInput | Prisma.TicketScalarWhereInput[];
};
export type TicketCreateNestedManyWithoutTicketTierInput = {
    create?: Prisma.XOR<Prisma.TicketCreateWithoutTicketTierInput, Prisma.TicketUncheckedCreateWithoutTicketTierInput> | Prisma.TicketCreateWithoutTicketTierInput[] | Prisma.TicketUncheckedCreateWithoutTicketTierInput[];
    connectOrCreate?: Prisma.TicketCreateOrConnectWithoutTicketTierInput | Prisma.TicketCreateOrConnectWithoutTicketTierInput[];
    createMany?: Prisma.TicketCreateManyTicketTierInputEnvelope;
    connect?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
};
export type TicketUncheckedCreateNestedManyWithoutTicketTierInput = {
    create?: Prisma.XOR<Prisma.TicketCreateWithoutTicketTierInput, Prisma.TicketUncheckedCreateWithoutTicketTierInput> | Prisma.TicketCreateWithoutTicketTierInput[] | Prisma.TicketUncheckedCreateWithoutTicketTierInput[];
    connectOrCreate?: Prisma.TicketCreateOrConnectWithoutTicketTierInput | Prisma.TicketCreateOrConnectWithoutTicketTierInput[];
    createMany?: Prisma.TicketCreateManyTicketTierInputEnvelope;
    connect?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
};
export type TicketUpdateManyWithoutTicketTierNestedInput = {
    create?: Prisma.XOR<Prisma.TicketCreateWithoutTicketTierInput, Prisma.TicketUncheckedCreateWithoutTicketTierInput> | Prisma.TicketCreateWithoutTicketTierInput[] | Prisma.TicketUncheckedCreateWithoutTicketTierInput[];
    connectOrCreate?: Prisma.TicketCreateOrConnectWithoutTicketTierInput | Prisma.TicketCreateOrConnectWithoutTicketTierInput[];
    upsert?: Prisma.TicketUpsertWithWhereUniqueWithoutTicketTierInput | Prisma.TicketUpsertWithWhereUniqueWithoutTicketTierInput[];
    createMany?: Prisma.TicketCreateManyTicketTierInputEnvelope;
    set?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    disconnect?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    delete?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    connect?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    update?: Prisma.TicketUpdateWithWhereUniqueWithoutTicketTierInput | Prisma.TicketUpdateWithWhereUniqueWithoutTicketTierInput[];
    updateMany?: Prisma.TicketUpdateManyWithWhereWithoutTicketTierInput | Prisma.TicketUpdateManyWithWhereWithoutTicketTierInput[];
    deleteMany?: Prisma.TicketScalarWhereInput | Prisma.TicketScalarWhereInput[];
};
export type TicketUncheckedUpdateManyWithoutTicketTierNestedInput = {
    create?: Prisma.XOR<Prisma.TicketCreateWithoutTicketTierInput, Prisma.TicketUncheckedCreateWithoutTicketTierInput> | Prisma.TicketCreateWithoutTicketTierInput[] | Prisma.TicketUncheckedCreateWithoutTicketTierInput[];
    connectOrCreate?: Prisma.TicketCreateOrConnectWithoutTicketTierInput | Prisma.TicketCreateOrConnectWithoutTicketTierInput[];
    upsert?: Prisma.TicketUpsertWithWhereUniqueWithoutTicketTierInput | Prisma.TicketUpsertWithWhereUniqueWithoutTicketTierInput[];
    createMany?: Prisma.TicketCreateManyTicketTierInputEnvelope;
    set?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    disconnect?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    delete?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    connect?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    update?: Prisma.TicketUpdateWithWhereUniqueWithoutTicketTierInput | Prisma.TicketUpdateWithWhereUniqueWithoutTicketTierInput[];
    updateMany?: Prisma.TicketUpdateManyWithWhereWithoutTicketTierInput | Prisma.TicketUpdateManyWithWhereWithoutTicketTierInput[];
    deleteMany?: Prisma.TicketScalarWhereInput | Prisma.TicketScalarWhereInput[];
};
export type TicketCreateNestedManyWithoutOrderInput = {
    create?: Prisma.XOR<Prisma.TicketCreateWithoutOrderInput, Prisma.TicketUncheckedCreateWithoutOrderInput> | Prisma.TicketCreateWithoutOrderInput[] | Prisma.TicketUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.TicketCreateOrConnectWithoutOrderInput | Prisma.TicketCreateOrConnectWithoutOrderInput[];
    createMany?: Prisma.TicketCreateManyOrderInputEnvelope;
    connect?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
};
export type TicketUncheckedCreateNestedManyWithoutOrderInput = {
    create?: Prisma.XOR<Prisma.TicketCreateWithoutOrderInput, Prisma.TicketUncheckedCreateWithoutOrderInput> | Prisma.TicketCreateWithoutOrderInput[] | Prisma.TicketUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.TicketCreateOrConnectWithoutOrderInput | Prisma.TicketCreateOrConnectWithoutOrderInput[];
    createMany?: Prisma.TicketCreateManyOrderInputEnvelope;
    connect?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
};
export type TicketUpdateManyWithoutOrderNestedInput = {
    create?: Prisma.XOR<Prisma.TicketCreateWithoutOrderInput, Prisma.TicketUncheckedCreateWithoutOrderInput> | Prisma.TicketCreateWithoutOrderInput[] | Prisma.TicketUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.TicketCreateOrConnectWithoutOrderInput | Prisma.TicketCreateOrConnectWithoutOrderInput[];
    upsert?: Prisma.TicketUpsertWithWhereUniqueWithoutOrderInput | Prisma.TicketUpsertWithWhereUniqueWithoutOrderInput[];
    createMany?: Prisma.TicketCreateManyOrderInputEnvelope;
    set?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    disconnect?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    delete?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    connect?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    update?: Prisma.TicketUpdateWithWhereUniqueWithoutOrderInput | Prisma.TicketUpdateWithWhereUniqueWithoutOrderInput[];
    updateMany?: Prisma.TicketUpdateManyWithWhereWithoutOrderInput | Prisma.TicketUpdateManyWithWhereWithoutOrderInput[];
    deleteMany?: Prisma.TicketScalarWhereInput | Prisma.TicketScalarWhereInput[];
};
export type TicketUncheckedUpdateManyWithoutOrderNestedInput = {
    create?: Prisma.XOR<Prisma.TicketCreateWithoutOrderInput, Prisma.TicketUncheckedCreateWithoutOrderInput> | Prisma.TicketCreateWithoutOrderInput[] | Prisma.TicketUncheckedCreateWithoutOrderInput[];
    connectOrCreate?: Prisma.TicketCreateOrConnectWithoutOrderInput | Prisma.TicketCreateOrConnectWithoutOrderInput[];
    upsert?: Prisma.TicketUpsertWithWhereUniqueWithoutOrderInput | Prisma.TicketUpsertWithWhereUniqueWithoutOrderInput[];
    createMany?: Prisma.TicketCreateManyOrderInputEnvelope;
    set?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    disconnect?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    delete?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    connect?: Prisma.TicketWhereUniqueInput | Prisma.TicketWhereUniqueInput[];
    update?: Prisma.TicketUpdateWithWhereUniqueWithoutOrderInput | Prisma.TicketUpdateWithWhereUniqueWithoutOrderInput[];
    updateMany?: Prisma.TicketUpdateManyWithWhereWithoutOrderInput | Prisma.TicketUpdateManyWithWhereWithoutOrderInput[];
    deleteMany?: Prisma.TicketScalarWhereInput | Prisma.TicketScalarWhereInput[];
};
export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
};
export type TicketCreateWithoutUserInput = {
    id?: string;
    ticketCode: string;
    holderName: string;
    status?: string;
    checkedInAt?: Date | string | null;
    createdAt?: Date | string;
    order: Prisma.OrderCreateNestedOneWithoutTicketsInput;
    ticketTier: Prisma.TicketTierCreateNestedOneWithoutTicketsInput;
};
export type TicketUncheckedCreateWithoutUserInput = {
    id?: string;
    ticketCode: string;
    holderName: string;
    status?: string;
    checkedInAt?: Date | string | null;
    orderId: string;
    ticketTierId: string;
    createdAt?: Date | string;
};
export type TicketCreateOrConnectWithoutUserInput = {
    where: Prisma.TicketWhereUniqueInput;
    create: Prisma.XOR<Prisma.TicketCreateWithoutUserInput, Prisma.TicketUncheckedCreateWithoutUserInput>;
};
export type TicketCreateManyUserInputEnvelope = {
    data: Prisma.TicketCreateManyUserInput | Prisma.TicketCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type TicketUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.TicketWhereUniqueInput;
    update: Prisma.XOR<Prisma.TicketUpdateWithoutUserInput, Prisma.TicketUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.TicketCreateWithoutUserInput, Prisma.TicketUncheckedCreateWithoutUserInput>;
};
export type TicketUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.TicketWhereUniqueInput;
    data: Prisma.XOR<Prisma.TicketUpdateWithoutUserInput, Prisma.TicketUncheckedUpdateWithoutUserInput>;
};
export type TicketUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.TicketScalarWhereInput;
    data: Prisma.XOR<Prisma.TicketUpdateManyMutationInput, Prisma.TicketUncheckedUpdateManyWithoutUserInput>;
};
export type TicketScalarWhereInput = {
    AND?: Prisma.TicketScalarWhereInput | Prisma.TicketScalarWhereInput[];
    OR?: Prisma.TicketScalarWhereInput[];
    NOT?: Prisma.TicketScalarWhereInput | Prisma.TicketScalarWhereInput[];
    id?: Prisma.StringFilter<"Ticket"> | string;
    ticketCode?: Prisma.StringFilter<"Ticket"> | string;
    holderName?: Prisma.StringFilter<"Ticket"> | string;
    status?: Prisma.StringFilter<"Ticket"> | string;
    checkedInAt?: Prisma.DateTimeNullableFilter<"Ticket"> | Date | string | null;
    orderId?: Prisma.StringFilter<"Ticket"> | string;
    ticketTierId?: Prisma.StringFilter<"Ticket"> | string;
    userId?: Prisma.StringNullableFilter<"Ticket"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"Ticket"> | Date | string;
};
export type TicketCreateWithoutTicketTierInput = {
    id?: string;
    ticketCode: string;
    holderName: string;
    status?: string;
    checkedInAt?: Date | string | null;
    createdAt?: Date | string;
    order: Prisma.OrderCreateNestedOneWithoutTicketsInput;
    user?: Prisma.UserCreateNestedOneWithoutTicketsInput;
};
export type TicketUncheckedCreateWithoutTicketTierInput = {
    id?: string;
    ticketCode: string;
    holderName: string;
    status?: string;
    checkedInAt?: Date | string | null;
    orderId: string;
    userId?: string | null;
    createdAt?: Date | string;
};
export type TicketCreateOrConnectWithoutTicketTierInput = {
    where: Prisma.TicketWhereUniqueInput;
    create: Prisma.XOR<Prisma.TicketCreateWithoutTicketTierInput, Prisma.TicketUncheckedCreateWithoutTicketTierInput>;
};
export type TicketCreateManyTicketTierInputEnvelope = {
    data: Prisma.TicketCreateManyTicketTierInput | Prisma.TicketCreateManyTicketTierInput[];
    skipDuplicates?: boolean;
};
export type TicketUpsertWithWhereUniqueWithoutTicketTierInput = {
    where: Prisma.TicketWhereUniqueInput;
    update: Prisma.XOR<Prisma.TicketUpdateWithoutTicketTierInput, Prisma.TicketUncheckedUpdateWithoutTicketTierInput>;
    create: Prisma.XOR<Prisma.TicketCreateWithoutTicketTierInput, Prisma.TicketUncheckedCreateWithoutTicketTierInput>;
};
export type TicketUpdateWithWhereUniqueWithoutTicketTierInput = {
    where: Prisma.TicketWhereUniqueInput;
    data: Prisma.XOR<Prisma.TicketUpdateWithoutTicketTierInput, Prisma.TicketUncheckedUpdateWithoutTicketTierInput>;
};
export type TicketUpdateManyWithWhereWithoutTicketTierInput = {
    where: Prisma.TicketScalarWhereInput;
    data: Prisma.XOR<Prisma.TicketUpdateManyMutationInput, Prisma.TicketUncheckedUpdateManyWithoutTicketTierInput>;
};
export type TicketCreateWithoutOrderInput = {
    id?: string;
    ticketCode: string;
    holderName: string;
    status?: string;
    checkedInAt?: Date | string | null;
    createdAt?: Date | string;
    ticketTier: Prisma.TicketTierCreateNestedOneWithoutTicketsInput;
    user?: Prisma.UserCreateNestedOneWithoutTicketsInput;
};
export type TicketUncheckedCreateWithoutOrderInput = {
    id?: string;
    ticketCode: string;
    holderName: string;
    status?: string;
    checkedInAt?: Date | string | null;
    ticketTierId: string;
    userId?: string | null;
    createdAt?: Date | string;
};
export type TicketCreateOrConnectWithoutOrderInput = {
    where: Prisma.TicketWhereUniqueInput;
    create: Prisma.XOR<Prisma.TicketCreateWithoutOrderInput, Prisma.TicketUncheckedCreateWithoutOrderInput>;
};
export type TicketCreateManyOrderInputEnvelope = {
    data: Prisma.TicketCreateManyOrderInput | Prisma.TicketCreateManyOrderInput[];
    skipDuplicates?: boolean;
};
export type TicketUpsertWithWhereUniqueWithoutOrderInput = {
    where: Prisma.TicketWhereUniqueInput;
    update: Prisma.XOR<Prisma.TicketUpdateWithoutOrderInput, Prisma.TicketUncheckedUpdateWithoutOrderInput>;
    create: Prisma.XOR<Prisma.TicketCreateWithoutOrderInput, Prisma.TicketUncheckedCreateWithoutOrderInput>;
};
export type TicketUpdateWithWhereUniqueWithoutOrderInput = {
    where: Prisma.TicketWhereUniqueInput;
    data: Prisma.XOR<Prisma.TicketUpdateWithoutOrderInput, Prisma.TicketUncheckedUpdateWithoutOrderInput>;
};
export type TicketUpdateManyWithWhereWithoutOrderInput = {
    where: Prisma.TicketScalarWhereInput;
    data: Prisma.XOR<Prisma.TicketUpdateManyMutationInput, Prisma.TicketUncheckedUpdateManyWithoutOrderInput>;
};
export type TicketCreateManyUserInput = {
    id?: string;
    ticketCode: string;
    holderName: string;
    status?: string;
    checkedInAt?: Date | string | null;
    orderId: string;
    ticketTierId: string;
    createdAt?: Date | string;
};
export type TicketUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    ticketCode?: Prisma.StringFieldUpdateOperationsInput | string;
    holderName?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    checkedInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    order?: Prisma.OrderUpdateOneRequiredWithoutTicketsNestedInput;
    ticketTier?: Prisma.TicketTierUpdateOneRequiredWithoutTicketsNestedInput;
};
export type TicketUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    ticketCode?: Prisma.StringFieldUpdateOperationsInput | string;
    holderName?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    checkedInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    orderId?: Prisma.StringFieldUpdateOperationsInput | string;
    ticketTierId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TicketUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    ticketCode?: Prisma.StringFieldUpdateOperationsInput | string;
    holderName?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    checkedInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    orderId?: Prisma.StringFieldUpdateOperationsInput | string;
    ticketTierId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TicketCreateManyTicketTierInput = {
    id?: string;
    ticketCode: string;
    holderName: string;
    status?: string;
    checkedInAt?: Date | string | null;
    orderId: string;
    userId?: string | null;
    createdAt?: Date | string;
};
export type TicketUpdateWithoutTicketTierInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    ticketCode?: Prisma.StringFieldUpdateOperationsInput | string;
    holderName?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    checkedInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    order?: Prisma.OrderUpdateOneRequiredWithoutTicketsNestedInput;
    user?: Prisma.UserUpdateOneWithoutTicketsNestedInput;
};
export type TicketUncheckedUpdateWithoutTicketTierInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    ticketCode?: Prisma.StringFieldUpdateOperationsInput | string;
    holderName?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    checkedInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    orderId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TicketUncheckedUpdateManyWithoutTicketTierInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    ticketCode?: Prisma.StringFieldUpdateOperationsInput | string;
    holderName?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    checkedInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    orderId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TicketCreateManyOrderInput = {
    id?: string;
    ticketCode: string;
    holderName: string;
    status?: string;
    checkedInAt?: Date | string | null;
    ticketTierId: string;
    userId?: string | null;
    createdAt?: Date | string;
};
export type TicketUpdateWithoutOrderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    ticketCode?: Prisma.StringFieldUpdateOperationsInput | string;
    holderName?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    checkedInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    ticketTier?: Prisma.TicketTierUpdateOneRequiredWithoutTicketsNestedInput;
    user?: Prisma.UserUpdateOneWithoutTicketsNestedInput;
};
export type TicketUncheckedUpdateWithoutOrderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    ticketCode?: Prisma.StringFieldUpdateOperationsInput | string;
    holderName?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    checkedInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ticketTierId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TicketUncheckedUpdateManyWithoutOrderInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    ticketCode?: Prisma.StringFieldUpdateOperationsInput | string;
    holderName?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    checkedInAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    ticketTierId?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type TicketSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    ticketCode?: boolean;
    holderName?: boolean;
    status?: boolean;
    checkedInAt?: boolean;
    orderId?: boolean;
    ticketTierId?: boolean;
    userId?: boolean;
    createdAt?: boolean;
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
    ticketTier?: boolean | Prisma.TicketTierDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.Ticket$userArgs<ExtArgs>;
}, ExtArgs["result"]["ticket"]>;
export type TicketSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    ticketCode?: boolean;
    holderName?: boolean;
    status?: boolean;
    checkedInAt?: boolean;
    orderId?: boolean;
    ticketTierId?: boolean;
    userId?: boolean;
    createdAt?: boolean;
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
    ticketTier?: boolean | Prisma.TicketTierDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.Ticket$userArgs<ExtArgs>;
}, ExtArgs["result"]["ticket"]>;
export type TicketSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    ticketCode?: boolean;
    holderName?: boolean;
    status?: boolean;
    checkedInAt?: boolean;
    orderId?: boolean;
    ticketTierId?: boolean;
    userId?: boolean;
    createdAt?: boolean;
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
    ticketTier?: boolean | Prisma.TicketTierDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.Ticket$userArgs<ExtArgs>;
}, ExtArgs["result"]["ticket"]>;
export type TicketSelectScalar = {
    id?: boolean;
    ticketCode?: boolean;
    holderName?: boolean;
    status?: boolean;
    checkedInAt?: boolean;
    orderId?: boolean;
    ticketTierId?: boolean;
    userId?: boolean;
    createdAt?: boolean;
};
export type TicketOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "ticketCode" | "holderName" | "status" | "checkedInAt" | "orderId" | "ticketTierId" | "userId" | "createdAt", ExtArgs["result"]["ticket"]>;
export type TicketInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
    ticketTier?: boolean | Prisma.TicketTierDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.Ticket$userArgs<ExtArgs>;
};
export type TicketIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
    ticketTier?: boolean | Prisma.TicketTierDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.Ticket$userArgs<ExtArgs>;
};
export type TicketIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
    ticketTier?: boolean | Prisma.TicketTierDefaultArgs<ExtArgs>;
    user?: boolean | Prisma.Ticket$userArgs<ExtArgs>;
};
export type $TicketPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Ticket";
    objects: {
        order: Prisma.$OrderPayload<ExtArgs>;
        ticketTier: Prisma.$TicketTierPayload<ExtArgs>;
        user: Prisma.$UserPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        ticketCode: string;
        holderName: string;
        status: string;
        checkedInAt: Date | null;
        orderId: string;
        ticketTierId: string;
        userId: string | null;
        createdAt: Date;
    }, ExtArgs["result"]["ticket"]>;
    composites: {};
};
export type TicketGetPayload<S extends boolean | null | undefined | TicketDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$TicketPayload, S>;
export type TicketCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<TicketFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: TicketCountAggregateInputType | true;
};
export interface TicketDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Ticket'];
        meta: {
            name: 'Ticket';
        };
    };
    findUnique<T extends TicketFindUniqueArgs>(args: Prisma.SelectSubset<T, TicketFindUniqueArgs<ExtArgs>>): Prisma.Prisma__TicketClient<runtime.Types.Result.GetResult<Prisma.$TicketPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends TicketFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, TicketFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__TicketClient<runtime.Types.Result.GetResult<Prisma.$TicketPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends TicketFindFirstArgs>(args?: Prisma.SelectSubset<T, TicketFindFirstArgs<ExtArgs>>): Prisma.Prisma__TicketClient<runtime.Types.Result.GetResult<Prisma.$TicketPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends TicketFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, TicketFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__TicketClient<runtime.Types.Result.GetResult<Prisma.$TicketPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends TicketFindManyArgs>(args?: Prisma.SelectSubset<T, TicketFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TicketPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends TicketCreateArgs>(args: Prisma.SelectSubset<T, TicketCreateArgs<ExtArgs>>): Prisma.Prisma__TicketClient<runtime.Types.Result.GetResult<Prisma.$TicketPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends TicketCreateManyArgs>(args?: Prisma.SelectSubset<T, TicketCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends TicketCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, TicketCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TicketPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends TicketDeleteArgs>(args: Prisma.SelectSubset<T, TicketDeleteArgs<ExtArgs>>): Prisma.Prisma__TicketClient<runtime.Types.Result.GetResult<Prisma.$TicketPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends TicketUpdateArgs>(args: Prisma.SelectSubset<T, TicketUpdateArgs<ExtArgs>>): Prisma.Prisma__TicketClient<runtime.Types.Result.GetResult<Prisma.$TicketPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends TicketDeleteManyArgs>(args?: Prisma.SelectSubset<T, TicketDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends TicketUpdateManyArgs>(args: Prisma.SelectSubset<T, TicketUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends TicketUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, TicketUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TicketPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends TicketUpsertArgs>(args: Prisma.SelectSubset<T, TicketUpsertArgs<ExtArgs>>): Prisma.Prisma__TicketClient<runtime.Types.Result.GetResult<Prisma.$TicketPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends TicketCountArgs>(args?: Prisma.Subset<T, TicketCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], TicketCountAggregateOutputType> : number>;
    aggregate<T extends TicketAggregateArgs>(args: Prisma.Subset<T, TicketAggregateArgs>): Prisma.PrismaPromise<GetTicketAggregateType<T>>;
    groupBy<T extends TicketGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: TicketGroupByArgs['orderBy'];
    } : {
        orderBy?: TicketGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, TicketGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTicketGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: TicketFieldRefs;
}
export interface Prisma__TicketClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    order<T extends Prisma.OrderDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.OrderDefaultArgs<ExtArgs>>): Prisma.Prisma__OrderClient<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    ticketTier<T extends Prisma.TicketTierDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TicketTierDefaultArgs<ExtArgs>>): Prisma.Prisma__TicketTierClient<runtime.Types.Result.GetResult<Prisma.$TicketTierPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    user<T extends Prisma.Ticket$userArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Ticket$userArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface TicketFieldRefs {
    readonly id: Prisma.FieldRef<"Ticket", 'String'>;
    readonly ticketCode: Prisma.FieldRef<"Ticket", 'String'>;
    readonly holderName: Prisma.FieldRef<"Ticket", 'String'>;
    readonly status: Prisma.FieldRef<"Ticket", 'String'>;
    readonly checkedInAt: Prisma.FieldRef<"Ticket", 'DateTime'>;
    readonly orderId: Prisma.FieldRef<"Ticket", 'String'>;
    readonly ticketTierId: Prisma.FieldRef<"Ticket", 'String'>;
    readonly userId: Prisma.FieldRef<"Ticket", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Ticket", 'DateTime'>;
}
export type TicketFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketSelect<ExtArgs> | null;
    omit?: Prisma.TicketOmit<ExtArgs> | null;
    include?: Prisma.TicketInclude<ExtArgs> | null;
    where: Prisma.TicketWhereUniqueInput;
};
export type TicketFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketSelect<ExtArgs> | null;
    omit?: Prisma.TicketOmit<ExtArgs> | null;
    include?: Prisma.TicketInclude<ExtArgs> | null;
    where: Prisma.TicketWhereUniqueInput;
};
export type TicketFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketSelect<ExtArgs> | null;
    omit?: Prisma.TicketOmit<ExtArgs> | null;
    include?: Prisma.TicketInclude<ExtArgs> | null;
    where?: Prisma.TicketWhereInput;
    orderBy?: Prisma.TicketOrderByWithRelationInput | Prisma.TicketOrderByWithRelationInput[];
    cursor?: Prisma.TicketWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TicketScalarFieldEnum | Prisma.TicketScalarFieldEnum[];
};
export type TicketFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketSelect<ExtArgs> | null;
    omit?: Prisma.TicketOmit<ExtArgs> | null;
    include?: Prisma.TicketInclude<ExtArgs> | null;
    where?: Prisma.TicketWhereInput;
    orderBy?: Prisma.TicketOrderByWithRelationInput | Prisma.TicketOrderByWithRelationInput[];
    cursor?: Prisma.TicketWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TicketScalarFieldEnum | Prisma.TicketScalarFieldEnum[];
};
export type TicketFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketSelect<ExtArgs> | null;
    omit?: Prisma.TicketOmit<ExtArgs> | null;
    include?: Prisma.TicketInclude<ExtArgs> | null;
    where?: Prisma.TicketWhereInput;
    orderBy?: Prisma.TicketOrderByWithRelationInput | Prisma.TicketOrderByWithRelationInput[];
    cursor?: Prisma.TicketWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TicketScalarFieldEnum | Prisma.TicketScalarFieldEnum[];
};
export type TicketCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketSelect<ExtArgs> | null;
    omit?: Prisma.TicketOmit<ExtArgs> | null;
    include?: Prisma.TicketInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TicketCreateInput, Prisma.TicketUncheckedCreateInput>;
};
export type TicketCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.TicketCreateManyInput | Prisma.TicketCreateManyInput[];
    skipDuplicates?: boolean;
};
export type TicketCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.TicketOmit<ExtArgs> | null;
    data: Prisma.TicketCreateManyInput | Prisma.TicketCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.TicketIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type TicketUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketSelect<ExtArgs> | null;
    omit?: Prisma.TicketOmit<ExtArgs> | null;
    include?: Prisma.TicketInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TicketUpdateInput, Prisma.TicketUncheckedUpdateInput>;
    where: Prisma.TicketWhereUniqueInput;
};
export type TicketUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.TicketUpdateManyMutationInput, Prisma.TicketUncheckedUpdateManyInput>;
    where?: Prisma.TicketWhereInput;
    limit?: number;
};
export type TicketUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.TicketOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TicketUpdateManyMutationInput, Prisma.TicketUncheckedUpdateManyInput>;
    where?: Prisma.TicketWhereInput;
    limit?: number;
    include?: Prisma.TicketIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type TicketUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketSelect<ExtArgs> | null;
    omit?: Prisma.TicketOmit<ExtArgs> | null;
    include?: Prisma.TicketInclude<ExtArgs> | null;
    where: Prisma.TicketWhereUniqueInput;
    create: Prisma.XOR<Prisma.TicketCreateInput, Prisma.TicketUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.TicketUpdateInput, Prisma.TicketUncheckedUpdateInput>;
};
export type TicketDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketSelect<ExtArgs> | null;
    omit?: Prisma.TicketOmit<ExtArgs> | null;
    include?: Prisma.TicketInclude<ExtArgs> | null;
    where: Prisma.TicketWhereUniqueInput;
};
export type TicketDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TicketWhereInput;
    limit?: number;
};
export type Ticket$userArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
};
export type TicketDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketSelect<ExtArgs> | null;
    omit?: Prisma.TicketOmit<ExtArgs> | null;
    include?: Prisma.TicketInclude<ExtArgs> | null;
};
