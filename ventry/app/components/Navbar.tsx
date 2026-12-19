import React, { useState } from 'react';
import { LogOut, Menu, ShoppingBag, Ticket, User as UserIcon, X } from 'lucide-react';
import { UserProfile } from '../types/ventry';

export type ActivePage = 'catalog' | 'detail' | 'auth' | 'tickets';

interface NavbarProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
  cartCount: number;
  onOpenCart: () => void;
  user: UserProfile | null;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,  
  onNavigate,
  cartCount,
  onOpenCart,
  user,
  onLogout,
}) => {

    const [mobileOpen, setMobileOpen] = useState(false);

  return (

    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo brand — klik untuk kembali ke katalog */}
        <button
          type="button"
          onClick={() => onNavigate('catalog')}
          className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500 text-slate-950">
            <Ticket className="h-5 w-5" />
          </span>
          <span>
            VEN<span className="text-orange-500">TRY</span>
          </span>
        </button>

        {/* Navigasi desktop */}
        <nav className="hidden items-center gap-6 md:flex">
          <button
            type="button"
            onClick={() => onNavigate('catalog')}
            className={`text-sm font-medium transition-colors ${
              // Tetap aktif saat membuka halaman detail acara
              activePage === 'catalog' || activePage === 'detail'
                ? 'text-orange-400'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Katalog Acara
          </button>
          <button
            type="button"
            onClick={() => onNavigate('tickets')}
            className={`text-sm font-medium transition-colors ${
              activePage === 'tickets'
                ? 'text-orange-400'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Tiket Saya
          </button>
        </nav>

        {/* Aksi kanan desktop — tombol keranjang dan badge jumlah item */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm font-medium text-slate-200 hover:border-orange-500/60 hover:text-white"
            aria-label="Buka keranjang belanja"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Keranjang</span>
            
            {/* Tampilkan badge hanya jika ada item di keranjang */}
            {cartCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1.5 text-xs font-bold text-slate-950">
                {cartCount}
              </span>
            )}
          </button>

          {/* Info profil jika sudah login, tombol masuk jika belum */}
          {user ? (
            <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-3 py-1.5">
              <UserIcon className="h-4 w-4 text-orange-400" />
              <div className="text-left leading-tight">
                <p className="text-xs font-semibold text-white">{user.name}</p>
                <p className="text-[10px] font-medium text-orange-400">
                  {user.role}
                </p>
              </div>
              <button
                type="button"
                onClick={onLogout}
                title="Keluar"
                className="ml-1 rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-red-400"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('auth')}
              className="rounded-xl bg-orange-500 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-orange-400"
            >
              Masuk
            </button>
          )}
        </div>
        
        {/* Aksi kanan mobile — keranjang ringkas dan toggle hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onOpenCart}
            className="relative rounded-lg border border-slate-700 p-2 text-slate-200"
            aria-label="Keranjang"
          >
            <ShoppingBag className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-slate-950">
                {cartCount}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="rounded-lg border border-slate-700 p-2 text-slate-200"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Dropdown navigasi mobile — otomatis tertutup setelah opsi dipilih */}
      {mobileOpen && (
         <div className="border-t border-slate-800 bg-slate-950 px-4 py-3 md:hidden">
           <div className="flex flex-col gap-2">
             <button
               type="button"
               onClick={() => {
                 onNavigate('catalog');
                 setMobileOpen(false);
               }}
               className="rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-200 hover:bg-slate-900"
             >
               Katalog Acara
             </button>
             <button
               type="button"
               onClick={() => {
                 onNavigate('tickets');
                 setMobileOpen(false);
               }}
               className="rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-200 hover:bg-slate-900"
             >
               Tiket Saya
             </button>

             {/* Tombol sesi menyesuaikan status login pengguna */}
             {user ? (
               <button
                 type="button"
                 onClick={() => {
                   onLogout();
                   setMobileOpen(false);
                 }}
                 className="rounded-lg px-3 py-2 text-left text-sm font-medium text-red-400 hover:bg-slate-900"
               >
                 Keluar ({user.name})
               </button>
             ) : (
               <button
                 type="button"
                 onClick={() => {
                   onNavigate('auth');
                   setMobileOpen(false);
                 }}
                 className="mt-1 rounded-lg bg-orange-500 px-3 py-2 text-center text-sm font-semibold text-slate-950"
               >
                 Masuk / Daftar
               </button>
             )}

           </div>
         </div>
       )}

    </header>
  );
};