'use client';

import React, { useState, useMemo } from 'react';
import { MARVEL_CATALOGUE, MarvelUniverseTitle } from '@/data/marvelCatalog';
import { MovieCard } from '@/components/MovieCard';
import { 
  Shield, 
  Clock, 
  Calendar, 
  Filter, 
  Search, 
  Check, 
  Layers, 
  Sparkles,
  Clapperboard,
  UserCheck
} from 'lucide-react';

export default function MarvelUniversePage() {
  const [orderMode, setOrderMode] = useState<'chronological' | 'theatrical'>('chronological');
  const [selectedUniverse, setSelectedUniverse] = useState<string>('ALL');
  const [selectedCharacter, setSelectedCharacter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedPhase, setSelectedPhase] = useState<string>('ALL');

  // Universe franchises list
  const universes = ['ALL', 'MCU', 'Fox X-Men', 'Spider-Man', 'Venom-verse', 'Fantastic Four', 'Legacy'];

  // MCU Phases list
  const phases = ['ALL', 'Phase 1', 'Phase 3', 'Phase 4', 'Phase 5'];

  // Key characters for filtering
  const keyCharacters = [
    'ALL', 
    'Iron Man', 
    'Captain America', 
    'Spider-Man', 
    'Wolverine', 
    'Deadpool', 
    'Thor', 
    'Thanos', 
    'Blade', 
    'Doctor Strange'
  ];

  // Filter and sort
  const filteredTitles = useMemo(() => {
    return MARVEL_CATALOGUE.filter((item) => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(q);
        const matchesCast = item.cast.some(c => c.name.toLowerCase().includes(q) || c.character.toLowerCase().includes(q));
        const matchesChar = item.marvelDetails.mainCharacters.some(c => c.toLowerCase().includes(q));
        if (!matchesTitle && !matchesCast && !matchesChar) return false;
      }

      // Universe
      if (selectedUniverse !== 'ALL' && item.marvelDetails.universe !== selectedUniverse) {
        return false;
      }

      // MCU Phase
      if (selectedPhase !== 'ALL' && item.marvelDetails.phase !== selectedPhase) {
        return false;
      }

      // Character
      if (selectedCharacter !== 'ALL' && !item.marvelDetails.mainCharacters.includes(selectedCharacter)) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (orderMode === 'chronological') {
        return a.marvelDetails.chronologicalOrder - b.marvelDetails.chronologicalOrder;
      } else {
        return a.marvelDetails.theatricalOrder - b.marvelDetails.theatricalOrder;
      }
    });
  }, [orderMode, selectedUniverse, selectedPhase, selectedCharacter, searchQuery]);

  return (
    <div className="min-h-screen bg-[#08090c] pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Marvel Banner Header */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-red-950/70 via-[#10121a] to-blue-950/50 border border-red-600/40 p-6 sm:p-10 shadow-2xl mb-8">
        <div className="max-w-2xl space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600 text-white text-xs font-black tracking-widest uppercase shadow-red-glow">
            <Shield className="w-3.5 h-3.5" />
            MARVEL PORTAL
          </div>

          <h1 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
            COMPLETE <span className="text-red-500">MARVEL</span> UNIVERSE
          </h1>

          <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
            Explore every Marvel adaptation in existence: the sacred Marvel Cinematic Universe continuity, the Fox X-Men and Wolverine timelines, the Spider-Verse, Venom-verse, and historical landmark releases.
          </p>
        </div>
      </div>

      {/* Control Bar: Chronological vs. Release Order Toggle & Search */}
      <div className="p-4 sm:p-5 rounded-2xl bg-[#12141c] border border-[#22273a] shadow-xl space-y-4 mb-8">
        
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          
          {/* Order Toggle */}
          <div className="flex items-center gap-2 p-1 bg-[#181b26] rounded-xl border border-[#272c3d] self-start">
            <button
              onClick={() => setOrderMode('chronological')}
              data-tv-focusable="true"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                orderMode === 'chronological'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Clock className="w-4 h-4" />
              <span>Chronological Timeline Order</span>
            </button>

            <button
              onClick={() => setOrderMode('theatrical')}
              data-tv-focusable="true"
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                orderMode === 'theatrical'
                  ? 'bg-red-600 text-white shadow-md'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Theatrical Release Order</span>
            </button>
          </div>

          {/* Search Bar */}
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              placeholder="Search Marvel movies, heroes, actors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-tv-focusable="true"
              className="w-full bg-[#181b26] text-white text-xs sm:text-sm rounded-xl pl-10 pr-4 py-2.5 border border-[#272c3d] focus:border-red-500 focus:outline-none"
            />
            <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>

        </div>

        {/* Filters: Franchise Universe & Characters */}
        <div className="flex flex-col gap-3 pt-3 border-t border-[#1f2434]">
          
          {/* Franchise Selectors */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1 flex-shrink-0">
              <Layers className="w-3.5 h-3.5 text-red-500" />
              Franchise:
            </span>
            {universes.map((uni) => (
              <button
                key={uni}
                onClick={() => setSelectedUniverse(uni)}
                data-tv-focusable="true"
                className={`px-3 py-1 rounded-lg text-xs font-bold whitespace-nowrap transition-all ${
                  selectedUniverse === uni
                    ? 'bg-red-600 text-white shadow-sm'
                    : 'bg-[#181b26] text-gray-300 hover:text-white border border-[#272c3d]'
                }`}
              >
                {uni}
              </button>
            ))}
          </div>

          {/* Character Chips */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 flex items-center gap-1 flex-shrink-0">
              <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
              Hero / Villain:
            </span>
            {keyCharacters.map((char) => (
              <button
                key={char}
                onClick={() => setSelectedCharacter(char)}
                data-tv-focusable="true"
                className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCharacter === char
                    ? 'bg-cyan-500 text-black font-bold shadow-sm'
                    : 'bg-[#181b26] text-gray-400 hover:text-gray-200 border border-[#272c3d]'
                }`}
              >
                {char}
              </button>
            ))}
          </div>

        </div>

      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <h2 className="text-xl sm:text-2xl font-display font-black text-white">
            {orderMode === 'chronological' ? 'Chronological In-Universe Timeline' : 'Theatrical Premiere Timeline'}
          </h2>
          <span className="text-xs bg-red-950 text-red-300 border border-red-800/50 px-2.5 py-0.5 rounded-full font-bold">
            {filteredTitles.length} Titles
          </span>
        </div>
      </div>

      {/* Grid of Titles */}
      {filteredTitles.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
          {filteredTitles.map((movie, idx) => (
            <div key={movie.id} className="relative group">
              {/* Order Number Badge */}
              <div className="absolute -top-2 -left-2 z-20 w-8 h-8 rounded-full bg-red-600 border-2 border-[#08090c] text-white text-xs font-black flex items-center justify-center shadow-lg">
                #{orderMode === 'chronological' ? movie.marvelDetails.chronologicalOrder : movie.marvelDetails.theatricalOrder}
              </div>
              <MovieCard movie={movie} size="normal" />
            </div>
          ))}
        </div>
      ) : (
        <div className="py-16 text-center bg-[#12141c] rounded-2xl border border-gray-800 p-8 space-y-3">
          <Shield className="w-10 h-10 text-gray-500 mx-auto" />
          <h3 className="text-white font-bold text-base">No Marvel titles found</h3>
          <p className="text-xs text-gray-400">Try adjusting your franchise filter, character selection, or search query.</p>
        </div>
      )}

    </div>
  );
}
