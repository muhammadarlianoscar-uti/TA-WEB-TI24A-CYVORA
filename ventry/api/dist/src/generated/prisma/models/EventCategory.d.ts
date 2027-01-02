import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type EventCategoryModel = runtime.Types.Result.DefaultSelection<Prisma.$EventCategoryPayload>;
export type AggregateEventCategory = {
    _count: EventCategoryCountAggregateOutputType | null;
    _min: EventCategoryMinAggregateOutputType | null;
    _max: EventCategoryMaxAggregateOutputType | null;
};
export type EventCategoryMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    slug: string | null;
};
export type EventCategoryMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    slug: string | null;
};
export type EventCategoryCountAggregateOutputType = {
    id: number;
    name: number;
    slug: number;
    _all: number;
};
export type EventCategoryMinAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
};
export type EventCategoryMaxAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
};
export type EventCategoryCountAggregateInputType = {
    id?: true;
    name?: true;
    slug?: true;
    _all?: true;
};
export type EventCategoryAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EventCategoryWhereInput;
    orderBy?: Prisma.EventCategoryOrderByWithRelationInput | Prisma.EventCategoryOrderByWithRelationInput[];
    cursor?: Prisma.EventCategoryWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | EventCategoryCountAggregateInputType;
    _min?: EventCategoryMinAggregateInputType;
    _max?: EventCategoryMaxAggregateInputType;
};
export type GetEventCategoryAggregateType<T extends EventCategoryAggregateArgs> = {
    [P in keyof T & keyof AggregateEventCategory]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEventCategory[P]> : Prisma.GetScalarType<T[P], AggregateEventCategory[P]>;
};
export type EventCategoryGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EventCategoryWhereInput;
    orderBy?: Prisma.EventCategoryOrderByWithAggregationInput | Prisma.EventCategoryOrderByWithAggregationInput[];
    by: Prisma.EventCategoryScalarFieldEnum[] | Prisma.EventCategoryScalarFieldEnum;
    having?: Prisma.EventCategoryScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: EventCategoryCountAggregateInputType | true;
    _min?: EventCategoryMinAggregateInputType;
    _max?: EventCategoryMaxAggregateInputType;
};
export type EventCategoryGroupByOutputType = {
    id: string;
    name: string;
    slug: string;
    _count: EventCategoryCountAggregateOutputType | null;
    _min: EventCategoryMinAggregateOutputType | null;
    _max: EventCategoryMaxAggregateOutputType | null;
};
export type GetEventCategoryGroupByPayload<T extends EventCategoryGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<EventCategoryGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof EventCategoryGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], EventCategoryGroupByOutputType[P]> : Prisma.GetScalarType<T[P], EventCategoryGroupByOutputType[P]>;
}>>;
export type EventCategoryWhereInput = {
    AND?: Prisma.EventCategoryWhereInput | Prisma.EventCategoryWhereInput[];
    OR?: Prisma.EventCategoryWhereInput[];
    NOT?: Prisma.EventCategoryWhereInput | Prisma.EventCategoryWhereInput[];
    id?: Prisma.StringFilter<"EventCategory"> | string;
    name?: Prisma.StringFilter<"EventCategory"> | string;
    slug?: Prisma.StringFilter<"EventCategory"> | string;
    events?: Prisma.EventListRelationFilter;
};
export type EventCategoryOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    events?: Prisma.EventOrderByRelationAggregateInput;
};
export type EventCategoryWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    name?: string;
    slug?: string;
    AND?: Prisma.EventCategoryWhereInput | Prisma.EventCategoryWhereInput[];
    OR?: Prisma.EventCategoryWhereInput[];
    NOT?: Prisma.EventCategoryWhereInput | Prisma.EventCategoryWhereInput[];
    events?: Prisma.EventListRelationFilter;
}, "id" | "name" | "slug">;
export type EventCategoryOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
    _count?: Prisma.EventCategoryCountOrderByAggregateInput;
    _max?: Prisma.EventCategoryMaxOrderByAggregateInput;
    _min?: Prisma.EventCategoryMinOrderByAggregateInput;
};
export type EventCategoryScalarWhereWithAggregatesInput = {
    AND?: Prisma.EventCategoryScalarWhereWithAggregatesInput | Prisma.EventCategoryScalarWhereWithAggregatesInput[];
    OR?: Prisma.EventCategoryScalarWhereWithAggregatesInput[];
    NOT?: Prisma.EventCategoryScalarWhereWithAggregatesInput | Prisma.EventCategoryScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"EventCategory"> | string;
    name?: Prisma.StringWithAggregatesFilter<"EventCategory"> | string;
    slug?: Prisma.StringWithAggregatesFilter<"EventCategory"> | string;
};
export type EventCategoryCreateInput = {
    id?: string;
    name: string;
    slug: string;
    events?: Prisma.EventCreateNestedManyWithoutCategoryInput;
};
export type EventCategoryUncheckedCreateInput = {
    id?: string;
    name: string;
    slug: string;
    events?: Prisma.EventUncheckedCreateNestedManyWithoutCategoryInput;
};
export type EventCategoryUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    events?: Prisma.EventUpdateManyWithoutCategoryNestedInput;
};
export type EventCategoryUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
    events?: Prisma.EventUncheckedUpdateManyWithoutCategoryNestedInput;
};
export type EventCategoryCreateManyInput = {
    id?: string;
    name: string;
    slug: string;
};
export type EventCategoryUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type EventCategoryUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type EventCategoryCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
};
export type EventCategoryMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
};
export type EventCategoryMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    slug?: Prisma.SortOrder;
};
export type EventCategoryScalarRelationFilter = {
    is?: Prisma.EventCategoryWhereInput;
    isNot?: Prisma.EventCategoryWhereInput;
};
export type EventCategoryCreateNestedOneWithoutEventsInput = {
    create?: Prisma.XOR<Prisma.EventCategoryCreateWithoutEventsInput, Prisma.EventCategoryUncheckedCreateWithoutEventsInput>;
    connectOrCreate?: Prisma.EventCategoryCreateOrConnectWithoutEventsInput;
    connect?: Prisma.EventCategoryWhereUniqueInput;
};
export type EventCategoryUpdateOneRequiredWithoutEventsNestedInput = {
    create?: Prisma.XOR<Prisma.EventCategoryCreateWithoutEventsInput, Prisma.EventCategoryUncheckedCreateWithoutEventsInput>;
    connectOrCreate?: Prisma.EventCategoryCreateOrConnectWithoutEventsInput;
    upsert?: Prisma.EventCategoryUpsertWithoutEventsInput;
    connect?: Prisma.EventCategoryWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.EventCategoryUpdateToOneWithWhereWithoutEventsInput, Prisma.EventCategoryUpdateWithoutEventsInput>, Prisma.EventCategoryUncheckedUpdateWithoutEventsInput>;
};
export type EventCategoryCreateWithoutEventsInput = {
    id?: string;
    name: string;
    slug: string;
};
export type EventCategoryUncheckedCreateWithoutEventsInput = {
    id?: string;
    name: string;
    slug: string;
};
export type EventCategoryCreateOrConnectWithoutEventsInput = {
    where: Prisma.EventCategoryWhereUniqueInput;
    create: Prisma.XOR<Prisma.EventCategoryCreateWithoutEventsInput, Prisma.EventCategoryUncheckedCreateWithoutEventsInput>;
};
export type EventCategoryUpsertWithoutEventsInput = {
    update: Prisma.XOR<Prisma.EventCategoryUpdateWithoutEventsInput, Prisma.EventCategoryUncheckedUpdateWithoutEventsInput>;
    create: Prisma.XOR<Prisma.EventCategoryCreateWithoutEventsInput, Prisma.EventCategoryUncheckedCreateWithoutEventsInput>;
    where?: Prisma.EventCategoryWhereInput;
};
export type EventCategoryUpdateToOneWithWhereWithoutEventsInput = {
    where?: Prisma.EventCategoryWhereInput;
    data: Prisma.XOR<Prisma.EventCategoryUpdateWithoutEventsInput, Prisma.EventCategoryUncheckedUpdateWithoutEventsInput>;
};
export type EventCategoryUpdateWithoutEventsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type EventCategoryUncheckedUpdateWithoutEventsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    slug?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type EventCategoryCountOutputType = {
    events: number;
};
export type EventCategoryCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    events?: boolean | EventCategoryCountOutputTypeCountEventsArgs;
};
export type EventCategoryCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventCategoryCountOutputTypeSelect<ExtArgs> | null;
};
export type EventCategoryCountOutputTypeCountEventsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EventWhereInput;
};
export type EventCategorySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
    events?: boolean | Prisma.EventCategory$eventsArgs<ExtArgs>;
    _count?: boolean | Prisma.EventCategoryCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["eventCategory"]>;
