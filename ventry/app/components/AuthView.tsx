import React from 'react';
import { UserProfile } from '../types/ventry';

// Kontrak props untuk meneruskan hasil autentikasi dan aksi batal ke komponen induk
interface AuthViewProps {
  onSuccess: (user: UserProfile, token: string) => void;
  onCancel: () => void;
}

export const AuthView: React.FC<AuthViewProps> = ({ onSuccess, onCancel }) => {
  return (
    <section className="mx-auto max-w-md animate-fade-in py-6">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-xl sm:p-8">
        <h1 className="text-2xl font-bold text-white">Masuk ke Ventry</h1>
        <p className="mt-1 text-sm text-slate-400">
          Kelola pesanan dan akses e-ticket Anda.
        </p>

        <form className="mt-6 space-y-4" />
      </div>
    </section>
  );
};