import React from 'react';
import { X } from 'lucide-react';
import { CartItem, UserProfile } from '../types/ventry';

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
  // Jangan merender modal ke DOM saat sedang tertutup
  if (!isOpen) return null;

  // Menghitung total pembayaran dari seluruh item tiket di keranjang
  const totalAmount = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0,
  );

  return (
    <div>
      {/* Overlay backdrop di belakang modal; klik area luar untuk menutup */}
      <div onClick={onClose} />

      {/* Kontainer utama modal checkout */}
      <div>
        {/* Header modal dengan judul dan tombol tutup */}
        <div>
          <h2>Checkout Tiket</h2>
          <button type="button" onClick={onClose}>
            <X />
          </button>
        </div>

        {/* Isi modal: ringkasan pesanan dan total pembayaran */}
        <div>
          <div>
            {items.map((item) => (
              <div key={item.ticketTierId}>
                <span>
                  {item.eventTitle} — {item.tierName} × {item.quantity}
                </span>
                <span>{formatRupiah(item.unitPrice * item.quantity)}</span>
              </div>
            ))}
            <div>
              <span>Total Pembayaran</span>
              <span>{formatRupiah(totalAmount)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