export type EventCategorySelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
}, ExtArgs["result"]["eventCategory"]>;
export type EventCategorySelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    slug?: boolean;
}, ExtArgs["result"]["eventCategory"]>;
export type EventCategorySelectScalar = {
    id?: boolean;
    name?: boolean;
    slug?: boolean;
};
export type EventCategoryOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "slug", ExtArgs["result"]["eventCategory"]>;
export type EventCategoryInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    events?: boolean | Prisma.EventCategory$eventsArgs<ExtArgs>;
    _count?: boolean | Prisma.EventCategoryCountOutputTypeDefaultArgs<ExtArgs>;
};
export type EventCategoryIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type EventCategoryIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $EventCategoryPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "EventCategory";
    objects: {
        events: Prisma.$EventPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        slug: string;
    }, ExtArgs["result"]["eventCategory"]>;
    composites: {};
};
export type EventCategoryGetPayload<S extends boolean | null | undefined | EventCategoryDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$EventCategoryPayload, S>;
export type EventCategoryCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<EventCategoryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: EventCategoryCountAggregateInputType | true;
};
export interface EventCategoryDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['EventCategory'];
        meta: {
            name: 'EventCategory';
        };
    };
    findUnique<T extends EventCategoryFindUniqueArgs>(args: Prisma.SelectSubset<T, EventCategoryFindUniqueArgs<ExtArgs>>): Prisma.Prisma__EventCategoryClient<runtime.Types.Result.GetResult<Prisma.$EventCategoryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends EventCategoryFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, EventCategoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__EventCategoryClient<runtime.Types.Result.GetResult<Prisma.$EventCategoryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends EventCategoryFindFirstArgs>(args?: Prisma.SelectSubset<T, EventCategoryFindFirstArgs<ExtArgs>>): Prisma.Prisma__EventCategoryClient<runtime.Types.Result.GetResult<Prisma.$EventCategoryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends EventCategoryFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, EventCategoryFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__EventCategoryClient<runtime.Types.Result.GetResult<Prisma.$EventCategoryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends EventCategoryFindManyArgs>(args?: Prisma.SelectSubset<T, EventCategoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EventCategoryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends EventCategoryCreateArgs>(args: Prisma.SelectSubset<T, EventCategoryCreateArgs<ExtArgs>>): Prisma.Prisma__EventCategoryClient<runtime.Types.Result.GetResult<Prisma.$EventCategoryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends EventCategoryCreateManyArgs>(args?: Prisma.SelectSubset<T, EventCategoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends EventCategoryCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, EventCategoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EventCategoryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends EventCategoryDeleteArgs>(args: Prisma.SelectSubset<T, EventCategoryDeleteArgs<ExtArgs>>): Prisma.Prisma__EventCategoryClient<runtime.Types.Result.GetResult<Prisma.$EventCategoryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends EventCategoryUpdateArgs>(args: Prisma.SelectSubset<T, EventCategoryUpdateArgs<ExtArgs>>): Prisma.Prisma__EventCategoryClient<runtime.Types.Result.GetResult<Prisma.$EventCategoryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends EventCategoryDeleteManyArgs>(args?: Prisma.SelectSubset<T, EventCategoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends EventCategoryUpdateManyArgs>(args: Prisma.SelectSubset<T, EventCategoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends EventCategoryUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, EventCategoryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EventCategoryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends EventCategoryUpsertArgs>(args: Prisma.SelectSubset<T, EventCategoryUpsertArgs<ExtArgs>>): Prisma.Prisma__EventCategoryClient<runtime.Types.Result.GetResult<Prisma.$EventCategoryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends EventCategoryCountArgs>(args?: Prisma.Subset<T, EventCategoryCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], EventCategoryCountAggregateOutputType> : number>;
    aggregate<T extends EventCategoryAggregateArgs>(args: Prisma.Subset<T, EventCategoryAggregateArgs>): Prisma.PrismaPromise<GetEventCategoryAggregateType<T>>;
    groupBy<T extends EventCategoryGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: EventCategoryGroupByArgs['orderBy'];
    } : {
        orderBy?: EventCategoryGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, EventCategoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEventCategoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: EventCategoryFieldRefs;
}
export interface Prisma__EventCategoryClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    events<T extends Prisma.EventCategory$eventsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.EventCategory$eventsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EventPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface EventCategoryFieldRefs {
    readonly id: Prisma.FieldRef<"EventCategory", 'String'>;
    readonly name: Prisma.FieldRef<"EventCategory", 'String'>;
    readonly slug: Prisma.FieldRef<"EventCategory", 'String'>;
}
export type EventCategoryFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventCategorySelect<ExtArgs> | null;
    omit?: Prisma.EventCategoryOmit<ExtArgs> | null;
    include?: Prisma.EventCategoryInclude<ExtArgs> | null;
    where: Prisma.EventCategoryWhereUniqueInput;
};
export type EventCategoryFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventCategorySelect<ExtArgs> | null;
    omit?: Prisma.EventCategoryOmit<ExtArgs> | null;
    include?: Prisma.EventCategoryInclude<ExtArgs> | null;
    where: Prisma.EventCategoryWhereUniqueInput;
};
export type EventCategoryFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventCategorySelect<ExtArgs> | null;
    omit?: Prisma.EventCategoryOmit<ExtArgs> | null;
    include?: Prisma.EventCategoryInclude<ExtArgs> | null;
    where?: Prisma.EventCategoryWhereInput;
    orderBy?: Prisma.EventCategoryOrderByWithRelationInput | Prisma.EventCategoryOrderByWithRelationInput[];
    cursor?: Prisma.EventCategoryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EventCategoryScalarFieldEnum | Prisma.EventCategoryScalarFieldEnum[];
};
export type EventCategoryFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventCategorySelect<ExtArgs> | null;
    omit?: Prisma.EventCategoryOmit<ExtArgs> | null;
    include?: Prisma.EventCategoryInclude<ExtArgs> | null;
    where?: Prisma.EventCategoryWhereInput;
    orderBy?: Prisma.EventCategoryOrderByWithRelationInput | Prisma.EventCategoryOrderByWithRelationInput[];
    cursor?: Prisma.EventCategoryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EventCategoryScalarFieldEnum | Prisma.EventCategoryScalarFieldEnum[];
};
export type EventCategoryFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventCategorySelect<ExtArgs> | null;
    omit?: Prisma.EventCategoryOmit<ExtArgs> | null;
    include?: Prisma.EventCategoryInclude<ExtArgs> | null;
    where?: Prisma.EventCategoryWhereInput;
    orderBy?: Prisma.EventCategoryOrderByWithRelationInput | Prisma.EventCategoryOrderByWithRelationInput[];
    cursor?: Prisma.EventCategoryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EventCategoryScalarFieldEnum | Prisma.EventCategoryScalarFieldEnum[];
};
export type EventCategoryCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventCategorySelect<ExtArgs> | null;
    omit?: Prisma.EventCategoryOmit<ExtArgs> | null;
    include?: Prisma.EventCategoryInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EventCategoryCreateInput, Prisma.EventCategoryUncheckedCreateInput>;
};
export type EventCategoryCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.EventCategoryCreateManyInput | Prisma.EventCategoryCreateManyInput[];
    skipDuplicates?: boolean;
};
export type EventCategoryCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventCategorySelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.EventCategoryOmit<ExtArgs> | null;
    data: Prisma.EventCategoryCreateManyInput | Prisma.EventCategoryCreateManyInput[];
    skipDuplicates?: boolean;
};
export type EventCategoryUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventCategorySelect<ExtArgs> | null;
    omit?: Prisma.EventCategoryOmit<ExtArgs> | null;
    include?: Prisma.EventCategoryInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EventCategoryUpdateInput, Prisma.EventCategoryUncheckedUpdateInput>;
    where: Prisma.EventCategoryWhereUniqueInput;
};
export type EventCategoryUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.EventCategoryUpdateManyMutationInput, Prisma.EventCategoryUncheckedUpdateManyInput>;
    where?: Prisma.EventCategoryWhereInput;
    limit?: number;
};
export type EventCategoryUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventCategorySelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.EventCategoryOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EventCategoryUpdateManyMutationInput, Prisma.EventCategoryUncheckedUpdateManyInput>;
    where?: Prisma.EventCategoryWhereInput;
    limit?: number;
};
export type EventCategoryUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventCategorySelect<ExtArgs> | null;
    omit?: Prisma.EventCategoryOmit<ExtArgs> | null;
    include?: Prisma.EventCategoryInclude<ExtArgs> | null;
    where: Prisma.EventCategoryWhereUniqueInput;
    create: Prisma.XOR<Prisma.EventCategoryCreateInput, Prisma.EventCategoryUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.EventCategoryUpdateInput, Prisma.EventCategoryUncheckedUpdateInput>;
};
export type EventCategoryDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventCategorySelect<ExtArgs> | null;
    omit?: Prisma.EventCategoryOmit<ExtArgs> | null;
    include?: Prisma.EventCategoryInclude<ExtArgs> | null;
    where: Prisma.EventCategoryWhereUniqueInput;
};
export type EventCategoryDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EventCategoryWhereInput;
    limit?: number;
};
export type EventCategory$eventsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventSelect<ExtArgs> | null;
    omit?: Prisma.EventOmit<ExtArgs> | null;
    include?: Prisma.EventInclude<ExtArgs> | null;
    where?: Prisma.EventWhereInput;
    orderBy?: Prisma.EventOrderByWithRelationInput | Prisma.EventOrderByWithRelationInput[];
    cursor?: Prisma.EventWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EventScalarFieldEnum | Prisma.EventScalarFieldEnum[];
};
export type EventCategoryDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EventCategorySelect<ExtArgs> | null;
    omit?: Prisma.EventCategoryOmit<ExtArgs> | null;
    include?: Prisma.EventCategoryInclude<ExtArgs> | null;
};
