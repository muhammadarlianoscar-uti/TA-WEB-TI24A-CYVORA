import React, { useCallback, useEffect, useState } from 'react';
import { Navbar, ActivePage } from './components/Navbar';
import { CartItem, EventItem, UserProfile } from './types/ventry';
import { ventryApi } from './lib/api';
import { CatalogView } from './components/CatalogView';
import { EventDetailView } from './components/EventDetailView';
import { AuthView } from './components/AuthView';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { TicketsHistoryView } from './components/TicketsHistoryView';
import { AdminDashboardView } from './components/AdminDashboardView';
import { GateScannerView } from './components/GateScannerView';
import { Alert } from './components/ui/alert';

// Kunci penyimpanan localStorage berversi agar mudah dikelola jika format data berubah
const STORAGE_CART_KEY = 'ventry_cart_v1';
const STORAGE_AUTH_KEY = 'ventry_auth_v1';

export default function App() {
  // State pendukung dasar untuk navigasi halaman aktif
  const [activePage, setActivePage] = useState<ActivePage>('catalog');

  // State untuk mengatur buka/tutup panel keranjang belanja
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Membaca profil pengguna dari localStorage saat inisialisasi agar sesi tidak hilang saat refresh
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_AUTH_KEY);
      return saved ? (JSON.parse(saved)?.user ?? null) : null;
    } catch {
      return null;
    }
  });

  // Membaca token autentikasi dari localStorage saat inisialisasi
  const [token, setToken] = useState<string | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_AUTH_KEY);
      return saved ? (JSON.parse(saved)?.token ?? null) : null;
    } catch {
      return null;
    }
  });

  // Membaca isi keranjang dari localStorage dengan fallback array kosong jika data tidak valid
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // State untuk menyimpan daftar acara, status pemuatan, dan pesan error dari API
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [eventsError, setEventsError] = useState<string | null>(null);

  // State acara terpilih, status modal checkout, email pembeli terakhir, dan notifikasi toast
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [lastBuyerEmail, setLastBuyerEmail] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  // Menampilkan pesan notifikasi toast sementara selama 3 detik di pojok kanan bawah
  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);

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

  // Menyimpan perubahan keranjang ke localStorage setiap kali isi cart berubah
  useEffect(() => {
    localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
  }, [cart]);

  // Menyimpan sesi login ke localStorage saat user & token aktif, atau menghapusnya saat logout
  useEffect(() => {
    if (user && token) {
      localStorage.setItem(STORAGE_AUTH_KEY, JSON.stringify({ user, token }));
    } else {
      localStorage.removeItem(STORAGE_AUTH_KEY);
    }
  }, [user, token]);

  // Menambahkan item ke keranjang atau menambah jumlahnya jika tier tiket sudah ada (dibatasi maxQuota),
  // lalu membuka panel keranjang agar pengguna langsung melihat perubahan.
  const handleAddToCart = (newItem: CartItem) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.ticketTierId === newItem.ticketTierId);
      if (idx === -1) return [...prev, newItem];
      const updated = [...prev];
      const nextQty = Math.min(
        updated[idx].maxQuota,
        updated[idx].quantity + newItem.quantity,
      );
      updated[idx] = { ...updated[idx], quantity: nextQty };
      return updated;
    });
    setIsCartOpen(true);
  };

  // Mengubah jumlah item berdasarkan ticketTierId; item otomatis dihapus jika jumlah <= 0
  // dan dibatasi agar tidak melebihi kuota maksimal (maxQuota).
  const handleUpdateCartQty = (ticketTierId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((i) => i.ticketTierId !== ticketTierId));
      return;
    }
    setCart((prev) =>
      prev.map((i) =>
        i.ticketTierId === ticketTierId
          ? { ...i, quantity: Math.min(i.maxQuota, quantity) }
          : i,
      ),
    );
  };

  // Menghapus satu item dari keranjang berdasarkan ticketTierId
  const handleRemoveCartItem = (ticketTierId: string) => {
    setCart((prev) => prev.filter((i) => i.ticketTierId !== ticketTierId));
  };

  // Mengosongkan seluruh isi keranjang belanja
  const handleClearCart = () => setCart([]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-white">
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        {/* Render tampilan publik berdasarkan state activePage */}
        {activePage === 'catalog' && (
          <CatalogView
            events={events}
            loading={loadingEvents}
            error={eventsError}
            onRetry={() => loadEvents()}
            onSelectEvent={(ev) => {
              setSelectedEvent(ev);
              setActivePage('detail');
            }}
          />
        )}

        {activePage === 'detail' && selectedEvent && (
          <EventDetailView
            event={selectedEvent}
            onBack={() => setActivePage('catalog')}
            onAddToCart={(item) => {
              handleAddToCart(item);
              showToast(`${item.tierName} ditambahkan ke keranjang.`);
            }}
          />
        )}

        {activePage === 'auth' && (
          <AuthView
            onCancel={() => setActivePage('catalog')}
            onSuccess={(loggedUser, sessionToken) => {
              setUser(loggedUser);
              setToken(sessionToken);
              setActivePage('catalog');
              showToast(`Selamat datang, ${loggedUser.name}!`);
            }}
          />
        )}

        {activePage === 'tickets' && (
          <TicketsHistoryView
            defaultEmail={lastBuyerEmail || user?.email || ''}
          />
        )}
      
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
      {/* Panel slide-over keranjang tiket dan aksi lanjut ke modal checkout */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Modal proses checkout; setelah sukses bersihkan keranjang, muat ulang kuota, dan buka halaman tiket */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        items={cart}
        user={user}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderSuccess={(email) => {
          setIsCheckoutOpen(false);
          setLastBuyerEmail(email);
          handleClearCart();
          loadEvents();
          setActivePage('tickets');
          showToast('Pesanan selesai! E-ticket siap digunakan.');
        }}
      />
      {/* Footer informasi hak cipta platform Ventry */}
      <footer className="border-t border-slate-800/80 py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} Ventry — Platform E-Ticketing Konser &
        Festival
      </footer>
      {/* [AKHIR BARU - COMMIT 4/4] */}

      {/* Panel slide-over keranjang tiket dan aksi lanjut ke modal checkout */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Modal proses checkout; setelah sukses bersihkan keranjang, muat ulang kuota, dan buka halaman tiket */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        items={cart}
        user={user}
        onClose={() => setIsCheckoutOpen(false)}
        onOrderSuccess={(email) => {
          setIsCheckoutOpen(false);
          setLastBuyerEmail(email);
          handleClearCart();
          loadEvents();
          setActivePage('tickets');
          showToast('Pesanan selesai! E-ticket siap digunakan.');
        }}
      />

      {/* [BARU - COMMIT 4/4] */}
      {/* Notifikasi toast melayang di pojok kanan bawah layar */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl border border-orange-500/40 bg-slate-900 px-4 py-3 text-xs font-semibold text-white shadow-xl">
          {toast}
        </div>
      )}
    </div>
  );
}
