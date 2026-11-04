'use client';

import React, { useMemo } from 'react';
import { useParams, notFound } from 'next/navigation';
import { TITLES_CATALOGUE } from '@/data/movies';
import { MovieCard } from '@/components/MovieCard';
import { CinemaIndustry } from '@/types';
import { Clapperboard, Star, Sparkles, Film } from 'lucide-react';

export default function IndustryPage() {
  const params = useParams();
  const slug = (params.slug as string || '').toLowerCase();

  const industryMap: Record<string, { industry: CinemaIndustry; title: string; subtitle: string; description: string; accentColor: string }> = {
    hollywood: {
      industry: 'HOLLYWOOD',
      title: 'HOLLYWOOD CINEMA',
      subtitle: 'Global Cinematic Benchmarks & Visionary Storytelling',
      description: 'Explore the works of legendary directors, monumental sci-fi sagas, deep character studies, and groundbreaking visual effects.',
      accentColor: 'from-blue-900/60 to-indigo-950/40 border-blue-500/40 text-blue-400'
    },
    bollywood: {
      industry: 'BOLLYWOOD',
      title: 'BOLLYWOOD CINEMA',
      subtitle: 'The Heart of Hindi Storytelling & Emotional Epics',
      description: 'Mass action blockbusters, socially resonant triumphs, heartwarming comedy, and high-stakes crime thrillers from India\'s premier film industry.',
      accentColor: 'from-amber-950/60 to-orange-950/40 border-amber-500/40 text-amber-400'
    },
    tollywood: {
      industry: 'TOLLYWOOD',
      title: 'TOLLYWOOD CINEMA',
      subtitle: 'Telugu Cinematic Spectacles & Pan-Indian Mythologies',
      description: 'Larger-than-life heroics, groundbreaking visual set-pieces, legendary folklore, and global award-winning epics like RRR, Baahubali and Kalki 2898 AD.',
      accentColor: 'from-emerald-950/60 to-teal-950/40 border-emerald-500/40 text-emerald-400'
    }
  };

  const currentInfo = industryMap[slug];

  const titles = useMemo(() => {
    if (!currentInfo) return [];
    return TITLES_CATALOGUE.filter(t => t.industry === currentInfo.industry);
  }, [currentInfo]);

  if (!currentInfo) {
    return (
      <div className="min-h-screen bg-[#08090c] pt-24 text-center text-white">
        <h1 className="text-2xl font-bold">Industry Not Found</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#08090c] pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Industry Spotlight Banner */}
      <div className={`relative rounded-3xl overflow-hidden bg-gradient-to-r ${currentInfo.accentColor} border p-6 sm:p-10 shadow-2xl mb-8`}>
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/60 text-white text-xs font-black tracking-widest uppercase border border-white/20">
            <Film className="w-3.5 h-3.5" />
            {currentInfo.industry} SPOTLIGHT
          </div>

          <h1 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
            {currentInfo.title}
          </h1>

          <p className="text-sm font-semibold text-gray-200">
            {currentInfo.subtitle}
          </p>

          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            {currentInfo.description}
          </p>
        </div>
      </div>

      {/* Grid of Titles */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
        {titles.map((movie) => (
          <MovieCard key={movie.id} movie={movie} size="normal" />
        ))}
      </div>

    </div>
  );
}
