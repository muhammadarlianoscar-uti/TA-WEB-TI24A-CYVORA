import React, { useEffect, useState } from 'react';
import { Calendar, MapPin, Search, Ticket, X } from 'lucide-react';
import { QrCodeCanvas } from './QrCodeCanvas';

// Struktur data tiket yang diterima dari endpoint GET /api/tickets
interface TicketRecord {
  id: string;
  ticketCode: string;
  holderName: string;
  status: 'VALID' | 'USED' | 'CANCELLED';
  checkedInAt?: string | null;
  ticketTier: {
    name: string;
    price: number;
    event: {
      title: string;
      venue: string;
      city: string;
      eventDate: string;
    };
  };
}

// Kontrak props opsional untuk mengisi dan mencari email pembeli secara otomatis
interface TicketsHistoryViewProps {
  defaultEmail?: string;
}

export const TicketsHistoryView: React.FC<TicketsHistoryViewProps> = ({
  defaultEmail = '',
}) => {
  // State input email pembeli pada formulir pencarian tiket
  const [emailInput, setEmailInput] = useState(defaultEmail);

  // State daftar tiket, indikator pemuatan, dan pesan error saat mengambil data dari API
  const [tickets, setTickets] = useState<TicketRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // State filter status tiket untuk menyaring daftar berdasarkan tab yang dipilih
  const [filter, setFilter] = useState<'ALL' | 'VALID' | 'USED'>('ALL');

  // State tiket yang sedang dipilih untuk ditampilkan pada modal zoom QR Code
  const [zoomTicket, setZoomTicket] = useState<TicketRecord | null>(null);

  // Mengambil daftar tiket berdasarkan email pembelian dari endpoint GET /api/tickets
  const fetchTickets = async (targetEmail: string) => {
    if (!targetEmail.trim()) return;
    try {
      setLoading(true);
      setError(null);
      const res = await fetch(
        `/api/tickets?email=${encodeURIComponent(targetEmail.trim())}`,
      );
      if (!res.ok) throw new Error('Gagal memuat riwayat tiket.');
      setTickets(await res.json());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan.');
    } finally {
      setLoading(false);
    }
  };

  // Memuat riwayat tiket otomatis bila prop defaultEmail tersedia (mis. setelah checkout sukses)
  useEffect(() => {
    if (defaultEmail) fetchTickets(defaultEmail);
  }, [defaultEmail]);

  // Menyaring daftar tiket sesuai filter status yang sedang aktif
  const filteredTickets = tickets.filter((t) =>
    filter === 'ALL' ? true : t.status === filter,
  );

  return (
    <section className="space-y-6 animate-fade-in">
      {/* Header halaman dan formulir pencarian tiket berdasarkan email checkout */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white">Tiket Saya</h1>
          <p className="text-sm text-slate-400">
            Masukkan email pembelian untuk menampilkan QR Code e-ticket Anda.
          </p>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            fetchTickets(emailInput);
          }}
          className="flex w-full gap-2 md:w-auto"
        >
          <div className="relative flex-1 md:w-72">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="Email saat checkout..."
              className="w-full rounded-xl border border-slate-700 bg-slate-900 py-2 pl-9 pr-3 text-sm text-white focus:border-orange-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="rounded-xl bg-orange-500 px-4 py-2 text-sm font-bold text-slate-950 hover:bg-orange-400"
          >
            Cari
          </button>
        </form>
      </div>

      {/* Indikator pesan error atau status memuat saat permintaan API berjalan */}
      {error && <p className="text-sm text-red-400">{error}</p>}
      {loading && <p className="text-sm text-slate-400">Memuat tiket...</p>}

      {/* Tab filter status untuk menyaring daftar tiket (Semua, Aktif, Terpakai) */}
      <div className="flex gap-2">
        {(
          [
            ['ALL', 'Semua'],
            ['VALID', 'Aktif'],
            ['USED', 'Terpakai'],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setFilter(key)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
              filter === key
                ? 'bg-orange-500 text-slate-950'
                : 'border border-slate-700 bg-slate-900 text-slate-300'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Tampilan kosong saat proses muat selesai tetapi tidak ada tiket sesuai filter */}
      {!loading && filteredTickets.length === 0 && (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-10 text-center text-slate-400">
          <Ticket className="mx-auto mb-2 h-8 w-8 opacity-40" />
          <p className="text-sm">Belum ada e-ticket untuk filter ini.</p>
        </div>
      )}

      {/* Grid kartu e-ticket berisi status badge, judul acara, kategori tiket, pemegang, dan kode unik */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {filteredTickets.map((t) => (
          <article
            key={t.id}
            className="flex flex-col items-center gap-5 rounded-3xl border border-slate-800 bg-slate-900 p-5 sm:flex-row"
          >
            {/* Tombol pembungkus QR Code agar dapat diklik untuk memperbesar tampilan */}
            <button
              type="button"
              onClick={() => setZoomTicket(t)}
              className="shrink-0 transition hover:scale-105"
              title="Perbesar QR Code"
            >
              <QrCodeCanvas value={t.ticketCode} size={130} />
            </button>
            <div className="min-w-0 flex-1 space-y-2 text-center sm:text-left">
              <span
                className={`inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                  t.status === 'VALID'
                    ? 'bg-emerald-500/15 text-emerald-400'
                    : t.status === 'USED'
                      ? 'bg-slate-700 text-slate-300'
                      : 'bg-red-500/15 text-red-400'
                }`}
              >
                {t.status === 'VALID'
                  ? 'AKTIF · Siap Digunakan'
                  : t.status === 'USED'
                    ? 'TERPAKAI'
                    : 'DIBATALKAN'}
              </span>
              <h2 className="text-lg font-bold text-white">
                {t.ticketTier.event.title}
              </h2>
              <p className="text-xs font-semibold text-orange-400">
                {t.ticketTier.name} · {t.holderName}
              </p>
              <p className="font-mono text-xs text-slate-300">{t.ticketCode}</p>

              {/* Metadata tanggal acara dan lokasi venue */}
              <div className="flex flex-wrap justify-center gap-3 text-[11px] text-slate-400 sm:justify-start">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-orange-400" />
                  {new Date(t.ticketTier.event.eventDate).toLocaleDateString(
                    'id-ID',
                  )}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-orange-400" />
                  {t.ticketTier.event.venue}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Modal perbesar QR Code beserta tombol unduh PNG saat kartu tiket diklik */}
      {zoomTicket && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            onClick={() => setZoomTicket(null)}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />
          <div className="relative z-10 flex w-full max-w-xs flex-col items-center gap-3 rounded-3xl border border-slate-800 bg-slate-950 p-6">
            <button
              type="button"
              onClick={() => setZoomTicket(null)}
              className="self-end rounded-lg p-1 text-slate-400 hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>
            <p className="text-center text-sm font-bold text-white">
              {zoomTicket.ticketTier.event.title}
            </p>
            <QrCodeCanvas
              value={zoomTicket.ticketCode}
              size={220}
              allowDownload
            />
            <p className="font-mono text-xs text-orange-400">
              {zoomTicket.ticketCode}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};
