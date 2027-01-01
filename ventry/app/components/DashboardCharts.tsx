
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
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from './ui/card';

export interface AdminOrderSummary {
  id: string;
  orderCode: string;
  totalAmount: number;
  createdAt: string;
  event?: {
    title: string;
    categoryId?: string;
  };
}

interface DashboardChartsProps {
  events: EventItem[];
  orders: AdminOrderSummary[];
}

const CHART_COLORS = [
  '#f97316',
  '#38bdf8',
  '#10b981',
  '#a78bfa',
  '#f43f5e',
];

const formatCompactIdr = (val: number) =>
  val >= 1_000_000
    ? `Rp ${(val / 1_000_000).toFixed(1)}jt`
    : `Rp ${Math.round(val / 1_000)}rb`;

export const DashboardCharts: React.FC<DashboardChartsProps> = ({
  events,
  orders,
}) => {
  // Menghitung pendapatan berdasarkan acara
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

  // Menghitung tiket terjual berdasarkan kategori
  const occupancyByCategory = useMemo(() => {
    const map = new Map<string, number>();

    events.forEach((ev) => {
      const soldTotal = ev.tiers.reduce(
        (s, t) => s + t.sold,
        0
      );

      map.set(
        ev.category.name,
        (map.get(ev.category.name) || 0) + soldTotal
      );
    });

    return Array.from(map.entries()).map(([name, sold]) => ({
      name,
      sold,
    }));
  }, [events]);

  // Menghitung penjualan berdasarkan tanggal
  const dailySales = useMemo(() => {
    const map = new Map<string, number>();

    orders.forEach((o) => {
      const dateKey = new Date(o.createdAt).toLocaleDateString(
        'id-ID',
        {
          day: '2-digit',
          month: 'short',
        }
      );

      map.set(
        dateKey,
        (map.get(dateKey) || 0) + o.totalAmount
      );
    });

    return Array.from(map.entries()).map(([date, amount]) => ({
      date,
      amount,
    }));
  }, [orders]);

  return (
    <div
      className="grid grid-cols-1 gap-5 lg:grid-cols-2"
      id="charts-grid"
    >
      {/* Grafik Pendapatan per Acara */}
      <Card>
        <CardHeader>
          <CardTitle>Pendapatan per Acara</CardTitle>
          <CardDescription>
            Total nilai pesanan berdasarkan judul acara.
          </CardDescription>
        </CardHeader>

        <CardContent className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={revenueByEvent}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#1e293b"
              />

              <XAxis
                dataKey="name"
                tick={{ fill: '#94a3b8', fontSize: 11 }}
              />

              <YAxis
                tickFormatter={formatCompactIdr}
                tick={{ fill: '#94a3b8', fontSize: 11 }}
              />

              <Tooltip
                formatter={(val: number) => [
                  `Rp ${val.toLocaleString('id-ID')}`,
                  'Pendapatan',
                ]}
                contentStyle={{
                  background: '#020617',
                  border: '1px solid #334155',
                  borderRadius: 12,
                }}
              />

              <Bar
                dataKey="revenue"
                fill="#f97316"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Grafik Tiket Terjual per Kategori */}
      <Card>
        <CardHeader>
          <CardTitle>Tiket Terjual per Kategori</CardTitle>
          <CardDescription>
            Perbandingan jumlah tiket terjual berdasarkan kategori acara.
          </CardDescription>
        </CardHeader>

        <CardContent className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={occupancyByCategory}
                dataKey="sold"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={85}
                paddingAngle={4}
              >
                {occupancyByCategory.map((entry, index) => (
                  <Cell
                    key={`cell-${entry.name}`}
                    fill={CHART_COLORS[index % CHART_COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip
                formatter={(val: number) => [
                  `${val.toLocaleString('id-ID')} tiket`,
                  'Terjual',
                ]}
                contentStyle={{
                  background: '#020617',
                  border: '1px solid #334155',
                  borderRadius: 12,
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Grafik Penjualan Harian */}
      <Card>
        <CardHeader>
          <CardTitle>Penjualan Harian</CardTitle>
          <CardDescription>
            Perkembangan pendapatan berdasarkan tanggal pesanan.
          </CardDescription>
        </CardHeader>

        <CardContent className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={dailySales}>
              <defs>
                <linearGradient
                  id="salesGradient"
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="5%"
                    stopColor="#f97316"
                    stopOpacity={0.4}
                  />
                  <stop
                    offset="95%"
                    stopColor="#f97316"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#1e293b"
              />

              <XAxis
                dataKey="date"
                tick={{ fill: '#94a3b8', fontSize: 11 }}
              />

              <YAxis
                tickFormatter={formatCompactIdr}
                tick={{ fill: '#94a3b8', fontSize: 11 }}
              />

              <Tooltip
                formatter={(val: number) => [
                  `Rp ${val.toLocaleString('id-ID')}`,
                  'Pendapatan',
                ]}
                contentStyle={{
                  background: '#020617',
                  border: '1px solid #334155',
                  borderRadius: 12,
                }}
              />

              <Area
                type="monotone"
                dataKey="amount"
                stroke="#f97316"
                strokeWidth={2}
                fill="url(#salesGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};
