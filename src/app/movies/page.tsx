'use client';

import React, { useState, useMemo } from 'react';
import { TITLES_CATALOGUE } from '@/data/movies';
import { MovieCard } from '@/components/MovieCard';
import { Film, Filter, Star, Sparkles } from 'lucide-react';
import { CinemaIndustry } from '@/types';

export default function MoviesPage() {
  const [selectedIndustry, setSelectedIndustry] = useState<CinemaIndustry | 'ALL'>('ALL');
  const [selectedGenre, setSelectedGenre] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'rating' | 'year' | 'title'>('rating');

  const genres = ['ALL', 'Action', 'Sci-Fi', 'Drama', 'Adventure', 'Comedy', 'Horror', 'Biography'];
  const industries: (CinemaIndustry | 'ALL')[] = ['ALL', 'MARVEL', 'HOLLYWOOD', 'BOLLYWOOD', 'TOLLYWOOD'];

  const movies = useMemo(() => {
    return TITLES_CATALOGUE.filter(item => {
      if (item.type !== 'MOVIES') return false;
      if (selectedIndustry !== 'ALL' && item.industry !== selectedIndustry) return false;
      if (selectedGenre !== 'ALL' && !item.genres.includes(selectedGenre)) return false;
      return true;
    }).sort((a, b) => {
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'year') return b.releaseYear - a.releaseYear;
      return a.title.localeCompare(b.title);
    });
  }, [selectedIndustry, selectedGenre, sortBy]);

  return (
    <div className="min-h-screen bg-[#08090c] pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-[#202538] gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase tracking-widest">
            <Film className="w-4 h-4" />
            <span>CINEMATIC VAULT</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-black text-white mt-1">
            Feature Movies
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">
            Blockbusters, historical epics, award winners, and cinematic achievements.
          </p>
        </div>

        {/* Sort Selector */}
        <div className="flex items-center gap-2 self-start">
          <span className="text-xs text-gray-400 font-semibold">Sort By:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            data-tv-focusable="true"
            className="bg-[#141724] text-white text-xs font-bold rounded-lg px-3 py-2 border border-[#252b3e] focus:border-cyan-400 focus:outline-none"
          >
            <option value="rating">Top Rated</option>
            <option value="year">Release Year</option>
            <option value="title">Alphabetical</option>
          </select>
        </div>
      </div>

      {/* Filter Row */}
      <div className="p-4 rounded-2xl bg-[#12141c] border border-[#22273a] shadow-xl space-y-3 mb-8">
        {/* Industry Filters */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 flex-shrink-0">
            Industry:
          </span>
          {industries.map((ind) => (
            <button
              key={ind}
              onClick={() => setSelectedIndustry(ind)}
              data-tv-focusable="true"
              className={`px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                selectedIndustry === ind
                  ? 'bg-cyan-500 text-black shadow-electric-glow'
                  : 'bg-[#181b26] text-gray-300 hover:text-white border border-[#272c3d]'
              }`}
            >
              {ind}
            </button>
          ))}
        </div>

        {/* Genre Filters */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 pt-2 border-t border-[#1f2434]">
          <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 flex-shrink-0">
            Genre:
          </span>
          {genres.map((g) => (
            <button
              key={g}
              onClick={() => setSelectedGenre(g)}
              data-tv-focusable="true"
              className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                selectedGenre === g
                  ? 'bg-blue-600 text-white font-bold'
                  : 'bg-[#181b26] text-gray-400 hover:text-gray-200 border border-[#272c3d]'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Movie Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} size="normal" />
        ))}
      </div>

    </div>
  );
}
