import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type SiteSettingModel = runtime.Types.Result.DefaultSelection<Prisma.$SiteSettingPayload>;
export type AggregateSiteSetting = {
    _count: SiteSettingCountAggregateOutputType | null;
    _min: SiteSettingMinAggregateOutputType | null;
    _max: SiteSettingMaxAggregateOutputType | null;
};
export type SiteSettingMinAggregateOutputType = {
    id: string | null;
    siteName: string | null;
    heroTitle: string | null;
    heroTagline: string | null;
};
export type SiteSettingMaxAggregateOutputType = {
    id: string | null;
    siteName: string | null;
    heroTitle: string | null;
    heroTagline: string | null;
};
export type SiteSettingCountAggregateOutputType = {
    id: number;
    siteName: number;
    heroTitle: number;
    heroTagline: number;
    _all: number;
};
export type SiteSettingMinAggregateInputType = {
    id?: true;
    siteName?: true;
    heroTitle?: true;
    heroTagline?: true;
};
export type SiteSettingMaxAggregateInputType = {
    id?: true;
    siteName?: true;
    heroTitle?: true;
    heroTagline?: true;
};
export type SiteSettingCountAggregateInputType = {
    id?: true;
    siteName?: true;
    heroTitle?: true;
    heroTagline?: true;
    _all?: true;
};
export type SiteSettingAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SiteSettingWhereInput;
    orderBy?: Prisma.SiteSettingOrderByWithRelationInput | Prisma.SiteSettingOrderByWithRelationInput[];
    cursor?: Prisma.SiteSettingWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | SiteSettingCountAggregateInputType;
    _min?: SiteSettingMinAggregateInputType;
    _max?: SiteSettingMaxAggregateInputType;
};
export type GetSiteSettingAggregateType<T extends SiteSettingAggregateArgs> = {
    [P in keyof T & keyof AggregateSiteSetting]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSiteSetting[P]> : Prisma.GetScalarType<T[P], AggregateSiteSetting[P]>;
};
export type SiteSettingGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SiteSettingWhereInput;
    orderBy?: Prisma.SiteSettingOrderByWithAggregationInput | Prisma.SiteSettingOrderByWithAggregationInput[];
    by: Prisma.SiteSettingScalarFieldEnum[] | Prisma.SiteSettingScalarFieldEnum;
    having?: Prisma.SiteSettingScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: SiteSettingCountAggregateInputType | true;
    _min?: SiteSettingMinAggregateInputType;
    _max?: SiteSettingMaxAggregateInputType;
};
export type SiteSettingGroupByOutputType = {
    id: string;
    siteName: string;
    heroTitle: string;
    heroTagline: string;
    _count: SiteSettingCountAggregateOutputType | null;
    _min: SiteSettingMinAggregateOutputType | null;
    _max: SiteSettingMaxAggregateOutputType | null;
};
export type GetSiteSettingGroupByPayload<T extends SiteSettingGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<SiteSettingGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof SiteSettingGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], SiteSettingGroupByOutputType[P]> : Prisma.GetScalarType<T[P], SiteSettingGroupByOutputType[P]>;
}>>;
export type SiteSettingWhereInput = {
    AND?: Prisma.SiteSettingWhereInput | Prisma.SiteSettingWhereInput[];
    OR?: Prisma.SiteSettingWhereInput[];
    NOT?: Prisma.SiteSettingWhereInput | Prisma.SiteSettingWhereInput[];
    id?: Prisma.StringFilter<"SiteSetting"> | string;
    siteName?: Prisma.StringFilter<"SiteSetting"> | string;
    heroTitle?: Prisma.StringFilter<"SiteSetting"> | string;
    heroTagline?: Prisma.StringFilter<"SiteSetting"> | string;
};
export type SiteSettingOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    siteName?: Prisma.SortOrder;
    heroTitle?: Prisma.SortOrder;
    heroTagline?: Prisma.SortOrder;
};
export type SiteSettingWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.SiteSettingWhereInput | Prisma.SiteSettingWhereInput[];
    OR?: Prisma.SiteSettingWhereInput[];
    NOT?: Prisma.SiteSettingWhereInput | Prisma.SiteSettingWhereInput[];
    siteName?: Prisma.StringFilter<"SiteSetting"> | string;
    heroTitle?: Prisma.StringFilter<"SiteSetting"> | string;
    heroTagline?: Prisma.StringFilter<"SiteSetting"> | string;
}, "id">;
export type SiteSettingOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    siteName?: Prisma.SortOrder;
    heroTitle?: Prisma.SortOrder;
    heroTagline?: Prisma.SortOrder;
    _count?: Prisma.SiteSettingCountOrderByAggregateInput;
    _max?: Prisma.SiteSettingMaxOrderByAggregateInput;
    _min?: Prisma.SiteSettingMinOrderByAggregateInput;
};
export type SiteSettingScalarWhereWithAggregatesInput = {
    AND?: Prisma.SiteSettingScalarWhereWithAggregatesInput | Prisma.SiteSettingScalarWhereWithAggregatesInput[];
    OR?: Prisma.SiteSettingScalarWhereWithAggregatesInput[];
    NOT?: Prisma.SiteSettingScalarWhereWithAggregatesInput | Prisma.SiteSettingScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"SiteSetting"> | string;
    siteName?: Prisma.StringWithAggregatesFilter<"SiteSetting"> | string;
    heroTitle?: Prisma.StringWithAggregatesFilter<"SiteSetting"> | string;
    heroTagline?: Prisma.StringWithAggregatesFilter<"SiteSetting"> | string;
};
export type SiteSettingCreateInput = {
    id?: string;
    siteName?: string;
    heroTitle?: string;
    heroTagline?: string;
};
export type SiteSettingUncheckedCreateInput = {
    id?: string;
    siteName?: string;
    heroTitle?: string;
    heroTagline?: string;
};
export type SiteSettingUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    siteName?: Prisma.StringFieldUpdateOperationsInput | string;
    heroTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    heroTagline?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type SiteSettingUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    siteName?: Prisma.StringFieldUpdateOperationsInput | string;
    heroTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    heroTagline?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type SiteSettingCreateManyInput = {
    id?: string;
    siteName?: string;
    heroTitle?: string;
    heroTagline?: string;
};
export type SiteSettingUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    siteName?: Prisma.StringFieldUpdateOperationsInput | string;
    heroTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    heroTagline?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type SiteSettingUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    siteName?: Prisma.StringFieldUpdateOperationsInput | string;
    heroTitle?: Prisma.StringFieldUpdateOperationsInput | string;
    heroTagline?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type SiteSettingCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    siteName?: Prisma.SortOrder;
    heroTitle?: Prisma.SortOrder;
    heroTagline?: Prisma.SortOrder;
};
export type SiteSettingMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    siteName?: Prisma.SortOrder;
    heroTitle?: Prisma.SortOrder;
    heroTagline?: Prisma.SortOrder;
};
export type SiteSettingMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    siteName?: Prisma.SortOrder;
    heroTitle?: Prisma.SortOrder;
    heroTagline?: Prisma.SortOrder;
};
export type SiteSettingSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    siteName?: boolean;
    heroTitle?: boolean;
    heroTagline?: boolean;
}, ExtArgs["result"]["siteSetting"]>;
export type SiteSettingSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    siteName?: boolean;
    heroTitle?: boolean;
    heroTagline?: boolean;
}, ExtArgs["result"]["siteSetting"]>;
export type SiteSettingSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    siteName?: boolean;
    heroTitle?: boolean;
    heroTagline?: boolean;
}, ExtArgs["result"]["siteSetting"]>;
export type SiteSettingSelectScalar = {
    id?: boolean;
    siteName?: boolean;
    heroTitle?: boolean;
    heroTagline?: boolean;
};
export type SiteSettingOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "siteName" | "heroTitle" | "heroTagline", ExtArgs["result"]["siteSetting"]>;
export type $SiteSettingPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "SiteSetting";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        siteName: string;
        heroTitle: string;
        heroTagline: string;
    }, ExtArgs["result"]["siteSetting"]>;
    composites: {};
};
export type SiteSettingGetPayload<S extends boolean | null | undefined | SiteSettingDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$SiteSettingPayload, S>;
export type SiteSettingCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<SiteSettingFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: SiteSettingCountAggregateInputType | true;
};
export interface SiteSettingDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['SiteSetting'];
        meta: {
            name: 'SiteSetting';
        };
    };
    findUnique<T extends SiteSettingFindUniqueArgs>(args: Prisma.SelectSubset<T, SiteSettingFindUniqueArgs<ExtArgs>>): Prisma.Prisma__SiteSettingClient<runtime.Types.Result.GetResult<Prisma.$SiteSettingPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends SiteSettingFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, SiteSettingFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__SiteSettingClient<runtime.Types.Result.GetResult<Prisma.$SiteSettingPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends SiteSettingFindFirstArgs>(args?: Prisma.SelectSubset<T, SiteSettingFindFirstArgs<ExtArgs>>): Prisma.Prisma__SiteSettingClient<runtime.Types.Result.GetResult<Prisma.$SiteSettingPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends SiteSettingFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, SiteSettingFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__SiteSettingClient<runtime.Types.Result.GetResult<Prisma.$SiteSettingPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends SiteSettingFindManyArgs>(args?: Prisma.SelectSubset<T, SiteSettingFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SiteSettingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends SiteSettingCreateArgs>(args: Prisma.SelectSubset<T, SiteSettingCreateArgs<ExtArgs>>): Prisma.Prisma__SiteSettingClient<runtime.Types.Result.GetResult<Prisma.$SiteSettingPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends SiteSettingCreateManyArgs>(args?: Prisma.SelectSubset<T, SiteSettingCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends SiteSettingCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, SiteSettingCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SiteSettingPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends SiteSettingDeleteArgs>(args: Prisma.SelectSubset<T, SiteSettingDeleteArgs<ExtArgs>>): Prisma.Prisma__SiteSettingClient<runtime.Types.Result.GetResult<Prisma.$SiteSettingPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends SiteSettingUpdateArgs>(args: Prisma.SelectSubset<T, SiteSettingUpdateArgs<ExtArgs>>): Prisma.Prisma__SiteSettingClient<runtime.Types.Result.GetResult<Prisma.$SiteSettingPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends SiteSettingDeleteManyArgs>(args?: Prisma.SelectSubset<T, SiteSettingDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends SiteSettingUpdateManyArgs>(args: Prisma.SelectSubset<T, SiteSettingUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends SiteSettingUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, SiteSettingUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$SiteSettingPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends SiteSettingUpsertArgs>(args: Prisma.SelectSubset<T, SiteSettingUpsertArgs<ExtArgs>>): Prisma.Prisma__SiteSettingClient<runtime.Types.Result.GetResult<Prisma.$SiteSettingPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends SiteSettingCountArgs>(args?: Prisma.Subset<T, SiteSettingCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], SiteSettingCountAggregateOutputType> : number>;
    aggregate<T extends SiteSettingAggregateArgs>(args: Prisma.Subset<T, SiteSettingAggregateArgs>): Prisma.PrismaPromise<GetSiteSettingAggregateType<T>>;
    groupBy<T extends SiteSettingGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: SiteSettingGroupByArgs['orderBy'];
    } : {
        orderBy?: SiteSettingGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, SiteSettingGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSiteSettingGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: SiteSettingFieldRefs;
}
export interface Prisma__SiteSettingClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface SiteSettingFieldRefs {
    readonly id: Prisma.FieldRef<"SiteSetting", 'String'>;
    readonly siteName: Prisma.FieldRef<"SiteSetting", 'String'>;
    readonly heroTitle: Prisma.FieldRef<"SiteSetting", 'String'>;
    readonly heroTagline: Prisma.FieldRef<"SiteSetting", 'String'>;
}
export type SiteSettingFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SiteSettingSelect<ExtArgs> | null;
    omit?: Prisma.SiteSettingOmit<ExtArgs> | null;
    where: Prisma.SiteSettingWhereUniqueInput;
};
export type SiteSettingFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SiteSettingSelect<ExtArgs> | null;
    omit?: Prisma.SiteSettingOmit<ExtArgs> | null;
    where: Prisma.SiteSettingWhereUniqueInput;
};
export type SiteSettingFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SiteSettingSelect<ExtArgs> | null;
    omit?: Prisma.SiteSettingOmit<ExtArgs> | null;
    where?: Prisma.SiteSettingWhereInput;
    orderBy?: Prisma.SiteSettingOrderByWithRelationInput | Prisma.SiteSettingOrderByWithRelationInput[];
    cursor?: Prisma.SiteSettingWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SiteSettingScalarFieldEnum | Prisma.SiteSettingScalarFieldEnum[];
};
export type SiteSettingFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SiteSettingSelect<ExtArgs> | null;
    omit?: Prisma.SiteSettingOmit<ExtArgs> | null;
    where?: Prisma.SiteSettingWhereInput;
    orderBy?: Prisma.SiteSettingOrderByWithRelationInput | Prisma.SiteSettingOrderByWithRelationInput[];
    cursor?: Prisma.SiteSettingWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SiteSettingScalarFieldEnum | Prisma.SiteSettingScalarFieldEnum[];
};
export type SiteSettingFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SiteSettingSelect<ExtArgs> | null;
    omit?: Prisma.SiteSettingOmit<ExtArgs> | null;
    where?: Prisma.SiteSettingWhereInput;
    orderBy?: Prisma.SiteSettingOrderByWithRelationInput | Prisma.SiteSettingOrderByWithRelationInput[];
    cursor?: Prisma.SiteSettingWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.SiteSettingScalarFieldEnum | Prisma.SiteSettingScalarFieldEnum[];
};
export type SiteSettingCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SiteSettingSelect<ExtArgs> | null;
    omit?: Prisma.SiteSettingOmit<ExtArgs> | null;
    data?: Prisma.XOR<Prisma.SiteSettingCreateInput, Prisma.SiteSettingUncheckedCreateInput>;
};
export type SiteSettingCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.SiteSettingCreateManyInput | Prisma.SiteSettingCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SiteSettingCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SiteSettingSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SiteSettingOmit<ExtArgs> | null;
    data: Prisma.SiteSettingCreateManyInput | Prisma.SiteSettingCreateManyInput[];
    skipDuplicates?: boolean;
};
export type SiteSettingUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SiteSettingSelect<ExtArgs> | null;
    omit?: Prisma.SiteSettingOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SiteSettingUpdateInput, Prisma.SiteSettingUncheckedUpdateInput>;
    where: Prisma.SiteSettingWhereUniqueInput;
};
export type SiteSettingUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.SiteSettingUpdateManyMutationInput, Prisma.SiteSettingUncheckedUpdateManyInput>;
    where?: Prisma.SiteSettingWhereInput;
    limit?: number;
};
export type SiteSettingUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SiteSettingSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.SiteSettingOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.SiteSettingUpdateManyMutationInput, Prisma.SiteSettingUncheckedUpdateManyInput>;
    where?: Prisma.SiteSettingWhereInput;
    limit?: number;
};
export type SiteSettingUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SiteSettingSelect<ExtArgs> | null;
    omit?: Prisma.SiteSettingOmit<ExtArgs> | null;
    where: Prisma.SiteSettingWhereUniqueInput;
    create: Prisma.XOR<Prisma.SiteSettingCreateInput, Prisma.SiteSettingUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.SiteSettingUpdateInput, Prisma.SiteSettingUncheckedUpdateInput>;
};
export type SiteSettingDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SiteSettingSelect<ExtArgs> | null;
    omit?: Prisma.SiteSettingOmit<ExtArgs> | null;
    where: Prisma.SiteSettingWhereUniqueInput;
};
export type SiteSettingDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.SiteSettingWhereInput;
    limit?: number;
};
export type SiteSettingDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.SiteSettingSelect<ExtArgs> | null;
    omit?: Prisma.SiteSettingOmit<ExtArgs> | null;
};
