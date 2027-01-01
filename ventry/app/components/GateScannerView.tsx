import React, { useEffect, useRef, useState } from 'react';
import { QrCode, ShieldCheck, ScanLine, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { UserProfile } from '../types/ventry';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface ScanResult {
  status: 'VALID' | 'USED' | 'ERROR';
  ticketCode: string;
  message: string;
  holderName?: string;
  eventTitle?: string;
  tierName?: string;
  timestamp: string;
}

interface GateScannerViewProps {
  user: UserProfile | null;
}

export const GateScannerView: React.FC<GateScannerViewProps> = ({ user }) => {
  const [ticketCode, setTicketCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [lastResult, setLastResult] = useState<ScanResult | null>(null);
  const [logs, setLogs] = useState<ScanResult[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleScanSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = ticketCode.trim().toUpperCase();
    if (!/^VTR-[A-Z0-9]{4,12}$/.test(code)) {
      toast.error('Format kode tiket harus seperti VTR-XXXXXXXX.');
      return;
    }

    try {
      setLoading(true);
      const res = await fetch('/api/tickets/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ticketCode: code }),
      });
      const body = await res.json();
      const now = new Date().toLocaleTimeString('id-ID');

      if (!res.ok) {
        const errMessage =
          typeof body?.error === 'string'
            ? body.error
            : body?.error?.message || body?.message || 'Tiket tidak valid.';
        const isUsed = errMessage.toUpperCase().includes('SUDAH DIGUNAKAN');
        const result: ScanResult = {
          status: isUsed ? 'USED' : 'ERROR',
          ticketCode: code,
          message: errMessage,
          timestamp: now,
        };
        setLastResult(result);
        setLogs((prev) => [result, ...prev.slice(0, 19)]);
        toast.error(errMessage);
        return;
      }

      const successResult: ScanResult = {
        status: 'VALID',
        ticketCode: body.ticketCode,
        holderName: body.holderName,
        eventTitle: body.ticketTier?.event?.title,
        tierName: body.ticketTier?.name,
        message: 'Tiket VALID! Pengunjung diperbolehkan masuk.',
        timestamp: now,
      };
      setLastResult(successResult);
      setLogs((prev) => [successResult, ...prev.slice(0, 19)]);
      toast.success(`Check-in berhasil: ${body.holderName}`);
    } catch {
      toast.error('Gagal terhubung ke server validasi tiket.');
    } finally {
      setLoading(false);
      setTicketCode('');
      inputRef.current?.focus();
    }
  };

  return (
    <section className="space-y-6 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-extrabold text-white">
            <QrCode className="h-6 w-6 text-orange-400" />
            Gate Scanner E-Ticket
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Validasi satu kali kode tiket pengunjung di pintu masuk acara.
          </p>
        </div>
        <Badge variant="success">
          <ShieldCheck className="mr-1 h-3.5 w-3.5" />
          Petugas: {user?.name || 'Gate Staff'} ({user?.role || 'STAFF'})
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12" id="scanner-body">
        <Card className="lg:col-span-6">
          <CardHeader>
            <CardTitle>Input / Scan Kode Tiket</CardTitle>
            <CardDescription>
              Arahkan alat scanner QR USB atau ketik manual kode unik tiket (contoh: VTR-A1B2C3D4).
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleScanSubmit} className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="ticket-code-input">Kode E-Ticket</Label>
                <Input
                  id="ticket-code-input"
                  ref={inputRef}
                  value={ticketCode}
                  onChange={(e) => setTicketCode(e.target.value.toUpperCase())}
                  placeholder="VTR-XXXXXXXX"
                  className="font-mono text-base tracking-wider"
                  autoComplete="off"
                />
              </div>
              <Button type="submit" disabled={loading || !ticketCode.trim()} className="w-full">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ScanLine className="h-4 w-4" />}
                Validasi & Check-In
              </Button>
            </form>

            <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3 text-[11px] text-slate-400">
              <p className="font-semibold text-slate-300">Skenario Pengujian Gate:</p>
              <ul className="mt-1 list-disc space-y-0.5 pl-4">
                <li>Salin kode tiket aktif (`VTR-...`) dari halaman Tiket Saya lalu scan 1× (status hijau).</li>
                <li>Scan ulang kode yang sama untuk memverifikasi pencegahan duplikasi (status kuning).</li>
                <li>Masukkan `VTR-00000000` untuk menguji tiket tidak terdaftar (status merah).</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-5 lg:col-span-6" id="scanner-results">
        </div>
      </div>
    </section>
  );
};