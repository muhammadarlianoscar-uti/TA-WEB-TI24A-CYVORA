import React, { useState } from 'react';
import { Music } from 'lucide-react';

const localPosters = import.meta.glob('../assets/images/*.webp', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

export function resolveEventImage(src: string): string {
  const filename = src.split('/').pop() || '';
  const matchKey = Object.keys(localPosters).find((key) =>
    key.endsWith(`/${filename}`),
  );
  return matchKey ? localPosters[matchKey] : src;
}

interface EventImageProps {
  src: string;
  alt: string;
  className?: string;
}

export const EventImage: React.FC<EventImageProps> = ({
  src,
  alt,
  className = '',
}) => {
    const [loaded, setLoaded] = useState(false);
    const [failed, setFailed] = useState(false);

    if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-slate-800 text-slate-400 ${className}`}
      >
        <Music className="h-8 w-8 mb-1 opacity-60" />
        <span className="text-xs">Poster tidak tersedia</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-slate-800 ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-slate-800" />
      )}
      <img
        src={resolveEventImage(src)}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
    />
   </div> 
  );
};