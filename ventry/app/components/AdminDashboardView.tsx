import React, { useState } from 'react';
import {
  LayoutDashboard,
  CalendarDays,
  ShoppingCart,
  Settings,
  RefreshCw,
} from 'lucide-react';
import { EventItem, UserProfile } from '../types/ventry';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface AdminDashboardViewProps {
  token: string | null;
  user: UserProfile | null;
  onEventsMutated?: () => void;
}

interface SummaryData {
  totalEvents: number;
  totalOrders: number;
  totalTickets: number;
  totalRevenue: number;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({
  token,
  user,
  onEventsMutated,
}) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<SummaryData>({
    totalEvents: 0,
    totalOrders: 0,
    totalTickets: 0,
    totalRevenue: 0,
  });
  const [events, setEvents] = useState<EventItem[]>([]);
  const [categories, setCategories] = useState<{ id: string; name: string; slug: string }[]>([]);
  const [orders, setOrders] = useState<any[]>([]);

  return (
    <section className="space-y-6 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Admin Dashboard</h1>
          <p className="text-sm text-slate-400">
            Kelola acara, kategori tiket, transaksi pesanan, dan pantau analitik penjualan.
          </p>
        </div>
        <Button variant="outline" size="sm" disabled={loading}>
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
          Muat Ulang Data
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">
            <LayoutDashboard className="h-3.5 w-3.5" /> Ringkasan
          </TabsTrigger>
          <TabsTrigger value="events">
            <CalendarDays className="h-3.5 w-3.5" /> Kelola Acara
          </TabsTrigger>
          <TabsTrigger value="orders">
            <ShoppingCart className="h-3.5 w-3.5" /> Pesanan
          </TabsTrigger>
          <TabsTrigger value="settings">
            <Settings className="h-3.5 w-3.5" /> Pengguna & Situs
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" />
        <TabsContent value="events" />
        <TabsContent value="orders" />
        <TabsContent value="settings" />
      </Tabs>
    </section>
  );
};