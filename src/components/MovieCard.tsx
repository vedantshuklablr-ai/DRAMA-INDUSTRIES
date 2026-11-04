'use client';

import React from 'react';
import Link from 'next/link';
import { TitleItem } from '@/types';
import { Play, Plus, Check, Heart, Star, Info } from 'lucide-react';
import { usePreferences } from '@/context/PreferencesContext';
import { formatRating } from '@/lib/utils';
import { OTTBadge } from './OTTBadge';

interface MovieCardProps {
  movie: TitleItem;
  size?: 'normal' | 'large' | 'compact';
  showProgress?: boolean;
  progressPercent?: number;
}

export const MovieCard: React.FC<MovieCardProps> = ({
  movie,
  size = 'normal',
  showProgress = false,
  progressPercent = 0
}) => {
  const { isInWatchlist, addToWatchlist, removeFromWatchlist, isFavorite, toggleFavorite } = usePreferences();
  const inWatchlist = isInWatchlist(movie.id);
  const favorite = isFavorite(movie.id);

  const getIndustryBadgeColor = (ind: string) => {
    switch (ind) {
      case 'MARVEL':
        return 'bg-red-600/90 text-white border-red-500';
      case 'HOLLYWOOD':
        return 'bg-blue-600/80 text-white border-blue-400';
      case 'BOLLYWOOD':
        return 'bg-amber-600/80 text-white border-amber-400';
      case 'TOLLYWOOD':
        return 'bg-emerald-600/80 text-white border-emerald-400';
      default:
        return 'bg-gray-700 text-gray-200 border-gray-600';
    }
  };

  const widthClass = {
    compact: 'w-[140px] sm:w-[160px]',
    normal: 'w-[170px] sm:w-[210px] md:w-[230px]',
    large: 'w-[220px] sm:w-[270px] md:w-[300px]'
  }[size];

  return (
    <div
      data-tv-focusable="true"
      tabIndex={0}
      className={`group relative flex-shrink-0 ${widthClass} rounded-xl overflow-hidden bg-[#12141c] border border-[#202538] hover:border-cyan-400/80 hover:shadow-electric-glow transition-all duration-300 transform hover:-translate-y-1.5 focus:outline-none`}
    >
      {/* Poster Image Container */}
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-[#0d0e14]">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Gradient Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08090c] via-transparent to-black/30 opacity-70 group-hover:opacity-90 transition-opacity" />

        {/* Top Badges (Industry & Rating) */}
        <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between pointer-events-none">
          <span
            className={`text-[9px] font-black tracking-wider uppercase px-2 py-0.5 rounded shadow-md border ${getIndustryBadgeColor(
              movie.industry
            )}`}
          >
            {movie.industry}
          </span>
          <div className="flex items-center gap-1 bg-black/75 backdrop-blur-md px-1.5 py-0.5 rounded text-[11px] font-bold text-amber-400 border border-amber-500/30">
            <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
            <span>{formatRating(movie.rating)}</span>
          </div>
        </div>

        {/* Continue Watching Progress Bar */}
        {showProgress && progressPercent > 0 && (
          <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gray-800">
            <div
              className="h-full bg-cyan-400 shadow-electric-glow transition-all"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        )}

        {/* Hover Action Overlay */}
        <div className="absolute inset-0 bg-[#08090c]/85 opacity-0 group-hover:opacity-100 transition-all duration-200 flex flex-col justify-end p-3 sm:p-4 backdrop-blur-[2px]">
          <h4 className="text-white font-bold text-sm line-clamp-1">{movie.title}</h4>
          
          <div className="flex items-center gap-2 text-[11px] text-gray-300 mt-1">
            <span>{movie.releaseYear}</span>
            <span>•</span>
            <span>{movie.type === 'MOVIES' ? `${movie.runtime}m` : movie.type}</span>
          </div>

          <p className="text-[11px] text-gray-400 line-clamp-2 mt-1.5">
            {movie.synopsis}
          </p>

          {/* Action Buttons */}
          <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-800">
            <div className="flex items-center gap-1.5">
              <Link
                href={`/watch/${movie.id}`}
                className="w-8 h-8 rounded-full bg-cyan-400 hover:bg-cyan-300 text-black flex items-center justify-center transition-transform hover:scale-110 shadow-electric-glow"
                title="Play Now"
              >
                <Play className="w-4 h-4 fill-black text-black ml-0.5" />
              </Link>
              <Link
                href={`/title/${movie.id}`}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                title="View Full Details"
              >
                <Info className="w-4 h-4" />
              </Link>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  inWatchlist ? removeFromWatchlist(movie.id) : addToWatchlist(movie.id);
                }}
                className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
                  inWatchlist
                    ? 'bg-cyan-950/80 border-cyan-400 text-cyan-300'
                    : 'bg-black/60 border-gray-700 text-gray-300 hover:text-white hover:border-gray-500'
                }`}
                title={inWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
              >
                {inWatchlist ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(movie.id);
                }}
                className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
                  favorite
                    ? 'bg-red-950/80 border-red-500 text-red-500'
                    : 'bg-black/60 border-gray-700 text-gray-300 hover:text-red-400 hover:border-red-400/50'
                }`}
                title={favorite ? 'Favorited' : 'Add to Favorites'}
              >
                <Heart className={`w-3.5 h-3.5 ${favorite ? 'fill-red-500' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Card Footer / Details Info */}
      <div className="p-2.5 sm:p-3">
        <div className="flex items-start justify-between gap-1">
          <Link href={`/title/${movie.id}`} className="hover:text-cyan-400 transition-colors">
            <h3 className="font-bold text-xs sm:text-sm text-gray-100 truncate line-clamp-1">{movie.title}</h3>
          </Link>
        </div>

        <div className="flex items-center justify-between text-[11px] text-gray-400 mt-1">
          <span>{movie.genres.slice(0, 2).join(', ')}</span>
          <span>{movie.releaseYear}</span>
        </div>

        {/* OTT Streaming Indicator */}
        {movie.ottAvailability && movie.ottAvailability.length > 0 && (
          <div className="mt-2 pt-2 border-t border-[#1d2133] flex items-center justify-between">
            <span className="text-[10px] text-gray-500 font-medium">Available on:</span>
            <OTTBadge item={movie.ottAvailability[0]} size="sm" />
          </div>
        )}
      </div>
    </div>
  );
};
