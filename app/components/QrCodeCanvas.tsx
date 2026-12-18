import React from 'react';

interface QrCodeCanvasProps {
  value: string;
  size?: number;
}

export const QrCodeCanvas: React.FC<QrCodeCanvasProps> = ({
  value,
  size = 160,
}) => {
  return <canvas width={size} height={size} />;
};