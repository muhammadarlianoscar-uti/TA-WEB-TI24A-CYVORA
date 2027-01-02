import React, { useEffect, useState } from 'react';
import { Search } from 'lucide-react';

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
    </section>
  );
};
