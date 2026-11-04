'use client';

import React from 'react';
import { useTVMode } from '@/context/TVModeContext';
import { Tv, X } from 'lucide-react';

export const TVNavGuide: React.FC = () => {
  const { isTVMode, toggleTVMode } = useTVMode();

  if (!isTVMode) return null;

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#12141c]/95 border-2 border-cyan-400 text-cyan-200 px-5 py-2.5 rounded-full shadow-electric-glow flex items-center gap-4 text-xs sm:text-sm font-semibold animate-in fade-in slide-in-from-top-4">
      <div className="flex items-center gap-2 text-cyan-400 font-bold">
        <Tv className="w-4 h-4 animate-pulse" />
        <span>SMART TV REMOTE MODE</span>
      </div>
      <div className="hidden md:flex items-center gap-3 text-gray-300 text-xs">
        <span><kbd className="px-1.5 py-0.5 bg-black/60 rounded border border-gray-700">▲▼◄►</kbd> Navigate</span>
        <span><kbd className="px-1.5 py-0.5 bg-black/60 rounded border border-gray-700">ENTER</kbd> Select</span>
        <span><kbd className="px-1.5 py-0.5 bg-black/60 rounded border border-gray-700">BACKSPACE</kbd> Back</span>
      </div>
      <button
        onClick={toggleTVMode}
        className="ml-2 text-gray-400 hover:text-white p-1 rounded-full hover:bg-white/10"
        title="Exit TV Mode"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
