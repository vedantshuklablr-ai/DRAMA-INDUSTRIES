'use client';

import React from 'react';
import { OTTAvailability } from '@/types';

interface OTTBadgeProps {
  item: OTTAvailability;
  size?: 'sm' | 'md' | 'lg';
}

export const OTTBadge: React.FC<OTTBadgeProps> = ({ item, size = 'md' }) => {
  const getBadgeStyle = (platform: string) => {
    switch (platform) {
      case 'Netflix':
        return 'bg-[#E50914] text-white hover:bg-[#b80710] shadow-red-900/50';
      case 'Amazon Prime Video':
        return 'bg-[#00A8E1] text-white hover:bg-[#008dbd] shadow-cyan-900/50';
      case 'JioHotstar':
        return 'bg-gradient-to-r from-blue-700 to-indigo-900 text-white hover:opacity-90 shadow-indigo-950/50';
      case 'ZEE5':
        return 'bg-gradient-to-r from-purple-700 to-pink-600 text-white hover:opacity-90 shadow-purple-950/50';
      case 'Sony LIV':
        return 'bg-gradient-to-r from-blue-900 via-indigo-800 to-amber-600 text-white hover:opacity-90';
      case 'Apple TV+':
        return 'bg-neutral-800 text-white hover:bg-neutral-700';
      default:
        return 'bg-gray-800 text-gray-200 hover:bg-gray-700';
    }
  };

  const sizeClass = {
    sm: 'text-[10px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
    lg: 'text-sm px-3.5 py-1.5'
  }[size];

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      data-tv-focusable="true"
      className={`inline-flex items-center gap-1.5 rounded-md font-bold tracking-tight shadow-md transition-all duration-200 hover:scale-105 ${getBadgeStyle(
        item.platform
      )} ${sizeClass}`}
      title={`Stream on ${item.platform} (${item.region})`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
      <span>{item.platform}</span>
      {item.type === 'rent' && (
        <span className="text-[9px] uppercase font-black bg-black/40 px-1 rounded ml-1">Rent</span>
      )}
    </a>
  );
};
