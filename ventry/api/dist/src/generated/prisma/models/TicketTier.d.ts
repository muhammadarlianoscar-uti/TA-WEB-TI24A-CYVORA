import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type TicketTierModel = runtime.Types.Result.DefaultSelection<Prisma.$TicketTierPayload>;
export type AggregateTicketTier = {
    _count: TicketTierCountAggregateOutputType | null;
    _avg: TicketTierAvgAggregateOutputType | null;
    _sum: TicketTierSumAggregateOutputType | null;
    _min: TicketTierMinAggregateOutputType | null;
    _max: TicketTierMaxAggregateOutputType | null;
};
export type TicketTierAvgAggregateOutputType = {
    price: number | null;
    quota: number | null;
    sold: number | null;
};
export type TicketTierSumAggregateOutputType = {
    price: number | null;
    quota: number | null;
    sold: number | null;
};
export type TicketTierMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    price: number | null;
    quota: number | null;
    sold: number | null;
    eventId: string | null;
};
export type TicketTierMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    price: number | null;
    quota: number | null;
    sold: number | null;
    eventId: string | null;
};
export type TicketTierCountAggregateOutputType = {
    id: number;
    name: number;
    price: number;
    quota: number;
    sold: number;
    eventId: number;
    _all: number;
};
export type TicketTierAvgAggregateInputType = {
    price?: true;
    quota?: true;
    sold?: true;
};
export type TicketTierSumAggregateInputType = {
    price?: true;
    quota?: true;
    sold?: true;
};
export type TicketTierMinAggregateInputType = {
    id?: true;
    name?: true;
    price?: true;
    quota?: true;
    sold?: true;
    eventId?: true;
};
export type TicketTierMaxAggregateInputType = {
    id?: true;
    name?: true;
    price?: true;
    quota?: true;
    sold?: true;
    eventId?: true;
};
export type TicketTierCountAggregateInputType = {
    id?: true;
    name?: true;
    price?: true;
    quota?: true;
    sold?: true;
    eventId?: true;
    _all?: true;
};
export type TicketTierAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TicketTierWhereInput;
    orderBy?: Prisma.TicketTierOrderByWithRelationInput | Prisma.TicketTierOrderByWithRelationInput[];
    cursor?: Prisma.TicketTierWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | TicketTierCountAggregateInputType;
    _avg?: TicketTierAvgAggregateInputType;
    _sum?: TicketTierSumAggregateInputType;
    _min?: TicketTierMinAggregateInputType;
    _max?: TicketTierMaxAggregateInputType;
};
export type GetTicketTierAggregateType<T extends TicketTierAggregateArgs> = {
    [P in keyof T & keyof AggregateTicketTier]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateTicketTier[P]> : Prisma.GetScalarType<T[P], AggregateTicketTier[P]>;
};
export type TicketTierGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TicketTierWhereInput;
    orderBy?: Prisma.TicketTierOrderByWithAggregationInput | Prisma.TicketTierOrderByWithAggregationInput[];
    by: Prisma.TicketTierScalarFieldEnum[] | Prisma.TicketTierScalarFieldEnum;
    having?: Prisma.TicketTierScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: TicketTierCountAggregateInputType | true;
    _avg?: TicketTierAvgAggregateInputType;
    _sum?: TicketTierSumAggregateInputType;
    _min?: TicketTierMinAggregateInputType;
    _max?: TicketTierMaxAggregateInputType;
};
export type TicketTierGroupByOutputType = {
    id: string;
    name: string;
    price: number;
    quota: number;
    sold: number;
    eventId: string;
    _count: TicketTierCountAggregateOutputType | null;
    _avg: TicketTierAvgAggregateOutputType | null;
    _sum: TicketTierSumAggregateOutputType | null;
    _min: TicketTierMinAggregateOutputType | null;
    _max: TicketTierMaxAggregateOutputType | null;
};
export type GetTicketTierGroupByPayload<T extends TicketTierGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<TicketTierGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof TicketTierGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], TicketTierGroupByOutputType[P]> : Prisma.GetScalarType<T[P], TicketTierGroupByOutputType[P]>;
}>>;
export type TicketTierWhereInput = {
    AND?: Prisma.TicketTierWhereInput | Prisma.TicketTierWhereInput[];
    OR?: Prisma.TicketTierWhereInput[];
    NOT?: Prisma.TicketTierWhereInput | Prisma.TicketTierWhereInput[];
    id?: Prisma.StringFilter<"TicketTier"> | string;
    name?: Prisma.StringFilter<"TicketTier"> | string;
    price?: Prisma.IntFilter<"TicketTier"> | number;
    quota?: Prisma.IntFilter<"TicketTier"> | number;
    sold?: Prisma.IntFilter<"TicketTier"> | number;
    eventId?: Prisma.StringFilter<"TicketTier"> | string;
    event?: Prisma.XOR<Prisma.EventScalarRelationFilter, Prisma.EventWhereInput>;
    orderItems?: Prisma.OrderItemListRelationFilter;
    tickets?: Prisma.TicketListRelationFilter;
};
export type TicketTierOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    quota?: Prisma.SortOrder;
    sold?: Prisma.SortOrder;
    eventId?: Prisma.SortOrder;
    event?: Prisma.EventOrderByWithRelationInput;
    orderItems?: Prisma.OrderItemOrderByRelationAggregateInput;
    tickets?: Prisma.TicketOrderByRelationAggregateInput;
};
export type TicketTierWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.TicketTierWhereInput | Prisma.TicketTierWhereInput[];
    OR?: Prisma.TicketTierWhereInput[];
    NOT?: Prisma.TicketTierWhereInput | Prisma.TicketTierWhereInput[];
    name?: Prisma.StringFilter<"TicketTier"> | string;
    price?: Prisma.IntFilter<"TicketTier"> | number;
    quota?: Prisma.IntFilter<"TicketTier"> | number;
    sold?: Prisma.IntFilter<"TicketTier"> | number;
    eventId?: Prisma.StringFilter<"TicketTier"> | string;
    event?: Prisma.XOR<Prisma.EventScalarRelationFilter, Prisma.EventWhereInput>;
    orderItems?: Prisma.OrderItemListRelationFilter;
    tickets?: Prisma.TicketListRelationFilter;
}, "id">;
export type TicketTierOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    quota?: Prisma.SortOrder;
    sold?: Prisma.SortOrder;
    eventId?: Prisma.SortOrder;
    _count?: Prisma.TicketTierCountOrderByAggregateInput;
    _avg?: Prisma.TicketTierAvgOrderByAggregateInput;
    _max?: Prisma.TicketTierMaxOrderByAggregateInput;
    _min?: Prisma.TicketTierMinOrderByAggregateInput;
    _sum?: Prisma.TicketTierSumOrderByAggregateInput;
};
export type TicketTierScalarWhereWithAggregatesInput = {
    AND?: Prisma.TicketTierScalarWhereWithAggregatesInput | Prisma.TicketTierScalarWhereWithAggregatesInput[];
    OR?: Prisma.TicketTierScalarWhereWithAggregatesInput[];
    NOT?: Prisma.TicketTierScalarWhereWithAggregatesInput | Prisma.TicketTierScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"TicketTier"> | string;
    name?: Prisma.StringWithAggregatesFilter<"TicketTier"> | string;
    price?: Prisma.IntWithAggregatesFilter<"TicketTier"> | number;
    quota?: Prisma.IntWithAggregatesFilter<"TicketTier"> | number;
    sold?: Prisma.IntWithAggregatesFilter<"TicketTier"> | number;
    eventId?: Prisma.StringWithAggregatesFilter<"TicketTier"> | string;
};
export type TicketTierCreateInput = {
    id?: string;
    name: string;
    price: number;
    quota: number;
    sold?: number;
    event: Prisma.EventCreateNestedOneWithoutTiersInput;
    orderItems?: Prisma.OrderItemCreateNestedManyWithoutTicketTierInput;
    tickets?: Prisma.TicketCreateNestedManyWithoutTicketTierInput;
};
export type TicketTierUncheckedCreateInput = {
    id?: string;
    name: string;
    price: number;
    quota: number;
    sold?: number;
    eventId: string;
    orderItems?: Prisma.OrderItemUncheckedCreateNestedManyWithoutTicketTierInput;
    tickets?: Prisma.TicketUncheckedCreateNestedManyWithoutTicketTierInput;
};
export type TicketTierUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.IntFieldUpdateOperationsInput | number;
    quota?: Prisma.IntFieldUpdateOperationsInput | number;
    sold?: Prisma.IntFieldUpdateOperationsInput | number;
    event?: Prisma.EventUpdateOneRequiredWithoutTiersNestedInput;
    orderItems?: Prisma.OrderItemUpdateManyWithoutTicketTierNestedInput;
    tickets?: Prisma.TicketUpdateManyWithoutTicketTierNestedInput;
};
export type TicketTierUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.IntFieldUpdateOperationsInput | number;
    quota?: Prisma.IntFieldUpdateOperationsInput | number;
    sold?: Prisma.IntFieldUpdateOperationsInput | number;
    eventId?: Prisma.StringFieldUpdateOperationsInput | string;
    orderItems?: Prisma.OrderItemUncheckedUpdateManyWithoutTicketTierNestedInput;
    tickets?: Prisma.TicketUncheckedUpdateManyWithoutTicketTierNestedInput;
};
export type TicketTierCreateManyInput = {
    id?: string;
    name: string;
    price: number;
    quota: number;
    sold?: number;
    eventId: string;
};
export type TicketTierUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.IntFieldUpdateOperationsInput | number;
    quota?: Prisma.IntFieldUpdateOperationsInput | number;
    sold?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type TicketTierUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.IntFieldUpdateOperationsInput | number;
    quota?: Prisma.IntFieldUpdateOperationsInput | number;
    sold?: Prisma.IntFieldUpdateOperationsInput | number;
    eventId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type TicketTierListRelationFilter = {
    every?: Prisma.TicketTierWhereInput;
    some?: Prisma.TicketTierWhereInput;
    none?: Prisma.TicketTierWhereInput;
};
export type TicketTierOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type TicketTierCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    quota?: Prisma.SortOrder;
    sold?: Prisma.SortOrder;
    eventId?: Prisma.SortOrder;
};
export type TicketTierAvgOrderByAggregateInput = {
    price?: Prisma.SortOrder;
    quota?: Prisma.SortOrder;
    sold?: Prisma.SortOrder;
};
export type TicketTierMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    quota?: Prisma.SortOrder;
    sold?: Prisma.SortOrder;
    eventId?: Prisma.SortOrder;
};
export type TicketTierMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    price?: Prisma.SortOrder;
    quota?: Prisma.SortOrder;
    sold?: Prisma.SortOrder;
    eventId?: Prisma.SortOrder;
};
export type TicketTierSumOrderByAggregateInput = {
    price?: Prisma.SortOrder;
    quota?: Prisma.SortOrder;
    sold?: Prisma.SortOrder;
};
export type TicketTierScalarRelationFilter = {
    is?: Prisma.TicketTierWhereInput;
    isNot?: Prisma.TicketTierWhereInput;
};
export type TicketTierCreateNestedManyWithoutEventInput = {
    create?: Prisma.XOR<Prisma.TicketTierCreateWithoutEventInput, Prisma.TicketTierUncheckedCreateWithoutEventInput> | Prisma.TicketTierCreateWithoutEventInput[] | Prisma.TicketTierUncheckedCreateWithoutEventInput[];
    connectOrCreate?: Prisma.TicketTierCreateOrConnectWithoutEventInput | Prisma.TicketTierCreateOrConnectWithoutEventInput[];
    createMany?: Prisma.TicketTierCreateManyEventInputEnvelope;
    connect?: Prisma.TicketTierWhereUniqueInput | Prisma.TicketTierWhereUniqueInput[];
};
export type TicketTierUncheckedCreateNestedManyWithoutEventInput = {
    create?: Prisma.XOR<Prisma.TicketTierCreateWithoutEventInput, Prisma.TicketTierUncheckedCreateWithoutEventInput> | Prisma.TicketTierCreateWithoutEventInput[] | Prisma.TicketTierUncheckedCreateWithoutEventInput[];
    connectOrCreate?: Prisma.TicketTierCreateOrConnectWithoutEventInput | Prisma.TicketTierCreateOrConnectWithoutEventInput[];
    createMany?: Prisma.TicketTierCreateManyEventInputEnvelope;
    connect?: Prisma.TicketTierWhereUniqueInput | Prisma.TicketTierWhereUniqueInput[];
};
export type TicketTierUpdateManyWithoutEventNestedInput = {
    create?: Prisma.XOR<Prisma.TicketTierCreateWithoutEventInput, Prisma.TicketTierUncheckedCreateWithoutEventInput> | Prisma.TicketTierCreateWithoutEventInput[] | Prisma.TicketTierUncheckedCreateWithoutEventInput[];
    connectOrCreate?: Prisma.TicketTierCreateOrConnectWithoutEventInput | Prisma.TicketTierCreateOrConnectWithoutEventInput[];
    upsert?: Prisma.TicketTierUpsertWithWhereUniqueWithoutEventInput | Prisma.TicketTierUpsertWithWhereUniqueWithoutEventInput[];
    createMany?: Prisma.TicketTierCreateManyEventInputEnvelope;
    set?: Prisma.TicketTierWhereUniqueInput | Prisma.TicketTierWhereUniqueInput[];
    disconnect?: Prisma.TicketTierWhereUniqueInput | Prisma.TicketTierWhereUniqueInput[];
    delete?: Prisma.TicketTierWhereUniqueInput | Prisma.TicketTierWhereUniqueInput[];
    connect?: Prisma.TicketTierWhereUniqueInput | Prisma.TicketTierWhereUniqueInput[];
    update?: Prisma.TicketTierUpdateWithWhereUniqueWithoutEventInput | Prisma.TicketTierUpdateWithWhereUniqueWithoutEventInput[];
    updateMany?: Prisma.TicketTierUpdateManyWithWhereWithoutEventInput | Prisma.TicketTierUpdateManyWithWhereWithoutEventInput[];
    deleteMany?: Prisma.TicketTierScalarWhereInput | Prisma.TicketTierScalarWhereInput[];
};
export type TicketTierUncheckedUpdateManyWithoutEventNestedInput = {
    create?: Prisma.XOR<Prisma.TicketTierCreateWithoutEventInput, Prisma.TicketTierUncheckedCreateWithoutEventInput> | Prisma.TicketTierCreateWithoutEventInput[] | Prisma.TicketTierUncheckedCreateWithoutEventInput[];
    connectOrCreate?: Prisma.TicketTierCreateOrConnectWithoutEventInput | Prisma.TicketTierCreateOrConnectWithoutEventInput[];
    upsert?: Prisma.TicketTierUpsertWithWhereUniqueWithoutEventInput | Prisma.TicketTierUpsertWithWhereUniqueWithoutEventInput[];
    createMany?: Prisma.TicketTierCreateManyEventInputEnvelope;
    set?: Prisma.TicketTierWhereUniqueInput | Prisma.TicketTierWhereUniqueInput[];
    disconnect?: Prisma.TicketTierWhereUniqueInput | Prisma.TicketTierWhereUniqueInput[];
    delete?: Prisma.TicketTierWhereUniqueInput | Prisma.TicketTierWhereUniqueInput[];
    connect?: Prisma.TicketTierWhereUniqueInput | Prisma.TicketTierWhereUniqueInput[];
    update?: Prisma.TicketTierUpdateWithWhereUniqueWithoutEventInput | Prisma.TicketTierUpdateWithWhereUniqueWithoutEventInput[];
    updateMany?: Prisma.TicketTierUpdateManyWithWhereWithoutEventInput | Prisma.TicketTierUpdateManyWithWhereWithoutEventInput[];
    deleteMany?: Prisma.TicketTierScalarWhereInput | Prisma.TicketTierScalarWhereInput[];
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type TicketTierCreateNestedOneWithoutOrderItemsInput = {
    create?: Prisma.XOR<Prisma.TicketTierCreateWithoutOrderItemsInput, Prisma.TicketTierUncheckedCreateWithoutOrderItemsInput>;
    connectOrCreate?: Prisma.TicketTierCreateOrConnectWithoutOrderItemsInput;
    connect?: Prisma.TicketTierWhereUniqueInput;
};
export type TicketTierUpdateOneRequiredWithoutOrderItemsNestedInput = {
    create?: Prisma.XOR<Prisma.TicketTierCreateWithoutOrderItemsInput, Prisma.TicketTierUncheckedCreateWithoutOrderItemsInput>;
    connectOrCreate?: Prisma.TicketTierCreateOrConnectWithoutOrderItemsInput;
    upsert?: Prisma.TicketTierUpsertWithoutOrderItemsInput;
    connect?: Prisma.TicketTierWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TicketTierUpdateToOneWithWhereWithoutOrderItemsInput, Prisma.TicketTierUpdateWithoutOrderItemsInput>, Prisma.TicketTierUncheckedUpdateWithoutOrderItemsInput>;
};
export type TicketTierCreateNestedOneWithoutTicketsInput = {
    create?: Prisma.XOR<Prisma.TicketTierCreateWithoutTicketsInput, Prisma.TicketTierUncheckedCreateWithoutTicketsInput>;
    connectOrCreate?: Prisma.TicketTierCreateOrConnectWithoutTicketsInput;
    connect?: Prisma.TicketTierWhereUniqueInput;
};
export type TicketTierUpdateOneRequiredWithoutTicketsNestedInput = {
    create?: Prisma.XOR<Prisma.TicketTierCreateWithoutTicketsInput, Prisma.TicketTierUncheckedCreateWithoutTicketsInput>;
    connectOrCreate?: Prisma.TicketTierCreateOrConnectWithoutTicketsInput;
    upsert?: Prisma.TicketTierUpsertWithoutTicketsInput;
    connect?: Prisma.TicketTierWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TicketTierUpdateToOneWithWhereWithoutTicketsInput, Prisma.TicketTierUpdateWithoutTicketsInput>, Prisma.TicketTierUncheckedUpdateWithoutTicketsInput>;
};
export type TicketTierCreateWithoutEventInput = {
    id?: string;
    name: string;
    price: number;
    quota: number;
    sold?: number;
    orderItems?: Prisma.OrderItemCreateNestedManyWithoutTicketTierInput;
    tickets?: Prisma.TicketCreateNestedManyWithoutTicketTierInput;
};
export type TicketTierUncheckedCreateWithoutEventInput = {
    id?: string;
    name: string;
    price: number;
    quota: number;
    sold?: number;
    orderItems?: Prisma.OrderItemUncheckedCreateNestedManyWithoutTicketTierInput;
    tickets?: Prisma.TicketUncheckedCreateNestedManyWithoutTicketTierInput;
};
export type TicketTierCreateOrConnectWithoutEventInput = {
    where: Prisma.TicketTierWhereUniqueInput;
    create: Prisma.XOR<Prisma.TicketTierCreateWithoutEventInput, Prisma.TicketTierUncheckedCreateWithoutEventInput>;
};
export type TicketTierCreateManyEventInputEnvelope = {
    data: Prisma.TicketTierCreateManyEventInput | Prisma.TicketTierCreateManyEventInput[];
    skipDuplicates?: boolean;
};
export type TicketTierUpsertWithWhereUniqueWithoutEventInput = {
    where: Prisma.TicketTierWhereUniqueInput;
    update: Prisma.XOR<Prisma.TicketTierUpdateWithoutEventInput, Prisma.TicketTierUncheckedUpdateWithoutEventInput>;
    create: Prisma.XOR<Prisma.TicketTierCreateWithoutEventInput, Prisma.TicketTierUncheckedCreateWithoutEventInput>;
};
export type TicketTierUpdateWithWhereUniqueWithoutEventInput = {
    where: Prisma.TicketTierWhereUniqueInput;
    data: Prisma.XOR<Prisma.TicketTierUpdateWithoutEventInput, Prisma.TicketTierUncheckedUpdateWithoutEventInput>;
};
export type TicketTierUpdateManyWithWhereWithoutEventInput = {
    where: Prisma.TicketTierScalarWhereInput;
    data: Prisma.XOR<Prisma.TicketTierUpdateManyMutationInput, Prisma.TicketTierUncheckedUpdateManyWithoutEventInput>;
};
export type TicketTierScalarWhereInput = {
    AND?: Prisma.TicketTierScalarWhereInput | Prisma.TicketTierScalarWhereInput[];
    OR?: Prisma.TicketTierScalarWhereInput[];
    NOT?: Prisma.TicketTierScalarWhereInput | Prisma.TicketTierScalarWhereInput[];
    id?: Prisma.StringFilter<"TicketTier"> | string;
    name?: Prisma.StringFilter<"TicketTier"> | string;
    price?: Prisma.IntFilter<"TicketTier"> | number;
    quota?: Prisma.IntFilter<"TicketTier"> | number;
    sold?: Prisma.IntFilter<"TicketTier"> | number;
    eventId?: Prisma.StringFilter<"TicketTier"> | string;
};
export type TicketTierCreateWithoutOrderItemsInput = {
    id?: string;
    name: string;
    price: number;
    quota: number;
    sold?: number;
    event: Prisma.EventCreateNestedOneWithoutTiersInput;
    tickets?: Prisma.TicketCreateNestedManyWithoutTicketTierInput;
};
export type TicketTierUncheckedCreateWithoutOrderItemsInput = {
    id?: string;
    name: string;
    price: number;
    quota: number;
    sold?: number;
    eventId: string;
    tickets?: Prisma.TicketUncheckedCreateNestedManyWithoutTicketTierInput;
};
export type TicketTierCreateOrConnectWithoutOrderItemsInput = {
    where: Prisma.TicketTierWhereUniqueInput;
    create: Prisma.XOR<Prisma.TicketTierCreateWithoutOrderItemsInput, Prisma.TicketTierUncheckedCreateWithoutOrderItemsInput>;
};
export type TicketTierUpsertWithoutOrderItemsInput = {
    update: Prisma.XOR<Prisma.TicketTierUpdateWithoutOrderItemsInput, Prisma.TicketTierUncheckedUpdateWithoutOrderItemsInput>;
    create: Prisma.XOR<Prisma.TicketTierCreateWithoutOrderItemsInput, Prisma.TicketTierUncheckedCreateWithoutOrderItemsInput>;
    where?: Prisma.TicketTierWhereInput;
};
export type TicketTierUpdateToOneWithWhereWithoutOrderItemsInput = {
    where?: Prisma.TicketTierWhereInput;
    data: Prisma.XOR<Prisma.TicketTierUpdateWithoutOrderItemsInput, Prisma.TicketTierUncheckedUpdateWithoutOrderItemsInput>;
};
export type TicketTierUpdateWithoutOrderItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.IntFieldUpdateOperationsInput | number;
    quota?: Prisma.IntFieldUpdateOperationsInput | number;
    sold?: Prisma.IntFieldUpdateOperationsInput | number;
    event?: Prisma.EventUpdateOneRequiredWithoutTiersNestedInput;
    tickets?: Prisma.TicketUpdateManyWithoutTicketTierNestedInput;
};
export type TicketTierUncheckedUpdateWithoutOrderItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.IntFieldUpdateOperationsInput | number;
    quota?: Prisma.IntFieldUpdateOperationsInput | number;
    sold?: Prisma.IntFieldUpdateOperationsInput | number;
    eventId?: Prisma.StringFieldUpdateOperationsInput | string;
    tickets?: Prisma.TicketUncheckedUpdateManyWithoutTicketTierNestedInput;
};
export type TicketTierCreateWithoutTicketsInput = {
    id?: string;
    name: string;
    price: number;
    quota: number;
    sold?: number;
    event: Prisma.EventCreateNestedOneWithoutTiersInput;
    orderItems?: Prisma.OrderItemCreateNestedManyWithoutTicketTierInput;
};
export type TicketTierUncheckedCreateWithoutTicketsInput = {
    id?: string;
    name: string;
    price: number;
    quota: number;
    sold?: number;
    eventId: string;
    orderItems?: Prisma.OrderItemUncheckedCreateNestedManyWithoutTicketTierInput;
};
export type TicketTierCreateOrConnectWithoutTicketsInput = {
    where: Prisma.TicketTierWhereUniqueInput;
    create: Prisma.XOR<Prisma.TicketTierCreateWithoutTicketsInput, Prisma.TicketTierUncheckedCreateWithoutTicketsInput>;
};
export type TicketTierUpsertWithoutTicketsInput = {
    update: Prisma.XOR<Prisma.TicketTierUpdateWithoutTicketsInput, Prisma.TicketTierUncheckedUpdateWithoutTicketsInput>;
    create: Prisma.XOR<Prisma.TicketTierCreateWithoutTicketsInput, Prisma.TicketTierUncheckedCreateWithoutTicketsInput>;
    where?: Prisma.TicketTierWhereInput;
};
export type TicketTierUpdateToOneWithWhereWithoutTicketsInput = {
    where?: Prisma.TicketTierWhereInput;
    data: Prisma.XOR<Prisma.TicketTierUpdateWithoutTicketsInput, Prisma.TicketTierUncheckedUpdateWithoutTicketsInput>;
};
export type TicketTierUpdateWithoutTicketsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.IntFieldUpdateOperationsInput | number;
    quota?: Prisma.IntFieldUpdateOperationsInput | number;
    sold?: Prisma.IntFieldUpdateOperationsInput | number;
    event?: Prisma.EventUpdateOneRequiredWithoutTiersNestedInput;
    orderItems?: Prisma.OrderItemUpdateManyWithoutTicketTierNestedInput;
};
export type TicketTierUncheckedUpdateWithoutTicketsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.IntFieldUpdateOperationsInput | number;
    quota?: Prisma.IntFieldUpdateOperationsInput | number;
    sold?: Prisma.IntFieldUpdateOperationsInput | number;
    eventId?: Prisma.StringFieldUpdateOperationsInput | string;
    orderItems?: Prisma.OrderItemUncheckedUpdateManyWithoutTicketTierNestedInput;
};
export type TicketTierCreateManyEventInput = {
    id?: string;
    name: string;
    price: number;
    quota: number;
    sold?: number;
};
export type TicketTierUpdateWithoutEventInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.IntFieldUpdateOperationsInput | number;
    quota?: Prisma.IntFieldUpdateOperationsInput | number;
    sold?: Prisma.IntFieldUpdateOperationsInput | number;
    orderItems?: Prisma.OrderItemUpdateManyWithoutTicketTierNestedInput;
    tickets?: Prisma.TicketUpdateManyWithoutTicketTierNestedInput;
};
export type TicketTierUncheckedUpdateWithoutEventInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.IntFieldUpdateOperationsInput | number;
    quota?: Prisma.IntFieldUpdateOperationsInput | number;
    sold?: Prisma.IntFieldUpdateOperationsInput | number;
    orderItems?: Prisma.OrderItemUncheckedUpdateManyWithoutTicketTierNestedInput;
    tickets?: Prisma.TicketUncheckedUpdateManyWithoutTicketTierNestedInput;
};
export type TicketTierUncheckedUpdateManyWithoutEventInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    price?: Prisma.IntFieldUpdateOperationsInput | number;
    quota?: Prisma.IntFieldUpdateOperationsInput | number;
    sold?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type TicketTierCountOutputType = {
    orderItems: number;
    tickets: number;
};
export type TicketTierCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    orderItems?: boolean | TicketTierCountOutputTypeCountOrderItemsArgs;
    tickets?: boolean | TicketTierCountOutputTypeCountTicketsArgs;
};
export type TicketTierCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketTierCountOutputTypeSelect<ExtArgs> | null;
};
export type TicketTierCountOutputTypeCountOrderItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OrderItemWhereInput;
};
export type TicketTierCountOutputTypeCountTicketsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TicketWhereInput;
};
export type TicketTierSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    price?: boolean;
    quota?: boolean;
    sold?: boolean;
    eventId?: boolean;
    event?: boolean | Prisma.EventDefaultArgs<ExtArgs>;
    orderItems?: boolean | Prisma.TicketTier$orderItemsArgs<ExtArgs>;
    tickets?: boolean | Prisma.TicketTier$ticketsArgs<ExtArgs>;
    _count?: boolean | Prisma.TicketTierCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["ticketTier"]>;
