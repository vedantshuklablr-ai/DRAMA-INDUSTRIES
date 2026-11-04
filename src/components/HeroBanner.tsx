'use client';

import React from 'react';
import Link from 'next/link';
import { TitleItem } from '@/types';
import { Play, Info, Plus, Check, Star, Volume2, Shield } from 'lucide-react';
import { usePreferences } from '@/context/PreferencesContext';
import { formatRating, formatRuntime } from '@/lib/utils';
import { OTTBadge } from './OTTBadge';

interface HeroBannerProps {
  movie: TitleItem;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ movie }) => {
  const { isInWatchlist, addToWatchlist, removeFromWatchlist } = usePreferences();
  const inWatchlist = isInWatchlist(movie.id);

  return (
    <div className="relative w-full h-[70vh] sm:h-[80vh] lg:h-[85vh] min-h-[500px] overflow-hidden bg-[#08090c]">
      {/* Background Backdrop Image */}
      <div className="absolute inset-0">
        <img
          src={movie.backdropUrl || movie.posterUrl}
          alt={movie.title}
          className="w-full h-full object-cover object-center filter brightness-90 transform scale-105 transition-transform duration-1000 ease-out"
        />

        {/* Cinematic Vignette Overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08090c] via-[#08090c]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08090c] via-[#08090c]/70 to-transparent w-full md:w-3/4" />
        <div className="absolute inset-0 hero-gradient-mask" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto h-full flex flex-col justify-end pb-12 sm:pb-16 lg:pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-3 sm:space-y-4">
          
          {/* Industry & Status Badges */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-red-600 text-white text-[11px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded shadow-lg">
              {movie.industry}
            </span>
            <span className="bg-white/10 backdrop-blur-md text-cyan-300 border border-cyan-400/30 text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded">
              FEATURED PREMIERE
            </span>
            {movie.marvelDetails?.phase && (
              <span className="bg-purple-900/70 text-purple-200 border border-purple-500/40 text-[10px] font-bold px-2 py-0.5 rounded">
                {movie.marvelDetails.phase}
              </span>
            )}
          </div>

          {/* Title Typography */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-display font-black tracking-tight text-white drop-shadow-2xl leading-none">
            {movie.title}
          </h1>

          {/* Tagline */}
          {movie.tagline && (
            <p className="text-sm sm:text-base text-cyan-300/90 font-medium italic drop-shadow">
              "{movie.tagline}"
            </p>
          )}

          {/* Metadata Row */}
          <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-gray-300 font-medium">
            <div className="flex items-center gap-1 text-amber-400 font-bold bg-black/60 px-2 py-0.5 rounded border border-amber-500/20">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{formatRating(movie.rating)}</span>
              <span className="text-[10px] text-gray-400 font-normal">({movie.voteCount.toLocaleString()} votes)</span>
            </div>
            <span>•</span>
            <span>{movie.releaseYear}</span>
            <span>•</span>
            <span>{movie.type === 'MOVIES' ? formatRuntime(movie.runtime) : movie.type}</span>
            <span>•</span>
            <span className="text-cyan-400 font-semibold">{movie.genres.join(', ')}</span>
          </div>

          {/* Synopsis */}
          <p className="text-xs sm:text-sm md:text-base text-gray-300 line-clamp-3 leading-relaxed drop-shadow-md">
            {movie.synopsis}
          </p>

          {/* OTT Badges */}
          {movie.ottAvailability && movie.ottAvailability.length > 0 && (
            <div className="flex items-center gap-2 pt-1">
              <span className="text-xs text-gray-400">Stream verified on:</span>
              <div className="flex items-center gap-1.5 flex-wrap">
                {movie.ottAvailability.map((ott) => (
                  <OTTBadge key={ott.platform} item={ott} size="sm" />
                ))}
              </div>
            </div>
          )}

          {/* Action CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2 sm:pt-4">
            <Link
              href={`/watch/${movie.id}`}
              data-tv-focusable="true"
              className="flex items-center gap-2.5 px-6 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-sm sm:text-base tracking-wide shadow-electric-glow transition-all hover:scale-105"
            >
              <Play className="w-5 h-5 fill-black text-black" />
              <span>Watch Now</span>
            </Link>

            <button
              onClick={() => (inWatchlist ? removeFromWatchlist(movie.id) : addToWatchlist(movie.id))}
              data-tv-focusable="true"
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm tracking-wide border transition-all ${
                inWatchlist
                  ? 'bg-cyan-950/70 border-cyan-400 text-cyan-300 shadow-sm shadow-cyan-900/50'
                  : 'bg-black/60 hover:bg-black/80 border-gray-700 text-gray-200 hover:text-white hover:border-gray-500'
              }`}
            >
              {inWatchlist ? <Check className="w-5 h-5 text-cyan-400" /> : <Plus className="w-5 h-5" />}
              <span>{inWatchlist ? 'In Watchlist' : 'Add to Watchlist'}</span>
            </button>

            <Link
              href={`/title/${movie.id}`}
              data-tv-focusable="true"
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm tracking-wide backdrop-blur-md transition-all"
            >
              <Info className="w-5 h-5" />
              <span>Details</span>
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
};
