import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Download } from 'lucide-react';

interface QrCodeCanvasProps {
  value: string;
  size?: number;
//   Menampilkan tombol unduh PNG jika bernilai true 
  allowDownload?: boolean;
}

export const QrCodeCanvas: React.FC<QrCodeCanvasProps> = ({
  value,
  size = 160,
  allowDownload = false,
}) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const [error, setError] = useState<string | null>(null);

 // Render ulang QR Code ke dalam elemen canvas setiap kali value atau size berubah
  useEffect(() => {
    if (!canvasRef.current || !value) return;

    setError(null);
    QRCode.toCanvas(canvasRef.current, value, {
      width: size,
      margin: 2,
      color: { dark: '#0f172a', light: '#ffffff' },
    },
    (err) => {
        if (err) setError('Gagal membuat QR Code');
      },
    );
  }, [value, size]);

//   Konversi canvas ke gambar PNG lalu picu unduhan otomatis di browser
  const handleDownload = () => {
    if (!canvasRef.current) return;
    const url = canvasRef.current.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = url;
    link.download = `${value}.png`;
    link.click();
  };

  if (error) {
    return (
      <div className="rounded-lg border border-red-500/40 bg-red-950/30 p-3 text-xs text-red-300">
        {error}
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2">
    <canvas
      ref={canvasRef}
      className="rounded-lg border border-slate-200 bg-white p-1"
      aria-label={`QR Code untuk tiket ${value}`}
    />
    {allowDownload && (
        <button
          type="button"
          onClick={handleDownload}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-700"
        >
          <Download className="h-3.5 w-3.5" />
          Unduh PNG
        </button>
      )}
    </div>
  );
};