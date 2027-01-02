import React, { useState } from 'react';
import { Loader2, X } from 'lucide-react';
import { CartItem, UserProfile } from '../types/ventry';
import { ventryApi } from '../lib/api';

// Kontrak props untuk mengatur visibilitas modal, item keranjang, profil user, dan callback aksi
interface CheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  user: UserProfile | null;
  onClose: () => void;
  onOrderSuccess: (buyerEmail: string) => void;
}

// Memformat nominal angka ke format mata uang Rupiah tanpa angka desimal
const formatRupiah = (amount: number) =>
  new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  items,
  user,
  onClose,
  onOrderSuccess,
}) => {
    // State tahapan checkout serta data identitas pembeli (default dari profil user bila sudah login)
  const [step, setStep] = useState<'form' | 'confirm' | 'success'>('form');
  const [buyerName, setBuyerName] = useState(user?.name || '');
  const [buyerEmail, setBuyerEmail] = useState(user?.email || '');
  const [buyerPhone, setBuyerPhone] = useState('');

  // State pesan validasi untuk ditampilkan saat data pembeli belum sesuai
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // State loading saat proses pengiriman pesanan ke API sedang berlangsung
  const [submitting, setSubmitting] = useState(false);

  // Jangan merender modal ke DOM saat sedang tertutup
  if (!isOpen) return null;

  // Menghitung total pembayaran dari seluruh item tiket di keranjang
  const totalAmount = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  );

  // Memvalidasi input identitas pembeli sebelum berpindah ke langkah konfirmasi
  const handleProceedToConfirm = () => {
    if (buyerName.trim().length < 2) {
      setErrorMsg('Nama lengkap pembeli wajib diisi.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyerEmail.trim())) {
      setErrorMsg('Format email penerima tiket tidak valid.');
      return;
    }
    if (!/^[0-9]{10,15}$/.test(buyerPhone.replace(/[\s-]/g, ''))) {
      setErrorMsg('Nomor HP harus terdiri dari 10–15 digit angka.');
      return;
    }
    setErrorMsg(null);
    setStep('confirm');
  };

  // Mengelompokkan item keranjang berdasarkan eventId lalu membuat pesanan per acara ke API
  const handleConfirmOrder = async () => {
    try {
      setSubmitting(true);
      setErrorMsg(null);

      const grouped = new Map<
        string,
        { ticketTierId: string; quantity: number }[]
      >();
      items.forEach((item) => {
        const list = grouped.get(item.eventId) || [];
        list.push({ ticketTierId: item.ticketTierId, quantity: item.quantity });
        grouped.set(item.eventId, list);
      });

      for (const [eventId, orderItems] of grouped.entries()) {
        await ventryApi.createOrder({
          eventId,
          buyerName: buyerName.trim(),
          buyerEmail: buyerEmail.trim(),
          buyerPhone: buyerPhone.replace(/[\s-]/g, ''),
          userId: user?.id,
          items: orderItems,
        });
      }

      setStep('success');
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Gagal memproses pesanan tiket.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay backdrop di belakang modal; klik area luar untuk menutup */}
      <div onClick={onClose} className="absolute inset-0 bg-black/70 backdrop-blur-sm"/>

      {/* Kontainer utama modal checkout */}
      <div className="relative z-10 w-full max-w-lg animate-fade-in rounded-3xl border border-slate-800 bg-slate-950 p-6 shadow-2xl">
        {/* Header modal dengan judul dan tombol tutup */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h2 className="text-lg font-bold text-white">Checkout Tiket</h2>
          <button type="button" onClick={onClose} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800">
            <X className="h-5 w-5"/>
          </button>
        </div>

        {/* Isi modal: ringkasan pesanan dan total pembayaran */}
        <div className="mt-4 space-y-4>
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-4 text-xs">
            {items.map((item) => (
              <div key={item.ticketTierId} className="flex justify-between py-1 text-slate-300">
                <span>
                  {item.eventTitle} — {item.tierName} × {item.quantity}
                </span>
                <span className="font-semibold text-white">{formatRupiah(item.unitPrice * item.quantity)}</span>
              </div>
            ))}
            <div className="mt-2 flex justify-between border-t border-slate-800 pt-2 text-sm font-bold text-white">
              <span>Total Pembayaran</span>
              <span>{formatRupiah(totalAmount)}</span>
            </div>
          </div>

          {/* Formulir data penerima e-ticket saat berada di langkah awal (form) */}
          {step === 'form' && (
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Nama Lengkap Pembeli"
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:border-orange-500 focus:outline-none"
              />
              <input
                type="email"
                placeholder="Email Pengiriman E-Ticket"
                value={buyerEmail}
                onChange={(e) => setBuyerEmail(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:border-orange-500 focus:outline-none"
              />
              <input
                type="tel"
                placeholder="Nomor WhatsApp / HP (contoh: 081234567890)"
                value={buyerPhone}
                onChange={(e) => setBuyerPhone(e.target.value)}
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2.5 text-sm text-white placeholder-slate-400 focus:border-orange-500 focus:outline-none"
              />

              {/* Tampilkan pesan error bila validasi gagal dan tombol lanjut ke tahap konfirmasi */}
              {errorMsg && <p className="text-xs text-red-400">{errorMsg}</p>}
              <button
                type="button"
                onClick={handleProceedToConfirm}
                className="w-full rounded-xl bg-orange-500 py-2.5 text-sm font-bold text-slate-950 hover:bg-orange-400"
              >
                Lanjut Konfirmasi
              </button>
            </div>
          )}

          {/* Ringkasan identitas pembeli dan tombol kembali untuk tahap konfirmasi */}
          {step === 'confirm' && (
            <div className="space-y-3">
              <div className="space-y-1.5 rounded-2xl border border-slate-800 bg-slate-900 p-4 text-xs text-slate-300">
                <p className="text-sm font-bold text-white">
                  Konfirmasi Data Pembeli
                </p>
                <div className="flex justify-between gap-4">
                  <span className="text-slate-400">Nama</span>
                  <span className="text-right font-medium text-white">
                    {buyerName.trim()}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-slate-400">Email</span>
                  <span className="truncate text-right font-medium text-white">
                    {buyerEmail.trim()}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-slate-400">No. HP / WA</span>
                  <span className="text-right font-medium text-white">
                    {buyerPhone.trim()}
                  </span>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('form')}
                  className="flex-1 rounded-xl border border-slate-700 bg-slate-900 py-2.5 text-sm font-semibold text-slate-200 hover:bg-slate-800"
                >
                  Ubah Data
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
