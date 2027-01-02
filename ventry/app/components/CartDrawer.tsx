import React, { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { CartItem } from '../types/ventry';
import { EventImage } from './EventImage';

// Kontrak props untuk mengatur status tampil, daftar item, dan aksi keranjang dari komponen induk
interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (ticketTierId: string, quantity: number) => void;
  onRemoveItem: (ticketTierId: string) => void;
  onCheckout: () => void;
}

// Memformat nominal angka ke format mata uang Rupiah tanpa angka desimal
const formatRupiah = (amount: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
}) => {
  // Menutup panel keranjang saat pengguna menekan tombol Escape, dan membersihkan listener saat ditutup
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Jangan merender panel ke DOM saat keranjang sedang tertutup
  if (!isOpen) return null;

  // Menghitung total harga seluruh item yang ada di keranjang
  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Overlay backdrop gelap di belakang panel drawer */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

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

        {/* Area daftar item tiket yang dapat digulir vertikal */}
        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {/* Tampilan kosong di tengah panel saat belum ada tiket di keranjang */}
          {items.length === 0 && (
            <div className="flex h-full flex-col items-center justify-center text-center text-slate-400">
              <ShoppingBag className="mb-3 h-10 w-10 opacity-40" />
              <p className="text-sm font-medium text-slate-300">
                Keranjang Anda masih kosong
              </p>
              <p className="mt-1 text-xs">
                Pilih konser favorit dan tambahkan tiket terlebih dahulu.
              </p>
            </div>
          )}
          {items.map((item) => (
            <div
              key={item.ticketTierId}
              className="flex gap-3 rounded-2xl border border-slate-800 bg-slate-900 p-3"
            >
              <EventImage
                src={item.posterUrl}
                alt={item.eventTitle}
                className="h-16 w-16 shrink-0 rounded-xl"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-bold text-white">
                  {item.eventTitle}
                </p>
                <p className="text-xs text-slate-400">{item.tierName}</p>
                <p className="mt-1 text-xs font-semibold text-orange-400">
                  {formatRupiah(item.unitPrice)}
                </p>

                {/* Kontrol pengubah kuantitas (-/+) dengan batas kuota dan tombol hapus item */}
                <div className="mt-2 flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 p-0.5">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateQty(item.ticketTierId, item.quantity - 1)
                      }
                      className="rounded p-1 text-slate-300 hover:bg-slate-800"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-5 text-center text-xs font-bold text-white">
                      {item.quantity}
                    </span>
                    {/* Nonaktifkan penambahan bila kuantitas sudah mencapai batas sisa kuota */}
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateQty(item.ticketTierId, item.quantity + 1)
                      }
                      disabled={item.quantity >= item.maxQuota}
                      className="rounded p-1 text-slate-300 hover:bg-slate-800 disabled:opacity-40"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.ticketTierId)}
                    className="rounded p-1 text-slate-400 hover:text-red-400"
                    title="Hapus item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer ringkasan subtotal dan tombol aksi menuju halaman checkout */}
        <div className="space-y-3 border-t border-slate-800 bg-slate-900/70 p-5">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">Subtotal</span>
            <span className="text-lg font-extrabold text-white">
              {formatRupiah(subtotal)}
            </span>
          </div>
          <button
            type="button"
            disabled={items.length === 0}
            onClick={onCheckout}
            className="w-full rounded-xl bg-orange-500 py-3 text-sm font-bold text-slate-950 hover:bg-orange-400 disabled:opacity-50"
          >
            Lanjut ke Checkout
          </button>
        </div>
      </aside>
    </div>
  );
};
