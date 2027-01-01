import React, { useCallback, useEffect, useState } from 'react';
import {
  LayoutDashboard,
  CalendarDays,
  ShoppingCart,
  Settings,
  RefreshCw,
  DollarSign,
  Ticket,
  TrendingUp,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import { toast } from 'sonner';
import { EventItem, UserProfile } from '../types/ventry';
import { DashboardCharts } from './DashboardCharts';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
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
  const [eventSearch, setEventSearch] = useState('');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<EventItem | null>(null);

  const filteredEvents = events.filter((ev) =>
    `${ev.title} ${ev.city} ${ev.venue}`.toLowerCase().includes(eventSearch.toLowerCase()),
  );

  const loadDashboardData = useCallback(async () => {
    if (!token) return;
    try {
      setLoading(true);
      const headers = { Authorization: `Bearer ${token}` };
      const [sumRes, ordRes, evRes, catRes] = await Promise.all([
        fetch('/api/admin/summary', { headers }),
        fetch('/api/admin/orders', { headers }),
        fetch('/api/events'),
        fetch('/api/events/categories'),
      ]);
      if (!sumRes.ok || !ordRes.ok) {
        throw new Error('Akses ditolak. Pastikan login sebagai ADMIN.');
      }
      setSummary(await sumRes.json());
      setOrders(await ordRes.json());
      setEvents(await evRes.json());
      setCategories(await catRes.json());
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Gagal memuat data admin.');
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  return (
    <section className="space-y-6 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Admin Dashboard</h1>
          <p className="text-sm text-slate-400">
            Kelola acara, kategori tiket, transaksi pesanan, dan pantau analitik penjualan.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={loadDashboardData} disabled={loading}>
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

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: 'Total Pendapatan', value: `Rp ${summary.totalRevenue.toLocaleString('id-ID')}`, icon: DollarSign },
              { label: 'Total Pesanan', value: summary.totalOrders, icon: ShoppingCart },
              { label: 'Tiket Diterbitkan', value: summary.totalTickets, icon: Ticket },
              { label: 'Acara Aktif', value: summary.totalEvents, icon: TrendingUp },
            ].map(({ label, value, icon: Icon }) => (
              <Card key={label}>
                <CardHeader className="flex-row items-center justify-between space-y-0 pb-2">
                  <CardDescription>{label}</CardDescription>
                  <Icon className="h-4 w-4 text-orange-400" />
                </CardHeader>
                <CardContent>
                  <p className="text-xl font-extrabold text-white">{value}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <DashboardCharts events={events} orders={orders} />
        </TabsContent>

        <TabsContent value="events">
          <Card>
            <CardHeader className="flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>Daftar Acara ({filteredEvents.length})</CardTitle>
                <CardDescription>Kelola jadwal konser dan pantau ketersediaan kuota tier.</CardDescription>
              </div>
              <div className="flex flex-wrap gap-2">
                <div className="relative w-full sm:w-56">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                  <Input
                    value={eventSearch}
                    onChange={(e) => setEventSearch(e.target.value)}
                    placeholder="Cari acara..."
                    className="pl-9"
                  />
                </div>
                <Button size="sm" onClick={() => setIsCreateOpen(true)}>
                  <Plus className="h-4 w-4" /> Tambah Acara
                </Button>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Judul & Lokasi</TableHead>
                    <TableHead>Kategori</TableHead>
                    <TableHead>Tanggal</TableHead>
                    <TableHead>Terjual / Kuota</TableHead>
                    <TableHead className="text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredEvents.map((ev) => {
                    const sold = ev.tiers.reduce((s, t) => s + t.sold, 0);
                    const quota = ev.tiers.reduce((s, t) => s + t.quota, 0);
                    return (
                      <TableRow key={ev.id}>
                        <TableCell>
                          <p className="font-semibold text-white">{ev.title}</p>
                          <p className="text-[11px] text-slate-400">{ev.venue}, {ev.city}</p>
                        </TableCell>
                        <TableCell><Badge>{ev.category.name}</Badge></TableCell>
                        <TableCell>{new Date(ev.eventDate).toLocaleDateString('id-ID')}</TableCell>
                        <TableCell className="font-mono">{sold} / {quota}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon" onClick={() => setDeleteTarget(ev)}>
                            <Trash2 className="h-4 w-4 text-red-400" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                  {!loading && filteredEvents.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={5} className="py-8 text-center text-slate-500">
                        Tidak ada acara ditemukan untuk kata kunci tersebut.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="orders" />
        <TabsContent value="settings" />
      </Tabs>
    </section>
  );
};