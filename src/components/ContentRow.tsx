'use client';

import React, { useRef, useState, useEffect } from 'react';
import Link from 'next/link';
import { TitleItem, WatchlistItem } from '@/types';
import { MovieCard } from './MovieCard';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ContentRowProps {
  title: string;
  items: TitleItem[];
  subtitle?: string;
  viewAllLink?: string;
  badge?: string;
  badgeColor?: string;
  showProgress?: boolean;
  continueWatchingItems?: WatchlistItem[];
  cardSize?: 'normal' | 'large' | 'compact';
}

export const ContentRow: React.FC<ContentRowProps> = ({
  title,
  items,
  subtitle,
  viewAllLink,
  badge,
  badgeColor = 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
  showProgress = false,
  continueWatchingItems = [],
  cardSize = 'normal'
}) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    if (rowRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = rowRef.current;
      setCanScrollLeft(scrollLeft > 20);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 20);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    return () => window.removeEventListener('resize', checkScroll);
  }, [items]);

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const { clientWidth } = rowRef.current;
      const scrollAmount = direction === 'left' ? -clientWidth * 0.75 : clientWidth * 0.75;
      rowRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      setTimeout(checkScroll, 350);
    }
  };

  if (!items || items.length === 0) return null;

  return (
    <section className="relative py-4 sm:py-6 group/row">
      {/* Row Header */}
      <div className="flex items-end justify-between px-4 sm:px-6 lg:px-8 mb-3">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-6 rounded-full bg-cyan-400 shadow-electric-glow" />
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl md:text-2xl font-display font-black tracking-wide text-white">
                {title}
              </h2>
              {badge && (
                <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${badgeColor}`}>
                  {badge}
                </span>
              )}
            </div>
            {subtitle && <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p>}
          </div>
        </div>

        {viewAllLink && (
          <Link
            href={viewAllLink}
            data-tv-focusable="true"
            className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 transition-colors"
          >
            <span>Explore All</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        )}
      </div>

      {/* Horizontal Carousel Container */}
      <div className="relative">
        {/* Left Scroll Button */}
        {canScrollLeft && (
          <button
            onClick={() => scroll('left')}
            data-tv-focusable="true"
            className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#08090c]/80 border border-gray-700/80 hover:border-cyan-400 text-white items-center justify-center backdrop-blur-md opacity-0 group-hover/row:opacity-100 transition-all hover:scale-110 shadow-xl"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {/* Scrollable Track */}
        <div
          ref={rowRef}
          onScroll={checkScroll}
          className="flex items-stretch gap-3 sm:gap-4 overflow-x-auto no-scrollbar px-4 sm:px-6 lg:px-8 py-2 scroll-smooth"
        >
          {items.map((movie) => {
            const cw = continueWatchingItems.find(c => c.titleId === movie.id);
            const progress = cw ? cw.progressPercent : undefined;
            return (
              <MovieCard
                key={movie.id}
                movie={movie}
                size={cardSize}
                showProgress={showProgress}
                progressPercent={progress}
              />
            );
          })}
        </div>

        {/* Right Scroll Button */}
        {canScrollRight && (
          <button
            onClick={() => scroll('right')}
            data-tv-focusable="true"
            className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#08090c]/80 border border-gray-700/80 hover:border-cyan-400 text-white items-center justify-center backdrop-blur-md opacity-0 group-hover/row:opacity-100 transition-all hover:scale-110 shadow-xl"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}
      </div>
    </section>
  );
};
