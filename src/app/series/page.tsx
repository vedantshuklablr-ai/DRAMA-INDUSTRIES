'use client';

import React, { useMemo } from 'react';
import { TITLES_CATALOGUE } from '@/data/movies';
import { MovieCard } from '@/components/MovieCard';
import { Tv2, Sparkles, Layers } from 'lucide-react';

export default function SeriesPage() {
  const series = useMemo(() => {
    return TITLES_CATALOGUE.filter(item => item.type === 'WEB SERIES');
  }, []);

  return (
    <div className="min-h-screen bg-[#08090c] pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="pb-6 border-b border-[#202538] mb-8">
        <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase tracking-widest">
          <Tv2 className="w-4 h-4" />
          <span>EPISODIC DRAMAS & SAGAS</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-black text-white mt-1">
          Web Series & Shows
        </h1>
        <p className="text-xs sm:text-sm text-gray-400 mt-1">
          Multi-season sagas, serialized storylines, and premium episodic television across Marvel, Hollywood, and Indian streaming.
        </p>
      </div>

      {/* Series Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
        {series.map((item) => (
          <MovieCard key={item.id} movie={item} size="normal" />
        ))}
      </div>

    </div>
  );
}
