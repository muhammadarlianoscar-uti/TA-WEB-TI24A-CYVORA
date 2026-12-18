import React, { useEffect, useRef } from 'react';
import QRCode from 'qrcode';

interface QrCodeCanvasProps {
  value: string;
  size?: number;
}

export const QrCodeCanvas: React.FC<QrCodeCanvasProps> = ({
  value,
  size = 160,
}) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!canvasRef.current || !value) return;
    QRCode.toCanvas(canvasRef.current, value, {
      width: size,
      margin: 2,
      color: { dark: '#0f172a', light: '#ffffff' },
    });
  }, [value, size]);

  return (
    <canvas
      ref={canvasRef}
      className="rounded-lg border border-slate-200 bg-white p-1"
      aria-label={`QR Code untuk tiket ${value}`}
    />
  );
};