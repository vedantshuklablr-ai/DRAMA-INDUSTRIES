'use client';

import React from 'react';
import { JavaAIChat } from '@/components/JavaAIChat';
import { Sparkles, Bot, Shield, Lightbulb, Compass, Film } from 'lucide-react';

export default function JavaAIPage() {
  return (
    <div className="min-h-screen bg-[#08090c] pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-8 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 text-xs font-bold tracking-widest uppercase shadow-electric-glow">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          YOUR MOVIE COMPANION
        </div>

        <h1 className="text-3xl sm:text-5xl font-display font-black text-white tracking-tight">
          JAVA <span className="text-cyan-400">AI</span>
        </h1>

        <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
          The cinephile intelligence engine designed to analyze movies by mood, similarity, director style, runtime, and Marvel chronological timelines with verified OTT streaming links.
        </p>
      </div>

      {/* Main Interactive Chat Interface */}
      <JavaAIChat />

      {/* What You Can Ask Section */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
        <div className="p-4 rounded-xl bg-[#12141c] border border-[#222738] space-y-1.5">
          <div className="w-8 h-8 rounded-lg bg-blue-950 text-blue-400 flex items-center justify-center">
            <Lightbulb className="w-4 h-4" />
          </div>
          <h4 className="text-xs font-bold text-white">Mood & Runtime</h4>
          <p className="text-[11px] text-gray-400">"Recommend something under 2 hours that will keep me on the edge of my seat."</p>
        </div>

        <div className="p-4 rounded-xl bg-[#12141c] border border-[#222738] space-y-1.5">
          <div className="w-8 h-8 rounded-lg bg-red-950 text-red-400 flex items-center justify-center">
            <Shield className="w-4 h-4" />
          </div>
          <h4 className="text-xs font-bold text-white">Marvel Chronology</h4>
          <p className="text-[11px] text-gray-400">"Show me the Marvel movies in in-universe chronological order from WWII to Endgame."</p>
        </div>

        <div className="p-4 rounded-xl bg-[#12141c] border border-[#222738] space-y-1.5">
          <div className="w-8 h-8 rounded-lg bg-amber-950 text-amber-400 flex items-center justify-center">
            <Film className="w-4 h-4" />
          </div>
          <h4 className="text-xs font-bold text-white">Indian Cinema Epics</h4>
          <p className="text-[11px] text-gray-400">"Give me top-rated Telugu and Hindi movies like RRR and 12th Fail."</p>
        </div>
      </div>

    </div>
  );
}
