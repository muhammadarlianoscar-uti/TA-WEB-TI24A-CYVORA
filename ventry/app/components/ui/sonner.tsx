import React from 'react';
import { Toaster as SonnerToaster } from 'sonner';

export const Toaster: React.FC = () => (
  <SonnerToaster
    theme="dark"
    position="bottom-right"
    richColors
    toastOptions={{
      style: {
        background: '#0f172a',
        border: '1px solid #1e293b',
        color: '#f8fafc',
      },
    }}
  />
);
