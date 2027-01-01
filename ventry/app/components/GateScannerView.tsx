import React, { useRef, useState } from 'react';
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
          <h1>Gate Scanner E-Ticket</h1>
        </div>
      </div>
    </section>
  );
};