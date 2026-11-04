'use client';

import React, { useState, useMemo } from 'react';
import { TITLES_CATALOGUE } from '@/data/movies';
import { HeroBanner } from '@/components/HeroBanner';
import { ContentRow } from '@/components/ContentRow';
import { usePreferences } from '@/context/PreferencesContext';
import { useAuth } from '@/context/AuthContext';
import { CinemaIndustry, ContentType, TitleItem } from '@/types';
import { 
  Sparkles, 
  Flame, 
  Film, 
  Tv2, 
  FileText, 
  Shield, 
  Star, 
  Clock, 
  Compass, 
  Filter,
  Check
} from 'lucide-react';
import Link from 'next/link';

export default function BrowsePage() {
  const { user } = useAuth();
  const { continueWatching, activeIndustryFilter, setActiveIndustryFilter, activeTypeFilter, setActiveTypeFilter } = usePreferences();

  // Featured title for hero banner
  const featuredTitle = useMemo(() => {
    return TITLES_CATALOGUE.find(t => t.id === 'mcu-avengers-endgame') || TITLES_CATALOGUE[0];
  }, []);

  // Filter helper based on active filters
  const filterTitles = (titles: TitleItem[]) => {
    return titles.filter(item => {
      const matchIndustry = activeIndustryFilter === 'ALL' || item.industry === activeIndustryFilter;
      const matchType = activeTypeFilter === 'ALL' || item.type === activeTypeFilter;
      return matchIndustry && matchType;
    });
  };

  // 14 Content Sections
  const trendingNow = useMemo(() => {
    return filterTitles(TITLES_CATALOGUE.filter(t => t.isTrending));
  }, [activeIndustryFilter, activeTypeFilter]);

  const popularMovies = useMemo(() => {
    return filterTitles(TITLES_CATALOGUE.filter(t => t.type === 'MOVIES'));
  }, [activeIndustryFilter, activeTypeFilter]);

  const popularWebSeries = useMemo(() => {
    return filterTitles(TITLES_CATALOGUE.filter(t => t.type === 'WEB SERIES'));
  }, [activeIndustryFilter, activeTypeFilter]);

  const documentaryPicks = useMemo(() => {
    return filterTitles(TITLES_CATALOGUE.filter(t => t.type === 'DOCUMENTARY'));
  }, [activeIndustryFilter, activeTypeFilter]);

  const recentlyAdded = useMemo(() => {
    return filterTitles(TITLES_CATALOGUE.filter(t => t.isRecentlyAdded || t.releaseYear >= 2023));
  }, [activeIndustryFilter, activeTypeFilter]);

  const topRated = useMemo(() => {
    return filterTitles(TITLES_CATALOGUE.filter(t => t.rating >= 8.5));
  }, [activeIndustryFilter, activeTypeFilter]);

  const marvelCollection = useMemo(() => {
    return TITLES_CATALOGUE.filter(t => t.industry === 'MARVEL');
  }, []);

  const hollywoodHits = useMemo(() => {
    return TITLES_CATALOGUE.filter(t => t.industry === 'HOLLYWOOD');
  }, []);

  const bollywoodHits = useMemo(() => {
    return TITLES_CATALOGUE.filter(t => t.industry === 'BOLLYWOOD');
  }, []);

  const tollywoodHits = useMemo(() => {
    return TITLES_CATALOGUE.filter(t => t.industry === 'TOLLYWOOD');
  }, []);

  const continueWatchingTitles = useMemo(() => {
    const ids = continueWatching.map(c => c.titleId);
    return TITLES_CATALOGUE.filter(t => ids.includes(t.id));
  }, [continueWatching]);

  const recommendedForYou = useMemo(() => {
    // Personalized based on user preferences if set
    if (user?.industries?.length) {
      return TITLES_CATALOGUE.filter(t => user.industries.includes(t.industry));
    }
    return TITLES_CATALOGUE.filter(t => t.rating >= 8.0);
  }, [user]);

  const hiddenGems = useMemo(() => {
    return filterTitles(TITLES_CATALOGUE.filter(t => t.isHiddenGem || (t.rating >= 8.5 && t.voteCount < 25000)));
  }, [activeIndustryFilter, activeTypeFilter]);

  const upcomingReleases = useMemo(() => {
    return filterTitles(TITLES_CATALOGUE.filter(t => t.isUpcoming || t.releaseYear >= 2024));
  }, [activeIndustryFilter, activeTypeFilter]);

  const industryFilterOptions: (CinemaIndustry | 'ALL')[] = ['ALL', 'MARVEL', 'HOLLYWOOD', 'BOLLYWOOD', 'TOLLYWOOD'];
  const typeFilterOptions: (ContentType | 'ALL')[] = ['ALL', 'MOVIES', 'WEB SERIES', 'DOCUMENTARY'];

  return (
    <div className="min-h-screen bg-[#08090c] pb-16">
      
      {/* Hero Featured Spotlight */}
      <HeroBanner movie={featuredTitle} />

      {/* Filter Quick Pills Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-8 relative z-20">
        <div className="p-3 sm:p-4 rounded-2xl bg-[#12141c]/90 border border-[#23273a] shadow-2xl backdrop-blur-md flex flex-wrap items-center justify-between gap-3">
          
          {/* Cinema Industry Pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mr-1 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 text-cyan-400" />
              Industry:
            </span>
            {industryFilterOptions.map((ind) => {
              const isSelected = activeIndustryFilter === ind;
              return (
                <button
                  key={ind}
                  onClick={() => setActiveIndustryFilter(ind)}
                  data-tv-focusable="true"
                  className={`px-3 py-1 rounded-lg text-xs font-bold tracking-tight transition-all ${
                    isSelected
                      ? ind === 'MARVEL'
                        ? 'bg-red-600 text-white shadow-md'
                        : 'bg-cyan-500 text-black shadow-electric-glow'
                      : 'bg-[#181b26] text-gray-300 hover:text-white border border-[#262b3d]'
                  }`}
                >
                  {ind}
                </button>
              );
            })}
          </div>

          {/* Content Type Filter Pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mr-1">Format:</span>
            {typeFilterOptions.map((type) => {
              const isSelected = activeTypeFilter === type;
              return (
                <button
                  key={type}
                  onClick={() => setActiveTypeFilter(type)}
                  data-tv-focusable="true"
                  className={`px-3 py-1 rounded-lg text-xs font-bold tracking-tight transition-all ${
                    isSelected
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-[#181b26] text-gray-300 hover:text-white border border-[#262b3d]'
                  }`}
                >
                  {type}
                </button>
              );
            })}
          </div>

        </div>
      </div>

      {/* Main Content Rows (14 Horizontally Scrollable Sections) */}
      <div className="space-y-4 sm:space-y-6 pt-4 sm:pt-6">
        
        {/* 1. Continue Watching (if any progress) */}
        {continueWatchingTitles.length > 0 && (
          <ContentRow
            title="Continue Watching"
            subtitle="Pick up right where you left off"
            items={continueWatchingTitles}
            showProgress={true}
            continueWatchingItems={continueWatching}
            badge="ACTIVE SESSIONS"
            badgeColor="bg-cyan-900/50 text-cyan-300 border-cyan-700/50"
          />
        )}

        {/* 2. Trending Now */}
        <ContentRow
          title="Trending Now"
          subtitle="Top movies and series making waves today"
          items={trendingNow}
          badge="HOT"
          badgeColor="bg-red-950/80 text-red-400 border-red-700/60"
          viewAllLink="/trending"
        />

        {/* 3. Recommended For You */}
        <ContentRow
          title="Recommended For You"
          subtitle={user?.displayName ? `Curated especially for ${user.displayName}` : 'Curated for your cinematic journey'}
          items={recommendedForYou}
          badge="PERSONALIZED"
          badgeColor="bg-cyan-950/80 text-cyan-300 border-cyan-700/60"
        />

        {/* 4. Marvel Universe Collection */}
        <ContentRow
          title="Marvel Universe"
          subtitle="The Multiverse, MCU, X-Men, Spider-Man and Wolverine franchises"
          items={marvelCollection}
          badge="MARVEL PORTAL"
          badgeColor="bg-red-600 text-white border-red-500"
          viewAllLink="/marvel"
          cardSize="large"
        />

        {/* 5. Popular Movies */}
        <ContentRow
          title="Popular Movies"
          subtitle="Feature films, epics, and award-winning spectacles"
          items={popularMovies}
          viewAllLink="/movies"
        />

        {/* 6. Popular Web Series */}
        <ContentRow
          title="Popular Web Series"
          subtitle="Multi-episode sagas and binge-worthy storytelling"
          items={popularWebSeries}
          viewAllLink="/series"
        />

        {/* 7. Hollywood Hits */}
        <ContentRow
          title="Hollywood Hits"
          subtitle="Global blockbusters and directorial masterpieces"
          items={hollywoodHits}
          viewAllLink="/industry/hollywood"
        />

        {/* 8. Bollywood Hits */}
        <ContentRow
          title="Bollywood Hits"
          subtitle="Indian Hindi cinema masterpieces, action, and drama"
          items={bollywoodHits}
          viewAllLink="/industry/bollywood"
        />

        {/* 9. Tollywood Hits */}
        <ContentRow
          title="Tollywood Hits"
          subtitle="Epic Telugu blockbusters, mythology, and pan-Indian sensations"
          items={tollywoodHits}
          viewAllLink="/industry/tollywood"
        />

        {/* 10. Top Rated */}
        <ContentRow
          title="Top Rated Classics & Epics"
          subtitle="Highest scored cinema rated 8.5+ by global critics and viewers"
          items={topRated}
          badge="8.5+ RATING"
          badgeColor="bg-amber-950/80 text-amber-400 border-amber-700/60"
        />

        {/* 11. Documentary Picks */}
        <ContentRow
          title="Documentary Picks"
          subtitle="Real-world natural phenomena, sports insider access, and true stories"
          items={documentaryPicks}
          viewAllLink="/documentary"
        />

        {/* 12. Hidden Gems */}
        <ContentRow
          title="Hidden Gems & Underrated Films"
          subtitle="Extraordinary storytelling you might have missed"
          items={hiddenGems}
          badge="CULT FAVORITES"
        />

        {/* 13. Recently Added */}
        <ContentRow
          title="Recently Added"
          subtitle="Fresh titles added to the Drama Industries catalogue"
          items={recentlyAdded}
        />

        {/* 14. Upcoming & Anticipated */}
        <ContentRow
          title="Upcoming Releases & Premieres"
          subtitle="Highly anticipated cinematic arrivals on streaming"
          items={upcomingReleases}
        />

      </div>

      {/* Floating JAVA AI Promotional CTA Card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-950 via-[#101422] to-cyan-950 border border-cyan-500/30 p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-400 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-cyan-400" />
              INTELLIGENT COMPANION
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
              Not sure what to watch tonight?
            </h3>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
              Ask <strong>JAVA AI</strong>. Recommend movies by mood, similarity to your favorites, release years, or Marvel chronological timeline orders with verified OTT streaming links.
            </p>
          </div>

          <Link
            href="/ai"
            data-tv-focusable="true"
            className="flex-shrink-0 flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-sm shadow-electric-glow transition-all hover:scale-105"
          >
            <Sparkles className="w-4 h-4" />
            <span>Launch JAVA AI</span>
          </Link>
        </div>
      </div>

    </div>
  );
}
