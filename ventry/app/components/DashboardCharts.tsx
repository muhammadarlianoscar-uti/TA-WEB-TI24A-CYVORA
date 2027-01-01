import React, { useMemo } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from 'recharts';
import { EventItem } from '../types/ventry';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

export interface AdminOrderSummary {
  id: string;
  orderCode: string;
  totalAmount: number;
  createdAt: string;
  event?: { title: string; categoryId?: string };
}

interface DashboardChartsProps {
  events: EventItem[];
  orders: AdminOrderSummary[];
}

const CHART_COLORS = ['#f97316', '#38bdf8', '#10b981', '#a78bfa', '#f43f5e'];

const formatCompactIdr = (val: number) =>
  val >= 1_000_000
    ? `Rp ${(val / 1_000_000).toFixed(1)}jt`
    : `Rp ${Math.round(val / 1_000)}rb`;

export const DashboardCharts: React.FC<DashboardChartsProps> = ({
  events,
  orders,
}) => {
  const revenueByEvent = useMemo(() => {
    const map = new Map<string, number>();
    orders.forEach((o) => {
      const name = o.event?.title || 'Lainnya';
      map.set(name, (map.get(name) || 0) + o.totalAmount);
    });
    return Array.from(map.entries()).map(([name, revenue]) => ({
      name: name.length > 18 ? `${name.slice(0, 18)}…` : name,
      revenue,
    }));
  }, [orders]);

  const occupancyByCategory = useMemo(() => {
    const map = new Map<string, number>();
    events.forEach((ev) => {
      const soldTotal = ev.tiers.reduce((s, t) => s + t.sold, 0);
      map.set(ev.category.name, (map.get(ev.category.name) || 0) + soldTotal);
    });
    return Array.from(map.entries()).map(([name, sold]) => ({ name, sold }));
  }, [events]);

  const dailySales = useMemo(() => {
    const map = new Map<string, number>();
    orders.forEach((o) => {
      const dateKey = new Date(o.createdAt).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'short',
      });
      map.set(dateKey, (map.get(dateKey) || 0) + o.totalAmount);
    });
    return Array.from(map.entries()).map(([date, amount]) => ({ date, amount }));
  }, [orders]);

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2" id="charts-grid" />
  );
};
