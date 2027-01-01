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
  Eye,
} from 'lucide-react';
import { toast } from 'sonner';
import { EventItem, UserProfile } from '../types/ventry';
import { DashboardCharts } from './DashboardCharts';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Dialog } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Textarea } from './ui/textarea';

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
  const [submittingEvent, setSubmittingEvent] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<EventItem | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState('ALL');
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);
  const [siteForm, setSiteForm] = useState({
    siteName: 'Ventry',
    heroTitle: 'Experience Live Music Like Never Before',
    heroTagline: 'Platform pemesanan e-ticket konser dan festival terpercaya.',
  });
  const [eventForm, setEventForm] = useState({
    title: '',
    description: '',
    venue: '',
    city: '',
    eventDate: '',
    categoryId: '',
    tiers: [{ name: 'Regular', price: 150000, quota: 100 }],
  });

  const filteredEvents = events.filter((ev) =>
    `${ev.title} ${ev.city} ${ev.venue}`.toLowerCase().includes(eventSearch.toLowerCase()),
  );

  const filteredOrders = orders.filter((o) => {
    const matchStatus =
      orderStatusFilter === 'ALL' || o.paymentStatus === orderStatusFilter;
    const matchText = `${o.orderCode} ${o.buyerName} ${o.buyerEmail}`
      .toLowerCase()
      .includes(orderSearch.toLowerCase());
    return matchStatus && matchText;
  });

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

  const validateEventForm = (): string | null => {
    if (eventForm.title.trim().length < 3) return 'Judul acara minimal 3 karakter.';
    if (!eventForm.venue.trim() || !eventForm.city.trim()) return 'Venue dan kota wajib diisi.';
    if (!eventForm.eventDate) return 'Tanggal & waktu acara wajib ditentukan.';
    if (!eventForm.categoryId) return 'Pilih salah satu kategori acara.';
    if (eventForm.tiers.length === 0) return 'Minimal 1 kategori tiket wajib dibuat.';
    for (const t of eventForm.tiers) {
      if (!t.name.trim()) return 'Nama setiap kategori tiket wajib diisi.';
      if (t.price < 0 || t.quota <= 0) return 'Harga tidak boleh negatif dan kuota harus lebih dari 0.';
    }
    return null;
  };

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validateEventForm();
    if (err) {
      toast.error(err);
      return;
    }

    try {
      setSubmittingEvent(true);
      const res = await fetch('/api/admin/events', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(eventForm),
      });
      if (!res.ok) throw new Error('Gagal menambahkan acara baru.');

      toast.success('Acara berhasil dipublikasikan!');
      setIsCreateOpen(false);
      setEventForm({
        title: '',
        description: '',
        venue: '',
        city: '',
        eventDate: '',
        categoryId: '',
        tiers: [{ name: 'Regular', price: 150000, quota: 100 }],
      });
      await loadDashboardData();
      onEventsMutated?.();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Terjadi kesalahan.');
    } finally {
      setSubmittingEvent(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      const res = await fetch(`/api/admin/events/${deleteTarget.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Gagal menghapus acara.');
      toast.success(`Acara "${deleteTarget.title}" dihapus.`);
      setDeleteTarget(null);
      await loadDashboardData();
      onEventsMutated?.();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Gagal menghapus.');
    } finally {
      setDeleting(false);
    }
  };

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

        <TabsContent value="orders">
          <Card>
            <CardHeader className="flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle>Daftar Pesanan ({filteredOrders.length})</CardTitle>
                <CardDescription>Riwayat transaksi tiket seluruh pembeli.</CardDescription>
              </div>
              <div className="flex flex-wrap gap-2">
                <Input
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  placeholder="Cari kode order / email..."
                  className="w-full sm:w-56"
                />
                <div className="w-40">
                  <Select
                    value={orderStatusFilter}
                    onChange={(e) => setOrderStatusFilter(e.target.value)}
                  >
                    <option value="ALL">Semua Status</option>
                    <option value="PAID">PAID</option>
                    <option value="PENDING">PENDING</option>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Kode Order</TableHead>
                    <TableHead>Pembeli</TableHead>
                    <TableHead>Acara</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Detail</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredOrders.map((o) => (
                    <TableRow key={o.id}>
                      <TableCell className="font-mono font-semibold text-white">{o.orderCode}</TableCell>
                      <TableCell>
                        <p className="font-medium text-white">{o.buyerName}</p>
                        <p className="text-[11px] text-slate-400">{o.buyerEmail}</p>
                      </TableCell>
                      <TableCell>{o.event?.title || '-'}</TableCell>
                      <TableCell className="font-semibold text-orange-400">
                        Rp {Number(o.totalAmount).toLocaleString('id-ID')}
                      </TableCell>
                      <TableCell>
                        <Badge variant={o.paymentStatus === 'PAID' ? 'success' : 'warning'}>
                          {o.paymentStatus}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" onClick={() => setSelectedOrder(o)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                  {!loading && filteredOrders.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={6} className="py-8 text-center text-slate-500">
                        Belum ada pesanan yang sesuai filter.
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Pengaturan Situs (SiteSetting)</CardTitle>
                <CardDescription>Pratinjau konfigurasi teks hero utama (siap dihubungkan ke endpoint backend).</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-1">
                  <Label>Nama Situs</Label>
                  <Input
                    value={siteForm.siteName}
                    onChange={(e) => setSiteForm({ ...siteForm, siteName: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <Label>Judul Hero</Label>
                  <Input
                    value={siteForm.heroTitle}
                    onChange={(e) => setSiteForm({ ...siteForm, heroTitle: e.target.value })}
                  />
                </div>
                <div className="space-y-1">
                  <Label>Tagline Hero</Label>
                  <Textarea
                    value={siteForm.heroTagline}
                    onChange={(e) => setSiteForm({ ...siteForm, heroTagline: e.target.value })}
                  />
                </div>
                <Button onClick={() => toast.success('Draft SiteSetting disimpan di sesi lokal.')}>
                  Simpan Draft Konfigurasi
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Informasi Hak Akses Tim</CardTitle>
                <CardDescription>Peran bawaan dari seed database Ventry.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2 text-xs">
                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 p-3">
                  <div>
                    <p className="font-semibold text-white">admin@ventry.id</p>
                    <p className="text-slate-400">Akses penuh Dashboard & Gate Scanner</p>
                  </div>
                  <Badge>ADMIN</Badge>
                </div>
                <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 p-3">
                  <div>
                    <p className="font-semibold text-white">staff@ventry.id</p>
                    <p className="text-slate-400">Akses operasional Gate Scanner</p>
                  </div>
                  <Badge variant="success">STAFF</Badge>
                </div>
                <p className="pt-1 text-[11px] text-slate-500">
                  Akun aktif saat ini: {user?.email || '-'} ({user?.role || '-'})
                </p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      <Dialog
        open={isCreateOpen}
        onOpenChange={setIsCreateOpen}
        title="Tambah Acara Baru"
        description="Lengkapi informasi acara dan minimal satu kategori tiket (TicketTier)."
      >
        <form onSubmit={handleCreateEvent} className="space-y-4">
          <div className="space-y-1.5">
            <Label>Judul Acara</Label>
            <Input
              value={eventForm.title}
              onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Venue</Label>
              <Input
                value={eventForm.venue}
                onChange={(e) => setEventForm({ ...eventForm, venue: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Kota</Label>
              <Input
                value={eventForm.city}
                onChange={(e) => setEventForm({ ...eventForm, city: e.target.value })}
              />
            </div>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>Tanggal & Waktu</Label>
              <Input
                type="datetime-local"
                value={eventForm.eventDate}
                onChange={(e) => setEventForm({ ...eventForm, eventDate: e.target.value })}
              />
            </div>
            <div className="space-y-1.5">
              <Label>Kategori</Label>
              <Select
                value={eventForm.categoryId}
                onChange={(e) => setEventForm({ ...eventForm, categoryId: e.target.value })}
              >
                <option value="">Pilih kategori...</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </Select>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label>Deskripsi</Label>
            <Textarea
              value={eventForm.description}
              onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
            />
          </div>
          <div className="space-y-2 border-t border-slate-800 pt-3">
            <div className="flex items-center justify-between">
              <Label>Kategori Tiket (TicketTier)</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  setEventForm({
                    ...eventForm,
                    tiers: [...eventForm.tiers, { name: '', price: 0, quota: 10 }],
                  })
                }
              >
                <Plus className="h-3.5 w-3.5" /> Baris Tier
              </Button>
            </div>
            {eventForm.tiers.map((tier, idx) => (
              <div key={idx} className="grid grid-cols-3 gap-2">
                <Input
                  placeholder="Nama Tier"
                  value={tier.name}
                  onChange={(e) => {
                    const next = [...eventForm.tiers];
                    next[idx].name = e.target.value;
                    setEventForm({ ...eventForm, tiers: next });
                  }}
                />
                <Input
                  type="number"
                  placeholder="Harga"
                  value={tier.price}
                  onChange={(e) => {
                    const next = [...eventForm.tiers];
                    next[idx].price = Number(e.target.value);
                    setEventForm({ ...eventForm, tiers: next });
                  }}
                />
                <Input
                  type="number"
                  placeholder="Kuota"
                  value={tier.quota}
                  onChange={(e) => {
                    const next = [...eventForm.tiers];
                    next[idx].quota = Number(e.target.value);
                    setEventForm({ ...eventForm, tiers: next });
                  }}
                />
              </div>
            ))}
          </div>
          <Button type="submit" disabled={submittingEvent} className="w-full">
            {submittingEvent ? 'Menyimpan...' : 'Publikasikan Acara'}
          </Button>
        </form>
      </Dialog>

      <Dialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => !open && setDeleteTarget(null)}
        title="Konfirmasi Hapus Acara"
        description={`Apakah Anda yakin ingin menghapus "${deleteTarget?.title}"? Seluruh TicketTier terkait akan ikut terhapus.`}
      >
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setDeleteTarget(null)}>Batal</Button>
          <Button variant="destructive" disabled={deleting} onClick={handleConfirmDelete}>
            {deleting ? 'Menghapus...' : 'Ya, Hapus Acara'}
          </Button>
        </div>
      </Dialog>

      <Dialog
        open={Boolean(selectedOrder)}
        onOpenChange={(open) => !open && setSelectedOrder(null)}
        title={`Detail Order ${selectedOrder?.orderCode || ''}`}
        description={selectedOrder ? `${selectedOrder.buyerName} · ${selectedOrder.buyerEmail}` : ''}
      >
        {selectedOrder && (
          <div className="space-y-3 text-xs">
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-3 space-y-1">
              <p><span className="text-slate-400">Telepon:</span> {selectedOrder.buyerPhone}</p>
              <p><span className="text-slate-400">Acara:</span> {selectedOrder.event?.title}</p>
              <p><span className="text-slate-400">Tanggal:</span> {new Date(selectedOrder.createdAt).toLocaleString('id-ID')}</p>
            </div>
            <div className="space-y-1.5">
              {(selectedOrder.items || []).map((item: any) => (
                <div key={item.id} className="flex justify-between rounded-lg bg-slate-900 px-3 py-2">
                  <span>{item.ticketTier?.name} × {item.quantity}</span>
                  <span className="font-semibold text-white">
                    Rp {(item.unitPrice * item.quantity).toLocaleString('id-ID')}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex justify-between border-t border-slate-800 pt-2 text-sm font-bold text-white">
              <span>Total</span>
              <span className="text-orange-400">
                Rp {Number(selectedOrder.totalAmount).toLocaleString('id-ID')}
              </span>
            </div>
          </div>
        )}
      </Dialog>
    </section>
  );
};