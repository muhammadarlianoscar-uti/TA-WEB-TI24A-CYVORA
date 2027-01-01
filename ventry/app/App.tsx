import React, { useCallback, useEffect, useState } from 'react';
import { Navbar, ActivePage } from './components/Navbar';
import { EventItem, UserProfile } from './types/ventry';
import { ventryApi } from './lib/api';
// 1. Tambahkan di bagian impor atas:
import { AdminDashboardView } from './components/AdminDashboardView';
import { GateScannerView } from './components/GateScannerView';
import { Alert } from './components/ui/alert';

export default function App() {
  // State pendukung dasar untuk navigasi dan sesi
  const [activePage, setActivePage] = useState<ActivePage>('catalog');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [token, setToken] = useState<string | null>(null);

  // State untuk menyimpan daftar acara, status pemuatan, dan pesan error dari API
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [eventsError, setEventsError] = useState<string | null>(null);

  // Mengambil daftar acara dari GET /api/events beserta dukungan filter pencarian dan kategori.
  const loadEvents = useCallback(async (search = '', category = 'all') => {
    try {
      setLoadingEvents(true);
      setEventsError(null);
      const data = await ventryApi.getEvents(search, category);
      setEvents(data);
    } catch (err) {
      setEventsError(
        err instanceof Error ? err.message : 'Gagal memuat daftar acara.',
      );
    } finally {
      // Pastikan status loading selalu dimatikan baik saat request berhasil maupun gagal
      setLoadingEvents(false);
    }
  }, []);

  // Memuat daftar acara secara otomatis satu kali saat komponen App pertama kali dirender
  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <main className="mx-auto max-w-6xl px-4 py-6"></main>
      // 2. Tambahkan di dalam{' '}
      <main>
        :
        {activePage === 'admin' &&
          (user?.role === 'ADMIN' ? (
            <AdminDashboardView
              token={token}
              user={user}
              onEventsMutated={() => loadEvents()}
            />
          ) : (
            <Alert variant="destructive">
              Halaman Admin Dashboard hanya dapat diakses oleh akun dengan peran
              ADMIN.
            </Alert>
          ))}
        {activePage === 'scanner' &&
          (user?.role === 'STAFF' || user?.role === 'ADMIN' ? (
            <GateScannerView user={user} />
          ) : (
            <Alert variant="destructive">
              Halaman Gate Scanner hanya dapat diakses oleh STAFF atau ADMIN.
            </Alert>
          ))}
      </main>
    </div>
  );
}
