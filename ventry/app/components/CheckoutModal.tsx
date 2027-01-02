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

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  items,
  user,
  onClose,
  onOrderSuccess,
}) => {
  // Jangan merender modal ke DOM saat sedang tertutup
  if (!isOpen) return null;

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
      </div>
    </div>
  );
};