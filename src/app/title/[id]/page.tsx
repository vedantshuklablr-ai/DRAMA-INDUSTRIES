'use client';

import React, { useState, useMemo } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { TITLES_CATALOGUE } from '@/data/movies';
import { MARVEL_CATALOGUE } from '@/data/marvelCatalog';
import { usePreferences } from '@/context/PreferencesContext';
import { formatRating, formatRuntime } from '@/lib/utils';
import { OTTBadge } from '@/components/OTTBadge';
import { MovieCard } from '@/components/MovieCard';
import { 
  Play, 
  Plus, 
  Check, 
  Heart, 
  Star, 
  Calendar, 
  Clock, 
  Globe, 
  Layers, 
  Share2, 
  Tv, 
  UserCheck,
  Clapperboard,
  Film
} from 'lucide-react';
import Link from 'next/link';

export default function TitleDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const titleId = params.id as string;

  const { 
    isInWatchlist, 
    addToWatchlist, 
    removeFromWatchlist, 
    isFavorite, 
    toggleFavorite,
    isWatched,
    markWatched,
    rateTitle,
    getUserRating
  } = usePreferences();

  // Find movie in main catalogue or Marvel catalogue
  const movie = useMemo(() => {
    return (
      TITLES_CATALOGUE.find(t => t.id === titleId) ||
      MARVEL_CATALOGUE.find(t => t.id === titleId)
    );
  }, [titleId]);

  const [activeTab, setActiveTab] = useState<'overview' | 'episodes' | 'cast' | 'similar'>('overview');
  const [selectedSeasonIndex, setSelectedSeasonIndex] = useState(0);
  const [userRatingInput, setUserRatingInput] = useState<number>(0);
  const [copiedLink, setCopiedLink] = useState(false);

  if (!movie) {
    return (
      <div className="min-h-screen bg-[#08090c] pt-28 text-center text-white px-4">
        <h1 className="text-3xl font-display font-black">Title Not Found</h1>
        <p className="text-gray-400 text-sm mt-2">The requested movie or series does not exist in our catalogue.</p>
        <Link href="/browse" className="inline-block mt-6 px-6 py-2.5 rounded-xl bg-cyan-400 text-black font-bold text-xs">
          Return to Catalog
        </Link>
      </div>
    );
  }

  const inWatchlist = isInWatchlist(movie.id);
  const favorite = isFavorite(movie.id);
  const watched = isWatched(movie.id);
  const existingUserRating = getUserRating(movie.id);

  // Similar movies
  const similarMovies = (TITLES_CATALOGUE || []).filter(
    t => t.id !== movie.id && (t.industry === movie.industry || t.genres.some(g => movie.genres.includes(g)))
  ).slice(0, 5);

  const handleCopyShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#08090c] pb-24">
      
      {/* Backdrop Header Section */}
      <div className="relative w-full h-[55vh] sm:h-[65vh] min-h-[420px] overflow-hidden bg-black">
        <img
          src={movie.backdropUrl || movie.posterUrl}
          alt={movie.title}
          className="w-full h-full object-cover filter brightness-75"
        />

        {/* Cinematic Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08090c] via-[#08090c]/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08090c] via-[#08090c]/70 to-transparent w-full md:w-3/5" />
      </div>

      {/* Main Details Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-44 sm:-mt-56 relative z-20">
        
        <div className="flex flex-col md:flex-row gap-6 sm:gap-10">
          
          {/* Left Column: Poster Card & Watch CTA */}
          <div className="w-48 sm:w-64 md:w-72 flex-shrink-0 mx-auto md:mx-0">
            <div className="rounded-2xl overflow-hidden border-2 border-[#262c3f] shadow-2xl bg-[#12141c]">
              <img
                src={movie.posterUrl}
                alt={movie.title}
                className="w-full aspect-[2/3] object-cover"
              />
              <div className="p-3 space-y-2">
                <Link
                  href={`/watch/${movie.id}`}
                  data-tv-focusable="true"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-sm shadow-electric-glow transition-all hover:scale-105"
                >
                  <Play className="w-4 h-4 fill-black" />
                  <span>Watch Authorized Stream</span>
                </Link>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => inWatchlist ? removeFromWatchlist(movie.id) : addToWatchlist(movie.id)}
                    data-tv-focusable="true"
                    className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
                      inWatchlist ? 'bg-cyan-950 border-cyan-400 text-cyan-300' : 'bg-[#181a26] border-[#292f44] text-gray-300 hover:text-white'
                    }`}
                  >
                    {inWatchlist ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    <span>{inWatchlist ? 'Watchlist' : 'Add'}</span>
                  </button>

                  <button
                    onClick={() => toggleFavorite(movie.id)}
                    data-tv-focusable="true"
                    className={`py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
                      favorite ? 'bg-red-950 border-red-500 text-red-500' : 'bg-[#181a26] border-[#292f44] text-gray-300 hover:text-white'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${favorite ? 'fill-red-500' : ''}`} />
                    <span>{favorite ? 'Favorited' : 'Favorite'}</span>
                  </button>
                </div>

                {/* Watched Status Toggle */}
                <button
                  onClick={() => markWatched(movie.id, !watched)}
                  data-tv-focusable="true"
                  className={`w-full py-2 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 border transition-all ${
                    watched ? 'bg-emerald-950/80 border-emerald-500 text-emerald-400' : 'bg-[#181a26] border-[#292f44] text-gray-400 hover:text-white'
                  }`}
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>{watched ? 'Watched ✓' : 'Mark as Watched'}</span>
                </button>
              </div>
            </div>

            {/* OTT Streaming Provider List */}
            {movie.ottAvailability && movie.ottAvailability.length > 0 && (
              <div className="mt-4 p-4 rounded-xl bg-[#12141c] border border-[#222738] space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1.5">
                  <Tv className="w-3.5 h-3.5 text-cyan-400" />
                  Streaming Availability
                </span>
                <div className="flex flex-col gap-2 pt-1">
                  {movie.ottAvailability.map((ott) => (
                    <div key={ott.platform} className="flex items-center justify-between">
                      <OTTBadge item={ott} size="sm" />
                      <span className="text-[10px] text-gray-400">{ott.region}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Title Info & Tabs */}
          <div className="flex-1 space-y-6">
            
            {/* Header Title Info */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="bg-red-600 text-white text-[11px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded shadow">
                  {movie.industry}
                </span>
                <span className="bg-[#1c2030] text-gray-300 text-[11px] font-bold px-2 py-0.5 rounded border border-gray-700">
                  {movie.type}
                </span>
                {movie.marvelDetails?.universe && (
                  <span className="bg-purple-950 text-purple-300 border border-purple-800/60 text-[11px] font-bold px-2 py-0.5 rounded">
                    {movie.marvelDetails.universe}
                  </span>
                )}
                {movie.marvelDetails?.phase && (
                  <span className="bg-blue-950 text-blue-300 border border-blue-800/60 text-[11px] font-bold px-2 py-0.5 rounded">
                    {movie.marvelDetails.phase}
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
                {movie.title}
              </h1>

              {movie.tagline && (
                <p className="text-sm sm:text-base text-cyan-300 font-medium italic">
                  "{movie.tagline}"
                </p>
              )}

              {/* Metadata Badges */}
              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-gray-300 pt-1">
                <div className="flex items-center gap-1 text-amber-400 font-bold bg-black/60 px-2 py-1 rounded border border-amber-500/20">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{formatRating(movie.rating)}</span>
                  <span className="text-gray-400 text-[11px]">({movie.voteCount.toLocaleString()} votes)</span>
                </div>
                <span>•</span>
                <span>{movie.releaseYear}</span>
                <span>•</span>
                <span>{movie.type === 'MOVIES' ? formatRuntime(movie.runtime) : movie.type}</span>
                <span>•</span>
                <span className="text-cyan-400 font-semibold">{movie.languages.join(', ')}</span>
              </div>
            </div>

            {/* Synopsis */}
            <div className="p-4 rounded-xl bg-[#12141c] border border-[#222738] space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400">Synopsis</h3>
              <p className="text-sm sm:text-base text-gray-200 leading-relaxed">{movie.synopsis}</p>
            </div>

            {/* Official Trailer Video Embed */}
            {movie.trailerUrl && (
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
                  <Clapperboard className="w-4 h-4" />
                  Official Cinematic Trailer
                </h3>
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-[#252a3d] shadow-2xl bg-black">
                  <iframe
                    src={movie.trailerUrl}
                    title={`${movie.title} Trailer`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  />
                </div>
              </div>
            )}

            {/* Web Series Seasons & Episodes Selector */}
            {movie.type === 'WEB SERIES' && movie.seasons && movie.seasons.length > 0 && (
              <div className="space-y-4 pt-4 border-t border-[#202538]">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Layers className="w-5 h-5 text-cyan-400" />
                    Episodes ({movie.seasons[selectedSeasonIndex]?.title})
                  </h3>
                  
                  {movie.seasons.length > 1 && (
                    <select
                      value={selectedSeasonIndex}
                      onChange={(e) => setSelectedSeasonIndex(Number(e.target.value))}
                      className="bg-[#181a26] text-white text-xs font-bold rounded-lg px-3 py-1.5 border border-gray-700"
                    >
                      {movie.seasons.map((s, idx) => (
                        <option key={s.seasonNumber} value={idx}>{s.title}</option>
                      ))}
                    </select>
                  )}
                </div>

                <div className="space-y-3">
                  {movie.seasons[selectedSeasonIndex]?.episodes.map((ep) => (
                    <div
                      key={ep.episodeNumber}
                      className="flex flex-col sm:flex-row gap-4 p-3 rounded-xl bg-[#12141c] border border-[#222738] hover:border-cyan-400/50 transition-all group"
                    >
                      <img
                        src={ep.thumbnailUrl}
                        alt={ep.title}
                        className="w-full sm:w-40 aspect-video object-cover rounded-lg flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-sm text-white group-hover:text-cyan-400 transition-colors">
                            Episode {ep.episodeNumber}: {ep.title}
                          </h4>
                          <span className="text-xs text-gray-400">{ep.runtime}m</span>
                        </div>
                        <p className="text-xs text-gray-400 mt-1 line-clamp-2">{ep.synopsis}</p>
                        
                        <div className="mt-3">
                          <Link
                            href={`/watch/${movie.id}?ep=${ep.episodeNumber}`}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-cyan-400 hover:bg-cyan-300 text-black text-xs font-bold"
                          >
                            <Play className="w-3 h-3 fill-black" />
                            <span>Play Episode</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Cast & Crew Section */}
            <div className="space-y-4 pt-4 border-t border-[#202538]">
              <h3 className="text-base font-bold text-white">Cast & Crew</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {movie.cast.map((c) => (
                  <div key={c.name} className="p-3 rounded-xl bg-[#12141c] border border-[#202538]">
                    <p className="text-xs font-bold text-white">{c.name}</p>
                    <p className="text-[11px] text-cyan-400">{c.character}</p>
                  </div>
                ))}
              </div>
              <div className="text-xs text-gray-400">
                <strong>Director(s):</strong> {movie.directors.join(', ')}
              </div>
            </div>

            {/* Similar Titles */}
            {similarMovies.length > 0 && (
              <div className="space-y-4 pt-4 border-t border-[#202538]">
                <h3 className="text-base font-bold text-white">You May Also Like</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {similarMovies.map((sim) => (
                    <MovieCard key={sim.id} movie={sim} size="compact" />
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
