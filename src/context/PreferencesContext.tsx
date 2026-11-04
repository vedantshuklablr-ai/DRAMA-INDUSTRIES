'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { WatchlistItem, CinemaIndustry, ContentType } from '@/types';

interface PreferencesContextType {
  watchlist: WatchlistItem[];
  favorites: string[]; // title IDs
  continueWatching: WatchlistItem[];
  addToWatchlist: (titleId: string) => void;
  removeFromWatchlist: (titleId: string) => void;
  isInWatchlist: (titleId: string) => boolean;
  toggleFavorite: (titleId: string) => void;
  isFavorite: (titleId: string) => boolean;
  markWatched: (titleId: string, watched: boolean) => void;
  isWatched: (titleId: string) => boolean;
  updateProgress: (titleId: string, seconds: number, percent: number) => void;
  rateTitle: (titleId: string, rating: number, review?: string) => void;
  getUserRating: (titleId: string) => number | undefined;
  activeIndustryFilter: CinemaIndustry | 'ALL';
  setActiveIndustryFilter: (industry: CinemaIndustry | 'ALL') => void;
  activeTypeFilter: ContentType | 'ALL';
  setActiveTypeFilter: (type: ContentType | 'ALL') => void;
}

const PreferencesContext = createContext<PreferencesContextType | undefined>(undefined);

const WATCHLIST_STORAGE_KEY = 'drama_user_watchlist';
const FAVORITES_STORAGE_KEY = 'drama_user_favorites';

export const PreferencesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [activeIndustryFilter, setActiveIndustryFilter] = useState<CinemaIndustry | 'ALL'>('ALL');
  const [activeTypeFilter, setActiveTypeFilter] = useState<ContentType | 'ALL'>('ALL');

  useEffect(() => {
    try {
      const storedWatchlist = localStorage.getItem(WATCHLIST_STORAGE_KEY);
      if (storedWatchlist) {
        setWatchlist(JSON.parse(storedWatchlist));
      } else {
        // Pre-populate with a couple of top picks for immediate experience
        const defaultWatchlist: WatchlistItem[] = [
          { titleId: 'mcu-avengers-endgame', addedAt: new Date().toISOString(), watched: false, progressPercent: 45, progressSeconds: 4800 },
          { titleId: 'tollywood-rrr', addedAt: new Date().toISOString(), watched: true, userRating: 5 },
          { titleId: 'hollywood-oppenheimer', addedAt: new Date().toISOString(), watched: false, progressPercent: 15, progressSeconds: 1600 }
        ];
        setWatchlist(defaultWatchlist);
        localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(defaultWatchlist));
      }

      const storedFavorites = localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (storedFavorites) {
        setFavorites(JSON.parse(storedFavorites));
      } else {
        setFavorites(['mcu-avengers-endgame', 'tollywood-rrr', 'hollywood-interstellar']);
      }
    } catch (e) {
      console.warn('Failed to parse preferences from localStorage:', e);
    }
  }, []);

  const saveWatchlist = (items: WatchlistItem[]) => {
    setWatchlist(items);
    localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(items));
  };

  const saveFavorites = (items: string[]) => {
    setFavorites(items);
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(items));
  };

  const addToWatchlist = (titleId: string) => {
    if (watchlist.some(item => item.titleId === titleId)) return;
    const updated = [
      ...watchlist,
      { titleId, addedAt: new Date().toISOString(), watched: false }
    ];
    saveWatchlist(updated);
  };

  const removeFromWatchlist = (titleId: string) => {
    const updated = watchlist.filter(item => item.titleId !== titleId);
    saveWatchlist(updated);
  };

  const isInWatchlist = (titleId: string): boolean => {
    return watchlist.some(item => item.titleId === titleId);
  };

  const toggleFavorite = (titleId: string) => {
    if (favorites.includes(titleId)) {
      saveFavorites(favorites.filter(id => id !== titleId));
    } else {
      saveFavorites([...favorites, titleId]);
    }
  };

  const isFavorite = (titleId: string): boolean => {
    return favorites.includes(titleId);
  };

  const markWatched = (titleId: string, watched: boolean) => {
    const existing = watchlist.find(item => item.titleId === titleId);
    if (existing) {
      const updated = watchlist.map(item =>
        item.titleId === titleId
          ? { ...item, watched, watchedAt: watched ? new Date().toISOString() : undefined }
          : item
      );
      saveWatchlist(updated);
    } else {
      const updated = [
        ...watchlist,
        { titleId, addedAt: new Date().toISOString(), watched, watchedAt: watched ? new Date().toISOString() : undefined }
      ];
      saveWatchlist(updated);
    }
  };

  const isWatched = (titleId: string): boolean => {
    const item = watchlist.find(w => w.titleId === titleId);
    return Boolean(item?.watched);
  };

  const updateProgress = (titleId: string, seconds: number, percent: number) => {
    const existing = watchlist.find(item => item.titleId === titleId);
    if (existing) {
      const updated = watchlist.map(item =>
        item.titleId === titleId
          ? { ...item, progressSeconds: seconds, progressPercent: Math.min(100, Math.round(percent)) }
          : item
      );
      saveWatchlist(updated);
    } else {
      const updated = [
        ...watchlist,
        {
          titleId,
          addedAt: new Date().toISOString(),
          watched: false,
          progressSeconds: seconds,
          progressPercent: Math.min(100, Math.round(percent))
        }
      ];
      saveWatchlist(updated);
    }
  };

  const rateTitle = (titleId: string, rating: number, review?: string) => {
    const existing = watchlist.find(item => item.titleId === titleId);
    if (existing) {
      const updated = watchlist.map(item =>
        item.titleId === titleId
          ? { ...item, userRating: rating, userReview: review }
          : item
      );
      saveWatchlist(updated);
    } else {
      const updated = [
        ...watchlist,
        {
          titleId,
          addedAt: new Date().toISOString(),
          watched: true,
          userRating: rating,
          userReview: review
        }
      ];
      saveWatchlist(updated);
    }
  };

  const getUserRating = (titleId: string): number | undefined => {
    return watchlist.find(w => w.titleId === titleId)?.userRating;
  };

  const continueWatching = watchlist.filter(
    item => (item.progressPercent && item.progressPercent > 0 && item.progressPercent < 95)
  );

  return (
    <PreferencesContext.Provider
      value={{
        watchlist,
        favorites,
        continueWatching,
        addToWatchlist,
        removeFromWatchlist,
        isInWatchlist,
        toggleFavorite,
        isFavorite,
        markWatched,
        isWatched,
        updateProgress,
        rateTitle,
        getUserRating,
        activeIndustryFilter,
        setActiveIndustryFilter,
        activeTypeFilter,
        setActiveTypeFilter
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
};

export const usePreferences = () => {
  const context = useContext(PreferencesContext);
  if (!context) {
    throw new Error('usePreferences must be used within a PreferencesProvider');
  }
  return context;
};
