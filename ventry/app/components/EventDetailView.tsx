import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { CartItem, EventItem } from '../types/ventry';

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
        <div className="lg:col-span-5" id="tier-panel" />
      </div>
    </section>
  );
};