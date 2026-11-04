'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { TITLES_CATALOGUE } from '@/data/movies';
import { MARVEL_CATALOGUE } from '@/data/marvelCatalog';
import { MovieCard } from '@/components/MovieCard';
import { Search, Filter, X, Sparkles, Clapperboard, Tv } from 'lucide-react';
import { CinemaIndustry, ContentType, OTTPlatform, TitleItem } from '@/types';

function SearchComponent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [selectedIndustry, setSelectedIndustry] = useState<CinemaIndustry | 'ALL'>('ALL');
  const [selectedType, setSelectedType] = useState<ContentType | 'ALL'>('ALL');
  const [selectedPlatform, setSelectedPlatform] = useState<OTTPlatform | 'ALL'>('ALL');

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
    }
  }, [initialQuery]);

  // Combined searchable catalogue
  const allAvailableTitles = useMemo(() => {
    const map = new Map<string, TitleItem>();
    TITLES_CATALOGUE.forEach(t => map.set(t.id, t));
    MARVEL_CATALOGUE.forEach(t => map.set(t.id, t));
    return Array.from(map.values());
  }, []);

  const results = useMemo(() => {
    return allAvailableTitles.filter((item) => {
      // Query filter
      if (query.trim()) {
        const q = query.toLowerCase();
        const inTitle = item.title.toLowerCase().includes(q);
        const inSynopsis = item.synopsis.toLowerCase().includes(q);
        const inCast = item.cast.some(c => c.name.toLowerCase().includes(q) || c.character.toLowerCase().includes(q));
        const inDirectors = item.directors.some(d => d.toLowerCase().includes(q));
        const inGenres = item.genres.some(g => g.toLowerCase().includes(q));
        const inLanguages = item.languages.some(l => l.toLowerCase().includes(q));

        if (!inTitle && !inSynopsis && !inCast && !inDirectors && !inGenres && !inLanguages) {
          return false;
        }
      }

      // Industry filter
      if (selectedIndustry !== 'ALL' && item.industry !== selectedIndustry) return false;

      // Type filter
      if (selectedType !== 'ALL' && item.type !== selectedType) return false;

      // OTT filter
      if (selectedPlatform !== 'ALL') {
        const hasPlatform = item.ottAvailability?.some(o => o.platform === selectedPlatform);
        if (!hasPlatform) return false;
      }

      return true;
    });
  }, [query, selectedIndustry, selectedType, selectedPlatform, allAvailableTitles]);

  const industries: (CinemaIndustry | 'ALL')[] = ['ALL', 'MARVEL', 'HOLLYWOOD', 'BOLLYWOOD', 'TOLLYWOOD'];
  const types: (ContentType | 'ALL')[] = ['ALL', 'MOVIES', 'WEB SERIES', 'DOCUMENTARY'];
  const platforms: (OTTPlatform | 'ALL')[] = [
    'ALL', 'Netflix', 'Amazon Prime Video', 'JioHotstar', 'ZEE5', 'Sony LIV'
  ];

  return (
    <div className="min-h-screen bg-[#08090c] pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Search Input Bar */}
      <div className="max-w-3xl mx-auto mb-8">
        <div className="relative">
          <input
            type="text"
            placeholder="Search by title, actor, director, genre, or keyword..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            data-tv-focusable="true"
            className="w-full bg-[#12141c] text-white text-sm sm:text-base rounded-2xl pl-12 pr-12 py-4 border-2 border-[#232738] focus:border-cyan-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/20 shadow-2xl transition-all"
          />
          <Search className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-full hover:bg-white/10 text-gray-400 hover:text-white absolute right-4 top-1/2 -translate-y-1/2"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>

      {/* Filter Options */}
      <div className="p-4 rounded-2xl bg-[#12141c] border border-[#22273a] shadow-xl space-y-3 mb-8">
        
        {/* Industry */}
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

        {/* Format */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 pt-2 border-t border-[#1f2434]">
          <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 flex-shrink-0">
            Format:
          </span>
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setSelectedType(t)}
              data-tv-focusable="true"
              className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                selectedType === t
                  ? 'bg-blue-600 text-white font-bold'
                  : 'bg-[#181b26] text-gray-400 hover:text-gray-200 border border-[#272c3d]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* OTT Streaming Platform */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 pt-2 border-t border-[#1f2434]">
          <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 flex-shrink-0 flex items-center gap-1">
            <Tv className="w-3.5 h-3.5 text-cyan-400" />
            OTT Platform:
          </span>
          {platforms.map((p) => (
            <button
              key={p}
              onClick={() => setSelectedPlatform(p)}
              data-tv-focusable="true"
              className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                selectedPlatform === p
                  ? 'bg-purple-600 text-white font-bold'
                  : 'bg-[#181b26] text-gray-400 hover:text-gray-200 border border-[#272c3d]'
              }`}
            >
              {p}
            </button>
          ))}
        </div>

      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">
          {query ? `Search Results for "${query}"` : 'Explore Full Catalogue'}
        </h2>
        <span className="text-xs text-gray-400 bg-[#161824] px-3 py-1 rounded-full border border-gray-800">
          {results.length} titles found
        </span>
      </div>

      {/* Results Grid */}
      {results.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {results.map((movie) => (
            <MovieCard key={movie.id} movie={movie} size="normal" />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center bg-[#12141c] rounded-3xl border border-gray-800 p-8 space-y-3">
          <Clapperboard className="w-12 h-12 text-gray-600 mx-auto" />
          <h3 className="text-lg font-bold text-white">No matching titles found</h3>
          <p className="text-xs text-gray-400 max-w-sm mx-auto">
            Try checking for spelling errors, clearing your active industry/OTT filters, or asking JAVA AI for recommendations!
          </p>
        </div>
      )}

    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#08090c] pt-24 text-center text-white">Loading Search...</div>}>
      <SearchComponent />
    </Suspense>
  );
}