export type TicketTierSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    price?: boolean;
    quota?: boolean;
    sold?: boolean;
    eventId?: boolean;
    event?: boolean | Prisma.EventDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["ticketTier"]>;
export type TicketTierSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    price?: boolean;
    quota?: boolean;
    sold?: boolean;
    eventId?: boolean;
    event?: boolean | Prisma.EventDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["ticketTier"]>;
export type TicketTierSelectScalar = {
    id?: boolean;
    name?: boolean;
    price?: boolean;
    quota?: boolean;
    sold?: boolean;
    eventId?: boolean;
};
export type TicketTierOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "price" | "quota" | "sold" | "eventId", ExtArgs["result"]["ticketTier"]>;
export type TicketTierInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    event?: boolean | Prisma.EventDefaultArgs<ExtArgs>;
    orderItems?: boolean | Prisma.TicketTier$orderItemsArgs<ExtArgs>;
    tickets?: boolean | Prisma.TicketTier$ticketsArgs<ExtArgs>;
    _count?: boolean | Prisma.TicketTierCountOutputTypeDefaultArgs<ExtArgs>;
};
export type TicketTierIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    event?: boolean | Prisma.EventDefaultArgs<ExtArgs>;
};
export type TicketTierIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    event?: boolean | Prisma.EventDefaultArgs<ExtArgs>;
};
export type $TicketTierPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "TicketTier";
    objects: {
        event: Prisma.$EventPayload<ExtArgs>;
        orderItems: Prisma.$OrderItemPayload<ExtArgs>[];
        tickets: Prisma.$TicketPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        price: number;
        quota: number;
        sold: number;
        eventId: string;
    }, ExtArgs["result"]["ticketTier"]>;
    composites: {};
};
export type TicketTierGetPayload<S extends boolean | null | undefined | TicketTierDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$TicketTierPayload, S>;
export type TicketTierCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<TicketTierFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: TicketTierCountAggregateInputType | true;
};
export interface TicketTierDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['TicketTier'];
        meta: {
            name: 'TicketTier';
        };
    };
    findUnique<T extends TicketTierFindUniqueArgs>(args: Prisma.SelectSubset<T, TicketTierFindUniqueArgs<ExtArgs>>): Prisma.Prisma__TicketTierClient<runtime.Types.Result.GetResult<Prisma.$TicketTierPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends TicketTierFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, TicketTierFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__TicketTierClient<runtime.Types.Result.GetResult<Prisma.$TicketTierPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends TicketTierFindFirstArgs>(args?: Prisma.SelectSubset<T, TicketTierFindFirstArgs<ExtArgs>>): Prisma.Prisma__TicketTierClient<runtime.Types.Result.GetResult<Prisma.$TicketTierPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends TicketTierFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, TicketTierFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__TicketTierClient<runtime.Types.Result.GetResult<Prisma.$TicketTierPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends TicketTierFindManyArgs>(args?: Prisma.SelectSubset<T, TicketTierFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TicketTierPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends TicketTierCreateArgs>(args: Prisma.SelectSubset<T, TicketTierCreateArgs<ExtArgs>>): Prisma.Prisma__TicketTierClient<runtime.Types.Result.GetResult<Prisma.$TicketTierPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends TicketTierCreateManyArgs>(args?: Prisma.SelectSubset<T, TicketTierCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends TicketTierCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, TicketTierCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TicketTierPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends TicketTierDeleteArgs>(args: Prisma.SelectSubset<T, TicketTierDeleteArgs<ExtArgs>>): Prisma.Prisma__TicketTierClient<runtime.Types.Result.GetResult<Prisma.$TicketTierPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends TicketTierUpdateArgs>(args: Prisma.SelectSubset<T, TicketTierUpdateArgs<ExtArgs>>): Prisma.Prisma__TicketTierClient<runtime.Types.Result.GetResult<Prisma.$TicketTierPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends TicketTierDeleteManyArgs>(args?: Prisma.SelectSubset<T, TicketTierDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends TicketTierUpdateManyArgs>(args: Prisma.SelectSubset<T, TicketTierUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends TicketTierUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, TicketTierUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TicketTierPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends TicketTierUpsertArgs>(args: Prisma.SelectSubset<T, TicketTierUpsertArgs<ExtArgs>>): Prisma.Prisma__TicketTierClient<runtime.Types.Result.GetResult<Prisma.$TicketTierPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends TicketTierCountArgs>(args?: Prisma.Subset<T, TicketTierCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], TicketTierCountAggregateOutputType> : number>;
    aggregate<T extends TicketTierAggregateArgs>(args: Prisma.Subset<T, TicketTierAggregateArgs>): Prisma.PrismaPromise<GetTicketTierAggregateType<T>>;
    groupBy<T extends TicketTierGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: TicketTierGroupByArgs['orderBy'];
    } : {
        orderBy?: TicketTierGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, TicketTierGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTicketTierGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: TicketTierFieldRefs;
}
export interface Prisma__TicketTierClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    event<T extends Prisma.EventDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EventDefaultArgs<ExtArgs>>): Prisma.Prisma__EventClient<runtime.Types.Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    orderItems<T extends Prisma.TicketTier$orderItemsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TicketTier$orderItemsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OrderItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    tickets<T extends Prisma.TicketTier$ticketsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TicketTier$ticketsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TicketPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface TicketTierFieldRefs {
    readonly id: Prisma.FieldRef<"TicketTier", 'String'>;
    readonly name: Prisma.FieldRef<"TicketTier", 'String'>;
    readonly price: Prisma.FieldRef<"TicketTier", 'Int'>;
    readonly quota: Prisma.FieldRef<"TicketTier", 'Int'>;
    readonly sold: Prisma.FieldRef<"TicketTier", 'Int'>;
    readonly eventId: Prisma.FieldRef<"TicketTier", 'String'>;
}
export type TicketTierFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketTierSelect<ExtArgs> | null;
    omit?: Prisma.TicketTierOmit<ExtArgs> | null;
    include?: Prisma.TicketTierInclude<ExtArgs> | null;
    where: Prisma.TicketTierWhereUniqueInput;
};
export type TicketTierFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketTierSelect<ExtArgs> | null;
    omit?: Prisma.TicketTierOmit<ExtArgs> | null;
    include?: Prisma.TicketTierInclude<ExtArgs> | null;
    where: Prisma.TicketTierWhereUniqueInput;
};
export type TicketTierFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketTierSelect<ExtArgs> | null;
    omit?: Prisma.TicketTierOmit<ExtArgs> | null;
    include?: Prisma.TicketTierInclude<ExtArgs> | null;
    where?: Prisma.TicketTierWhereInput;
    orderBy?: Prisma.TicketTierOrderByWithRelationInput | Prisma.TicketTierOrderByWithRelationInput[];
    cursor?: Prisma.TicketTierWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TicketTierScalarFieldEnum | Prisma.TicketTierScalarFieldEnum[];
};
export type TicketTierFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketTierSelect<ExtArgs> | null;
    omit?: Prisma.TicketTierOmit<ExtArgs> | null;
    include?: Prisma.TicketTierInclude<ExtArgs> | null;
    where?: Prisma.TicketTierWhereInput;
    orderBy?: Prisma.TicketTierOrderByWithRelationInput | Prisma.TicketTierOrderByWithRelationInput[];
    cursor?: Prisma.TicketTierWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TicketTierScalarFieldEnum | Prisma.TicketTierScalarFieldEnum[];
};
export type TicketTierFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketTierSelect<ExtArgs> | null;
    omit?: Prisma.TicketTierOmit<ExtArgs> | null;
    include?: Prisma.TicketTierInclude<ExtArgs> | null;
    where?: Prisma.TicketTierWhereInput;
    orderBy?: Prisma.TicketTierOrderByWithRelationInput | Prisma.TicketTierOrderByWithRelationInput[];
    cursor?: Prisma.TicketTierWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TicketTierScalarFieldEnum | Prisma.TicketTierScalarFieldEnum[];
};
export type TicketTierCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketTierSelect<ExtArgs> | null;
    omit?: Prisma.TicketTierOmit<ExtArgs> | null;
    include?: Prisma.TicketTierInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TicketTierCreateInput, Prisma.TicketTierUncheckedCreateInput>;
};
export type TicketTierCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.TicketTierCreateManyInput | Prisma.TicketTierCreateManyInput[];
    skipDuplicates?: boolean;
};
export type TicketTierCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketTierSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.TicketTierOmit<ExtArgs> | null;
    data: Prisma.TicketTierCreateManyInput | Prisma.TicketTierCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.TicketTierIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type TicketTierUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketTierSelect<ExtArgs> | null;
    omit?: Prisma.TicketTierOmit<ExtArgs> | null;
    include?: Prisma.TicketTierInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TicketTierUpdateInput, Prisma.TicketTierUncheckedUpdateInput>;
    where: Prisma.TicketTierWhereUniqueInput;
};
export type TicketTierUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.TicketTierUpdateManyMutationInput, Prisma.TicketTierUncheckedUpdateManyInput>;
    where?: Prisma.TicketTierWhereInput;
    limit?: number;
};
export type TicketTierUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketTierSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.TicketTierOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.TicketTierUpdateManyMutationInput, Prisma.TicketTierUncheckedUpdateManyInput>;
    where?: Prisma.TicketTierWhereInput;
    limit?: number;
    include?: Prisma.TicketTierIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type TicketTierUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketTierSelect<ExtArgs> | null;
    omit?: Prisma.TicketTierOmit<ExtArgs> | null;
    include?: Prisma.TicketTierInclude<ExtArgs> | null;
    where: Prisma.TicketTierWhereUniqueInput;
    create: Prisma.XOR<Prisma.TicketTierCreateInput, Prisma.TicketTierUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.TicketTierUpdateInput, Prisma.TicketTierUncheckedUpdateInput>;
};
export type TicketTierDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketTierSelect<ExtArgs> | null;
    omit?: Prisma.TicketTierOmit<ExtArgs> | null;
    include?: Prisma.TicketTierInclude<ExtArgs> | null;
    where: Prisma.TicketTierWhereUniqueInput;
};
export type TicketTierDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TicketTierWhereInput;
    limit?: number;
};
export type TicketTier$orderItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderItemSelect<ExtArgs> | null;
    omit?: Prisma.OrderItemOmit<ExtArgs> | null;
    include?: Prisma.OrderItemInclude<ExtArgs> | null;
    where?: Prisma.OrderItemWhereInput;
    orderBy?: Prisma.OrderItemOrderByWithRelationInput | Prisma.OrderItemOrderByWithRelationInput[];
    cursor?: Prisma.OrderItemWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.OrderItemScalarFieldEnum | Prisma.OrderItemScalarFieldEnum[];
};
export type TicketTier$ticketsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type TicketTierDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.TicketTierSelect<ExtArgs> | null;
    omit?: Prisma.TicketTierOmit<ExtArgs> | null;
    include?: Prisma.TicketTierInclude<ExtArgs> | null;
};
