import React, { useState } from 'react';
import { EventItem } from '../types/ventry';

// Kontrak props untuk menerima data daftar acara, status pemuatan, dan callback aksi dari induk
interface CatalogViewProps {
  events: EventItem[];
  loading: boolean;
  error: string | null;
  onSelectEvent: (event: EventItem) => void;
  onRetry: () => void;
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  events,
  loading,
  error,
  onSelectEvent,
  onRetry,
}) => {
  // State lokal untuk menampung kata kunci pencarian dan filter kategori aktif
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  return <section className="space-y-10 animate-fade-in" />;
};