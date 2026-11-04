'use client';

import React, { useState, useMemo } from 'react';
import { usePreferences } from '@/context/PreferencesContext';
import { useAuth } from '@/context/AuthContext';
import { TITLES_CATALOGUE } from '@/data/movies';
import { MARVEL_CATALOGUE } from '@/data/marvelCatalog';
import { MovieCard } from '@/components/MovieCard';
import { 
  Bookmark, 
  Heart, 
  CheckCircle, 
  Clock, 
  Star, 
  BarChart3, 
  Play, 
  Trash2,
  Film,
  Sparkles
} from 'lucide-react';
import Link from 'next/link';
import { formatRuntime } from '@/lib/utils';

export default function WatchlistPage() {
  const { user } = useAuth();
  const { 
    watchlist, 
    favorites, 
    continueWatching, 
    removeFromWatchlist,
    rateTitle
  } = usePreferences();

  const [activeTab, setActiveTab] = useState<'watchlist' | 'favorites' | 'watched' | 'continue' | 'stats'>('watchlist');

  // Combined title dictionary
  const allTitles = useMemo(() => {
    const map = new Map<string, any>();
    TITLES_CATALOGUE.forEach(t => map.set(t.id, t));
    MARVEL_CATALOGUE.forEach(t => map.set(t.id, t));
    return map;
  }, []);

  const watchlistTitles = useMemo(() => {
    return watchlist.filter(w => !w.watched).map(w => ({
      item: allTitles.get(w.titleId),
      data: w
    })).filter(x => Boolean(x.item));
  }, [watchlist, allTitles]);

  const watchedTitles = useMemo(() => {
    return watchlist.filter(w => w.watched).map(w => ({
      item: allTitles.get(w.titleId),
      data: w
    })).filter(x => Boolean(x.item));
  }, [watchlist, allTitles]);

  const favoriteTitles = useMemo(() => {
    return favorites.map(id => allTitles.get(id)).filter(Boolean);
  }, [favorites, allTitles]);

  const continueTitles = useMemo(() => {
    return continueWatching.map(w => ({
      item: allTitles.get(w.titleId),
      data: w
    })).filter(x => Boolean(x.item));
  }, [continueWatching, allTitles]);

  // Viewing statistics calculations
  const stats = useMemo(() => {
    let totalMinutes = 0;
    const industryCounts: Record<string, number> = { MARVEL: 0, HOLLYWOOD: 0, BOLLYWOOD: 0, TOLLYWOOD: 0 };
    
    watchedTitles.forEach(({ item }) => {
      totalMinutes += item.runtime || 120;
      if (item.industry && industryCounts[item.industry] !== undefined) {
        industryCounts[item.industry]++;
      }
    });

    continueTitles.forEach(({ item, data }) => {
      const watchedSecs = data.progressSeconds || 0;
      totalMinutes += Math.round(watchedSecs / 60);
    });

    const totalHours = (totalMinutes / 60).toFixed(1);

    return {
      totalTitlesWatched: watchedTitles.length,
      totalHours,
      totalWatchlist: watchlistTitles.length,
      industryCounts
    };
  }, [watchedTitles, continueTitles, watchlistTitles]);

  return (
    <div className="min-h-screen bg-[#08090c] pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between pb-6 border-b border-[#202538] gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase tracking-widest">
            <Bookmark className="w-4 h-4" />
            <span>PERSONAL CINEMA LIBRARY</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-black text-white mt-1">
            My Watchlist & Library
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">
            Track your queued films, favorites, watched milestones, and viewing statistics.
          </p>
        </div>

        {/* User stats preview pill */}
        <div className="flex items-center gap-3 bg-[#12141c] border border-[#232738] px-4 py-2 rounded-xl text-xs self-start">
          <div>
            <span className="text-gray-400">Total Watched:</span>{' '}
            <strong className="text-white">{stats.totalTitlesWatched} titles</strong>
          </div>
          <div className="w-[1px] h-4 bg-gray-700" />
          <div>
            <span className="text-gray-400">Time:</span>{' '}
            <strong className="text-cyan-400">{stats.totalHours} hrs</strong>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-[#1f2434] pb-3 mb-8 overflow-x-auto no-scrollbar">
        {[
          { id: 'watchlist', label: 'Watchlist', icon: Bookmark, count: watchlistTitles.length },
          { id: 'continue', label: 'Continue Watching', icon: Clock, count: continueTitles.length },
          { id: 'favorites', label: 'Favorites', icon: Heart, count: favoriteTitles.length },
          { id: 'watched', label: 'Watched', icon: CheckCircle, count: watchedTitles.length },
          { id: 'stats', label: 'Viewing Analytics', icon: BarChart3 }
        ].map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              data-tv-focusable="true"
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-cyan-500 text-black shadow-electric-glow'
                  : 'bg-[#141724] text-gray-400 hover:text-white border border-[#23283a]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
              {tab.count !== undefined && (
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? 'bg-black/40 text-black' : 'bg-gray-800 text-gray-300'}`}>
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Tab: Watchlist */}
      {activeTab === 'watchlist' && (
        <div>
          {watchlistTitles.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
              {watchlistTitles.map(({ item }) => (
                <MovieCard key={item.id} movie={item} size="normal" />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center bg-[#12141c] rounded-3xl border border-gray-800 p-8 space-y-3">
              <Bookmark className="w-12 h-12 text-gray-600 mx-auto" />
              <h3 className="text-lg font-bold text-white">Your watchlist is empty</h3>
              <p className="text-xs text-gray-400 max-w-sm mx-auto">
                Explore our catalog or ask JAVA AI to add movies and web series to your watchlist!
              </p>
              <Link href="/browse" className="inline-block mt-2 px-6 py-2.5 rounded-xl bg-cyan-400 text-black font-bold text-xs">
                Browse Titles
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Tab: Continue Watching */}
      {activeTab === 'continue' && (
        <div>
          {continueTitles.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
              {continueTitles.map(({ item, data }) => (
                <MovieCard
                  key={item.id}
                  movie={item}
                  size="normal"
                  showProgress={true}
                  progressPercent={data.progressPercent}
                />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center bg-[#12141c] rounded-3xl border border-gray-800 p-8 space-y-3">
              <Clock className="w-12 h-12 text-gray-600 mx-auto" />
              <h3 className="text-lg font-bold text-white">No active viewing sessions</h3>
              <p className="text-xs text-gray-400 max-w-sm mx-auto">
                When you pause any authorized stream, it will appear here so you can resume anytime.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Tab: Favorites */}
      {activeTab === 'favorites' && (
        <div>
          {favoriteTitles.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
              {favoriteTitles.map((item) => (
                <MovieCard key={item.id} movie={item} size="normal" />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center bg-[#12141c] rounded-3xl border border-gray-800 p-8 space-y-3">
              <Heart className="w-12 h-12 text-gray-600 mx-auto" />
              <h3 className="text-lg font-bold text-white">No favorite titles yet</h3>
              <p className="text-xs text-gray-400 max-w-sm mx-auto">
                Click the heart icon on any title card to pin it to your favorites.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Tab: Watched */}
      {activeTab === 'watched' && (
        <div>
          {watchedTitles.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
              {watchedTitles.map(({ item, data }) => (
                <div key={item.id} className="relative">
                  <MovieCard movie={item} size="normal" />
                  {data.userRating && (
                    <div className="absolute top-2 right-2 bg-black/80 px-2 py-0.5 rounded text-[11px] font-bold text-amber-400 border border-amber-500/30 flex items-center gap-1">
                      <Star className="w-3 h-3 fill-amber-400" />
                      <span>{data.userRating}/5</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center bg-[#12141c] rounded-3xl border border-gray-800 p-8 space-y-3">
              <CheckCircle className="w-12 h-12 text-gray-600 mx-auto" />
              <h3 className="text-lg font-bold text-white">No watched titles recorded</h3>
              <p className="text-xs text-gray-400 max-w-sm mx-auto">
                Mark movies as watched on their detail page to track your total film milestones!
              </p>
            </div>
          )}
        </div>
      )}

      {/* Tab: Viewing Statistics & Analytics */}
      {activeTab === 'stats' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-6 rounded-2xl bg-[#12141c] border border-[#222738] space-y-2">
              <span className="text-xs text-gray-400 font-semibold uppercase">Total Watch Time</span>
              <p className="text-3xl font-display font-black text-cyan-400">{stats.totalHours} <span className="text-base text-gray-400 font-normal">Hours</span></p>
              <p className="text-[11px] text-gray-500">Accumulated across movies, episodes, and documentaries.</p>
            </div>

            <div className="p-6 rounded-2xl bg-[#12141c] border border-[#222738] space-y-2">
              <span className="text-xs text-gray-400 font-semibold uppercase">Completed Titles</span>
              <p className="text-3xl font-display font-black text-white">{stats.totalTitlesWatched}</p>
              <p className="text-[11px] text-gray-500">Movies & series completed.</p>
            </div>

            <div className="p-6 rounded-2xl bg-[#12141c] border border-[#222738] space-y-2">
              <span className="text-xs text-gray-400 font-semibold uppercase">Queued in Watchlist</span>
              <p className="text-3xl font-display font-black text-purple-400">{stats.totalWatchlist}</p>
              <p className="text-[11px] text-gray-500">Titles waiting in queue.</p>
            </div>
          </div>

          {/* Industry breakdown cards */}
          <div className="p-6 rounded-2xl bg-[#12141c] border border-[#222738] space-y-4">
            <h3 className="text-base font-bold text-white">Cinema Industry Distribution</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {Object.entries(stats.industryCounts).map(([ind, count]) => (
                <div key={ind} className="p-4 rounded-xl bg-[#171a26] border border-[#262c3f]">
                  <span className="text-xs font-bold text-gray-400">{ind}</span>
                  <p className="text-2xl font-black text-white mt-1">{count} <span className="text-xs font-normal text-gray-500">watched</span></p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
