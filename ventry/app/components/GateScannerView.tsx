import React, { useEffect, useRef, useState } from 'react';
import { QrCode, ShieldCheck, ScanLine, Loader2 } from 'lucide-react';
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
            <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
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
          </CardContent>
        </Card>
      </div>
    </section>
  );
};