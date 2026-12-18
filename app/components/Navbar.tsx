import React from 'react';
import { Ticket } from 'lucide-react';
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
}) => {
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
      </div>
    </header>
  );
};