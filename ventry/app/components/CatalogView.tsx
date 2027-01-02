import React, { useMemo, useState } from 'react';
import { Calendar, MapPin, Search, Sparkles } from 'lucide-react';
import { EventItem } from '../types/ventry';
import { EventImage } from './EventImage';

// Kontrak props untuk menerima data daftar acara, status pemuatan, dan callback aksi dari induk
interface CatalogViewProps {
  events: EventItem[];
  loading: boolean;
  error: string | null;
  onSelectEvent: (event: EventItem) => void;
  onRetry: () => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  events,
  loading,
  error,
  onSelectEvent,
  onRetry,
}) => {
  // State lokal untuk menampung kata kunci pencarian dan filter kategori aktif
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  // Menyusun daftar kategori unik dari data acara dengan opsi default "Semua Acara"
  const categories = useMemo(() => {
    const unique = new Map<string, string>();
    events.forEach((ev) => unique.set(ev.category.slug, ev.category.name));
    return [
      { slug: 'all', name: 'Semua Acara' },
      ...Array.from(unique, ([slug, name]) => ({ slug, name })),
    ];
  }, [events]);

  // Menyaring daftar acara berdasarkan kategori aktif dan kata kunci (judul, kota, atau venue)
  const filteredEvents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return events.filter((ev) => {
      const matchCat =
        activeCategory === 'all' || ev.category.slug === activeCategory;
      const matchSearch =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        ev.city.toLowerCase().includes(q) ||
        ev.venue.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [events, search, activeCategory]);

  // Memformat nominal angka ke format mata uang Rupiah tanpa angka desimal
  const formatRupiah = (amount: number) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(amount);

  return (
    <section className="space-y-10 animate-fade-in">
      {/* Hero Banner utama dengan poster konser, overlay gradasi, badge, dan judul promosi */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900">
        <EventImage
          src="/assets/images/hero_mainstage_concert_1797145738997.jpg"
          alt="Panggung konser utama Ventry"
          className="h-72 w-full sm:h-96"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/40 bg-orange-500/15 px-3 py-1 text-xs font-semibold text-orange-300">
            <Sparkles className="h-3.5 w-3.5" />
            Musim Konser & Festival 2026–2027
          </span>
          <h1 className="mt-3 max-w-2xl text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Experience Live Music Like Never Before
          </h1>
          <p className="mt-2 max-w-xl text-sm text-slate-300 sm:text-base">
            Temukan jadwal konser terbaru, pilih kategori tiket terbaik, dan
            dapatkan e-ticket QR resmi instan.
          </p>
        </div>
      </div>

      {/* Bar kontrol filter katalog acara */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Tombol pill kategori yang dapat digeser horizontal pada layar kecil */}
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => setActiveCategory(cat.slug)}
              className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeCategory === cat.slug
                  ? 'bg-orange-500 text-slate-950'
                  : 'border border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Input pencarian real-time berdasarkan judul konser, venue, atau kota */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari konser, venue, atau kota..."
            className="w-full rounded-xl border border-slate-700 bg-slate-900 py-2 pl-10 pr-4 text-sm text-white placeholder-slate-400 focus:border-orange-500 focus:outline-none"
          />
        </div>
      </div>

      {/* menambahkan cabang kondisi empty state saat hasil filter kosong */}
      {/* Menampilkan kondisi loading, error pengambilan data, atau grid kartu acara */}
      {loading ? (
        // Tiga kartu skeleton animasi agar tata letak tidak melompat saat data masih diambil
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-80 animate-pulse rounded-2xl border border-slate-800 bg-slate-900"
            />
          ))}
        </div>
      ) : error ? (
        // Tampilan error API dengan tombol untuk memicu ulang fetch daftar acara lewat onRetry
        <div className="rounded-2xl border border-red-500/30 bg-red-950/20 p-8 text-center">
          <p className="text-sm text-red-300">{error}</p>
          <button
            type="button"
            onClick={onRetry}
            className="mt-4 rounded-xl bg-orange-500 px-4 py-2 text-xs font-semibold text-slate-950"
          >
            Coba Muat Ulang
          </button>
        </div>

        ) : filteredEvents.length === 0 ? (

        // Tampilan empty state saat tidak ada acara yang cocok, lengkap dengan tombol reset filter
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-10 text-center">
          <p className="text-sm font-medium text-slate-300">
            Tidak ada acara yang cocok dengan pencarian Anda.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setActiveCategory('all');
            }}
            className="mt-4 rounded-xl border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 hover:bg-slate-800"
          >
            Reset Filter
          </button>
        </div>

      ) : (

      {/* Grid responsif kartu acara dari hasil filter kategori dan pencarian */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredEvents.map((ev) => {
          const minPrice = ev.tiers.length
            ? Math.min(...ev.tiers.map((t) => t.price))
            : 0;
        
        return (
          <article
            key={ev.id}
            onClick={() => onSelectEvent(ev)}
            className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 transition hover:-translate-y-1 hover:border-orange-500/60"
          >
            {/* Poster acara dengan badge kategori di sudut kiri atas */}
            <div className="relative">
              <EventImage
                src={ev.posterUrl}
                alt={ev.title}
                className="aspect-[16/10] w-full"
              />
              <span className="absolute left-3 top-3 rounded-full bg-slate-950/85 px-2.5 py-1 text-[11px] font-semibold text-orange-300 backdrop-blur">
                {ev.category.name}
              </span>
            </div>

            {/* Ringkasan judul, jadwal, dan lokasi acara */}
            <div className="space-y-3 p-5">
              <h2 className="line-clamp-1 text-lg font-bold text-white group-hover:text-orange-400">
                {ev.title}
              </h2>
              <div className="space-y-1.5 text-xs text-slate-400">
                <p className="flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5 text-orange-400" />
                  {new Date(ev.eventDate).toLocaleDateString('id-ID', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5 text-orange-400" />
                  <span className="line-clamp-1">
                    {ev.venue}, {ev.city}
                  </span>
                </p>
              </div>

              {/* Footer kartu: menampilkan estimasi harga tiket termurah dan badge ajakan pilih tiket */}
                <div className="flex items-center justify-between border-t border-slate-800 pt-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-slate-500">
                      Mulai dari
                    </p>
                    <p className="text-sm font-bold text-white">
                      {formatRupiah(minPrice)}
                    </p>
                  </div>
                  <span className="rounded-lg bg-orange-500/15 px-3 py-1.5 text-xs font-semibold text-orange-400">
                    Pilih Tiket
                  </span>
                </div>
            </div>
          </article>
        );
        ))}
      </div>
    )}
    </section>
  );
};
