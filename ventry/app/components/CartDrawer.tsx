import React from 'react';
import { ShoppingBag, X } from 'lucide-react';
import { CartItem } from '../types/ventry';

// Kontrak props untuk mengatur status tampil, daftar item, dan aksi keranjang dari komponen induk
interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (ticketTierId: string, quantity: number) => void;
  onRemoveItem: (ticketTierId: string) => void;
  onCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
}) => {
  // Jangan merender panel ke DOM saat keranjang sedang tertutup
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Overlay backdrop gelap di belakang panel drawer */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Panel slide-over di sisi kanan layar */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-slate-800 bg-slate-950 shadow-2xl">
        {/* Header panel: ikon, judul dengan total kuantitas tiket, dan tombol tutup */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <h2 className="flex items-center gap-2 text-base font-bold text-white">
            <ShoppingBag className="h-5 w-5 text-orange-400" />
            Keranjang Tiket ({items.reduce((s, i) => s + i.quantity, 0)})
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </aside>
    </div>
  );
};