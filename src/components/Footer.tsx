'use client';

import React from 'react';
import Link from 'next/link';
import { Film, Shield, Sparkles, Tv, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050608] border-t border-[#181a24] pt-14 pb-24 xl:pb-12 text-gray-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/browse" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 via-blue-600 to-red-600 p-[2px]">
                <div className="w-full h-full bg-[#08090c] rounded-[6px] flex items-center justify-center">
                  <span className="font-display font-black text-sm text-cyan-400">DI</span>
                </div>
              </div>
              <span className="font-display font-black text-lg tracking-wider text-white">
                DRAMA <span className="text-cyan-400">INDUSTRIES</span>
              </span>
            </Link>
            <p className="text-gray-400 text-xs leading-relaxed max-w-sm">
              ONE DESTINATION. EVERY STORY. A premium entertainment platform bringing Marvel, Hollywood, Bollywood, and Tollywood cinema together into one unified experience.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/60 border border-cyan-800/40 text-cyan-300 text-[11px] font-semibold">
                <Sparkles className="w-3 h-3 text-cyan-400" /> Powered by JAVA AI
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/60 border border-red-800/40 text-red-300 text-[11px] font-semibold">
                <Shield className="w-3 h-3 text-red-400" /> Marvel Portal
              </span>
            </div>
          </div>

          {/* Cinema Industries */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs">Industries</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/marvel" className="hover:text-cyan-400 transition-colors">
                  Marvel Universe (MCU & Fox)
                </Link>
              </li>
              <li>
                <Link href="/industry/hollywood" className="hover:text-cyan-400 transition-colors">
                  Hollywood Hits
                </Link>
              </li>
              <li>
                <Link href="/industry/bollywood" className="hover:text-cyan-400 transition-colors">
                  Bollywood Hits
                </Link>
              </li>
              <li>
                <Link href="/industry/tollywood" className="hover:text-cyan-400 transition-colors">
                  Tollywood Hits
                </Link>
              </li>
              <li>
                <Link href="/trending" className="hover:text-cyan-400 transition-colors">
                  Trending Now
                </Link>
              </li>
            </ul>
          </div>

          {/* Content Types & Features */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs">Browse</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/movies" className="hover:text-cyan-400 transition-colors">
                  Movies Catalogue
                </Link>
              </li>
              <li>
                <Link href="/series" className="hover:text-cyan-400 transition-colors">
                  Web Series & Shows
                </Link>
              </li>
              <li>
                <Link href="/documentary" className="hover:text-cyan-400 transition-colors">
                  Documentaries & Specials
                </Link>
              </li>
              <li>
                <Link href="/ai" className="hover:text-cyan-400 transition-colors flex items-center gap-1">
                  JAVA AI Companion <span className="text-[9px] bg-cyan-900 text-cyan-200 px-1 rounded">AI</span>
                </Link>
              </li>
              <li>
                <Link href="/watchlist" className="hover:text-cyan-400 transition-colors">
                  Personal Watchlist
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal, OTT & Platform */}
          <div className="space-y-3">
            <h4 className="font-bold text-white uppercase tracking-wider text-xs">Legal & Streaming</h4>
            <ul className="space-y-2 text-[11px]">
              <li className="text-gray-400">
                Authorized streaming discovery for Netflix, Prime Video, JioHotstar, ZEE5, Sony LIV.
              </li>
              <li className="text-gray-500">
                This platform respects DRM and intellectual property rights. Video playback utilizes authorized demo feeds and official embeds.
              </li>
              <li>
                <Link href="/admin" className="text-purple-400 hover:text-purple-300 transition-colors">
                  Platform Admin
                </Link>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#181a24] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-gray-500">
          <p>© {new Date().getFullYear()} DRAMA INDUSTRIES. All rights reserved. "ONE DESTINATION. EVERY STORY."</p>
          <p className="flex items-center gap-1">
            Engineered for Mobile, Tablet, Desktop & Smart TV
          </p>
        </div>
      </div>
    </footer>
  );
};
