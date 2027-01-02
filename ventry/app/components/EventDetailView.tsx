import React, { useState } from 'react';
import { ArrowLeft, Calendar, MapPin } from 'lucide-react';
import { CartItem, EventItem } from '../types/ventry';
import { EventImage } from './EventImage';

// Kontrak props untuk menerima data acara terpilih, aksi kembali, dan tambah tiket ke keranjang
interface EventDetailViewProps {
  event: EventItem;
  onBack: () => void;
  onAddToCart: (item: CartItem) => void;
}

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
        <div className="space-y-5 lg:col-span-7" />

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
          <h1 className="mt-3 text-3xl font-extrabold text-white">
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
        <div className="lg:col-span-5" id="tier-panel" />
      </div>
    </section>
  );
};
