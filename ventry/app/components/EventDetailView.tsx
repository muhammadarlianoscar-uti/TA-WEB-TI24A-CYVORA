import React, { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
} from 'lucide-react';
import { CartItem, EventItem, TicketTier } from '../types/ventry';
import { EventImage } from './EventImage';

// Kontrak props untuk menerima data acara terpilih, aksi kembali, dan tambah tiket ke keranjang
interface EventDetailViewProps {
  event: EventItem;
  onBack: () => void;
  onAddToCart: (item: CartItem) => void;
}

// Memformat nominal angka ke format mata uang Rupiah tanpa angka desimal
const formatRupiah = (amount: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);

export const EventDetailView: React.FC<EventDetailViewProps> = ({
  event,
  onBack,
  onAddToCart,
}) => {
  // State untuk menyimpan jumlah tiket terpilih per ID tier tiket
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  return (
    <section className="space-y-8 animate-fade-in">
      {/* Tombol navigasi untuk kembali ke halaman katalog acara */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-orange-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Kembali ke Katalog
      </button>

      {/* Layout grid 12 kolom: detail acara di sisi kiri (7) dan wadah panel tiket di sisi kanan (5) */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          {/* Poster utama acara dengan sudut membulat */}
          <EventImage
            src={event.posterUrl}
            alt={event.title}
            className="aspect-[16/10] w-full rounded-3xl border border-slate-800"
          />

          {/* Informasi kategori, judul, jadwal lengkap, lokasi, dan deskripsi acara */}
          <div>
            <span className="rounded-full bg-orange-500/15 px-3 py-1 text-xs font-semibold text-orange-300">
              {event.category.name}
            </span>
            {/* Menyesuaikan skala font dan pembungkusan kata agar judul panjang tidak memicu overflow */}
            <h1 className="mt-3 text-2xl sm:text-3xl break-words font-extrabold text-white">
              {event.title}
            </h1>
            <div className="mt-3 flex flex-wrap gap-4 text-sm text-slate-300">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-orange-400" />
                {new Date(event.eventDate).toLocaleString('id-ID', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-orange-400" />
                {event.venue}, {event.city}
              </span>
            </div>
            <p className="mt-4 leading-relaxed text-slate-400">
              {event.description}
            </p>
          </div>
        </div>

        {/* Panel samping daftar kategori tiket beserta harga Rupiah dan indikator sisa kuota */}
        <aside className="space-y-4 rounded-3xl border border-slate-800 bg-slate-900 p-6 lg:col-span-5 lg:self-start">
          <h2 className="text-lg font-bold text-white">Pilih Kategori Tiket</h2>
          <div className="space-y-3">
            {event.tiers.map((tier: TicketTier) => {
              // Menghitung sisa kuota tiket dan mencegah angka negatif
              const remaining = Math.max(0, tier.quota - tier.sold);
              const isSoldOut = remaining === 0;
              const qty = quantities[tier.id] || 1;

              return (
                <div
                  key={tier.id}
                  className={`rounded-2xl border p-4 ${
                    isSoldOut
                      ? 'border-slate-800 bg-slate-950/60 opacity-60'
                      : 'border-slate-700 bg-slate-950'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-bold text-white">{tier.name}</h3>
                      <p className="text-sm font-semibold text-orange-400">
                        {formatRupiah(tier.price)}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        isSoldOut
                          ? 'bg-red-500/15 text-red-400'
                          : 'bg-emerald-500/15 text-emerald-400'
                      }`}
                    >
                      {isSoldOut ? 'Habis' : `Sisa ${remaining}`}
                    </span>
                  </div>

                  {/* Kontrol pemilih kuantitas tiket; disembunyikan saat kuota habis */}
                  {!isSoldOut && (
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800 pt-3">
                      <div className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 p-1">
                        {/* Batasi nilai minimum kuantitas agar tidak kurang dari 1 */}
                        <button
                          type="button"
                          onClick={() =>
                            setQuantities((prev) => ({
                              ...prev,
                              [tier.id]: Math.max(1, qty - 1),
                            }))
                          }
                          className="rounded-lg p-1.5 text-slate-300 hover:bg-slate-800"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-6 text-center text-sm font-bold text-white">
                          {qty}
                        </span>
                        {/* Batasi nilai maksimum kuantitas sesuai sisa kuota tier */}
                        <button
                          type="button"
                          onClick={() =>
                            setQuantities((prev) => ({
                              ...prev,
                              [tier.id]: Math.min(remaining, qty + 1),
                            }))
                          }
                          className="rounded-lg p-1.5 text-slate-300 hover:bg-slate-800"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {/* Tombol tambah ke keranjang sekaligus menampilkan subtotal dinamis */}
                      <button
                        type="button"
                        onClick={() =>
                          onAddToCart({
                            eventId: event.id,
                            eventTitle: event.title,
                            posterUrl: event.posterUrl,
                            ticketTierId: tier.id,
                            tierName: tier.name,
                            unitPrice: tier.price,
                            maxQuota: remaining,
                            quantity: qty,
                          })
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl bg-orange-500 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-orange-400"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        Tambah · {formatRupiah(tier.price * qty)}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>
      </div>
    </section>
  );
};
