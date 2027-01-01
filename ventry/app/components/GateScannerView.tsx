import React, { useEffect, useRef, useState } from 'react';
import {
  QrCode,
  ShieldCheck,
  ScanLine,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  XCircle,
} from 'lucide-react';
import { toast } from 'sonner';
import { UserProfile } from '../types/ventry';
import { Alert } from './ui/alert';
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

  const validCount = logs.filter((l) => l.status === 'VALID').length;
  const rejectedCount = logs.length - validCount;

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
          {lastResult ? (
            <Alert
              variant={
                lastResult.status === 'VALID'
                  ? 'success'
                  : lastResult.status === 'USED'
                    ? 'warning'
                    : 'destructive'
              }
              className="p-5"
            >
              {lastResult.status === 'VALID' ? (
                <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-400" />
              ) : lastResult.status === 'USED' ? (
                <AlertTriangle className="h-6 w-6 shrink-0 text-amber-400" />
              ) : (
                <XCircle className="h-6 w-6 shrink-0 text-red-400" />
              )}
              <div className="space-y-1">
                <p className="text-sm font-bold">{lastResult.message}</p>
                <p className="font-mono text-xs opacity-90">{lastResult.ticketCode}</p>
                {lastResult.holderName && (
                  <p className="text-xs">
                    Pemegang: <strong>{lastResult.holderName}</strong> · {lastResult.tierName}
                  </p>
                )}
                {lastResult.eventTitle && (
                  <p className="text-[11px] opacity-80">{lastResult.eventTitle}</p>
                )}
              </div>
            </Alert>
          ) : (
            <Card>
              <CardContent className="py-10 text-center text-xs text-slate-500">
                Menunggu pemindaian kode QR tiket pertama...
              </CardContent>
            </Card>
          )}

          <div className="grid grid-cols-2 gap-3">
            <Card>
              <CardContent className="py-4 text-center">
                <p className="text-[11px] text-slate-400">Masuk Valid</p>
                <p className="text-2xl font-extrabold text-emerald-400">{validCount}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="py-4 text-center">
                <p className="text-[11px] text-slate-400">Ditolak / Ganda</p>
                <p className="text-2xl font-extrabold text-red-400">{rejectedCount}</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0">
              <CardTitle>Riwayat Scan Sesi Ini ({logs.length})</CardTitle>
              {logs.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setLogs([]);
                    setLastResult(null);
                    inputRef.current?.focus();
                  }}
                >
                  Reset Log
                </Button>
              )}
            </CardHeader>
            <CardContent className="max-h-60 space-y-2 overflow-y-auto">
              {logs.map((log, i) => (
                <div
                  key={`${log.ticketCode}-${i}`}
                  className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs"
                >
                  <div>
                    <p className="font-mono font-semibold text-white">{log.ticketCode}</p>
                    <p className="text-[11px] text-slate-400">{log.holderName || log.message}</p>
                  </div>
                  <div className="text-right">
                    <Badge
                      variant={
                        log.status === 'VALID'
                          ? 'success'
                          : log.status === 'USED'
                            ? 'warning'
                            : 'destructive'
                      }
                    >
                      {log.status}
                    </Badge>
                    <p className="mt-1 text-[10px] text-slate-500">{log.timestamp}</p>
                  </div>
                </div>
              ))}
              {logs.length === 0 && (
                <p className="py-4 text-center text-xs text-slate-500">
                  Belum ada riwayat pemindaian pada sesi ini.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};