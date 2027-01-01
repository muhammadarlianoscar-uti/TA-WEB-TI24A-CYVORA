import React, { useRef, useState } from 'react';
import { QrCode } from 'lucide-react';
import { UserProfile } from '../types/ventry';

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
      </div>
    </section>
  );
};