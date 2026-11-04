'use client';

import React, { useMemo } from 'react';
import { TITLES_CATALOGUE } from '@/data/movies';
import { MovieCard } from '@/components/MovieCard';
import { Flame, TrendingUp } from 'lucide-react';

export default function TrendingPage() {
  const trending = useMemo(() => {
    return TITLES_CATALOGUE.filter(item => item.isTrending);
  }, []);

  return (
    <div className="min-h-screen bg-[#08090c] pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="pb-6 border-b border-[#202538] mb-8">
        <div className="flex items-center gap-2 text-red-500 font-bold text-xs uppercase tracking-widest">
          <Flame className="w-4 h-4 fill-red-500" />
          <span>WHAT'S HOT ACROSS CINEMA</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-display font-black text-white mt-1">
          Trending Now
        </h1>
        <p className="text-xs sm:text-sm text-gray-400 mt-1">
          The most watched, discussed, and celebrated movies and shows across streaming today.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
        {trending.map((item) => (
          <MovieCard key={item.id} movie={item} size="normal" />
        ))}
      </div>
    </div>
  );
}
