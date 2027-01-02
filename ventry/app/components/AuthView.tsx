import React, { useState } from 'react';
import {
  AlertCircle,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  User,
} from 'lucide-react';
import { UserProfile } from '../types/ventry';
import { ventryApi } from '../lib/api';

// Kontrak props untuk meneruskan hasil autentikasi dan aksi batal ke komponen induk
interface AuthViewProps {
  onSuccess: (user: UserProfile, token: string) => void;
  onCancel: () => void;
}

export const AuthView: React.FC<AuthViewProps> = ({ onSuccess, onCancel }) => {
  // State untuk menentukan tab aktif antara mode login atau registrasi
  const [mode, setMode] = useState<'login' | 'register'>('login');

  // State terkontrol untuk data tambahan khusus mode registrasi
  const [name, setName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // State terkontrol untuk menampung kredensial login pengguna
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // State untuk mengatur apakah teks password ditampilkan atau disembunyikan
  const [showPassword, setShowPassword] = useState(false);

  // State untuk menyimpan pesan error validasi atau autentikasi yang akan ditampilkan ke pengguna
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // State penanda proses request autentikasi sedang berlangsung
  const [submitting, setSubmitting] = useState(false);

  // Memvalidasi input form di sisi klien sebelum data dikirim ke API; mengembalikan pesan error atau null jika valid
  const validateForm = (): string | null => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return 'Masukkan alamat email yang valid.';
    }
    if (password.length < 6) {
      return 'Password minimal terdiri dari 6 karakter.';
    }
    if (mode === 'register') {
      if (name.trim().length < 2) return 'Nama lengkap wajib diisi.';
      if (password !== confirmPassword)
        return 'Konfirmasi password tidak cocok.';
    }
    return null;
  };

  // Memproses submit form: validasi input, panggil API login atau register, lalu teruskan user & token ke induk
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateForm();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    try {
      setSubmitting(true);
      setErrorMsg(null);
      let result: { user: UserProfile; token: string };

      if (mode === 'login') {
        result = await ventryApi.login(email.trim(), password);
      } else {
        // Endpoint register dipanggil langsung lewat proxy /api agar file app/lib/api.ts tidak perlu diubah
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            password,
          }),
        });
        if (!res.ok) {
          const errBody = await res.json().catch(() => null);
          throw new Error(errBody?.error?.message || 'Registrasi gagal.');
        }
        result = await res.json();
      }

      onSuccess(result.user, result.token);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Autentikasi gagal.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-md animate-fade-in py-6">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-xl sm:p-8">
        <h1 className="text-2xl font-bold text-white">Masuk ke Ventry</h1>
        <p className="mt-1 text-sm text-slate-400">
          Kelola pesanan dan akses e-ticket Anda.
        </p>

        {/* Tab switcher untuk berpindah antara mode masuk dan daftar akun */}
        <div className="mt-5 grid grid-cols-2 rounded-xl bg-slate-950 p-1">
          {(['login', 'register'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setMode(tab)}
              className={`rounded-lg py-2 text-xs font-semibold transition ${
                mode === tab
                  ? 'bg-orange-500 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab === 'login' ? 'Masuk' : 'Daftar Akun'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {/* Field Nama Lengkap hanya dirender saat mode registrasi aktif */}
          {mode === 'register' && (
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Nama Lengkap
              </label>
              <div className="relative">
                <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama sesuai identitas"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 py-2 pl-10 pr-3 text-sm text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* Field input email */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 py-2 pl-10 pr-3 text-sm text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Field input password */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimal 6 karakter"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 py-2 pl-10 pr-10 text-sm text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none"
              />
              {/* Tombol toggle visibilitas; pakai type="button" agar klik tidak memicu submit form */}
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-2.5 text-slate-400 hover:text-white"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {/* Field Konfirmasi Password hanya dirender saat mode registrasi aktif */}
          {mode === 'register' && (
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Konfirmasi Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Ulangi password"
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-orange-500 focus:outline-none"
              />
            </div>
          )}

          {/* Menampilkan pesan error validasi atau kegagalan autentikasi dari API */}
          {errorMsg && (
            <div className="flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-950/40 px-3 py-2.5 text-xs text-red-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Tombol submit dengan indikator spinner dan nonaktif sementara selama request berlangsung */}
          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 py-2.5 text-sm font-semibold text-slate-950 hover:bg-orange-400 disabled:opacity-60"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {mode === 'login' ? 'Masuk Sekarang' : 'Buat Akun Baru'}
          </button>

          {/* Tombol sekunder untuk membatalkan proses login dan kembali ke halaman katalog */}
          <button
            type="button"
            onClick={onCancel}
            className="w-full py-1 text-center text-xs text-slate-400 hover:text-white"
          >
            Kembali ke Katalog
          </button>

          {/* Informasi akun seed untuk mempermudah pengujian lokal peran Admin dan Staff */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-[11px] text-slate-400">
            <p className="font-semibold text-slate-300">
              Akun pengujian lokal (seed):
            </p>
            <p>Admin: admin@ventry.id / password123</p>
            <p>Staff Gate: staff@ventry.id / password123</p>
          </div>
        </form>
      </div>
    </section>
  );
};
