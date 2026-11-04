'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Search, Bookmark, Sparkles, User, Shield } from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const pathname = usePathname();

  // Hide on video player page and onboarding to avoid clutter
  if (pathname.startsWith('/watch/') || pathname === '/onboarding') {
    return null;
  }

  const items = [
    { label: 'Home', href: '/browse', icon: Home },
    { label: 'Search', href: '/search', icon: Search },
    { label: 'Marvel', href: '/marvel', icon: Shield, badge: 'MCU' },
    { label: 'Watchlist', href: '/watchlist', icon: Bookmark },
    { label: 'JAVA AI', href: '/ai', icon: Sparkles, glow: true },
    { label: 'Profile', href: '/profile', icon: User },
  ];

  return (
    <nav className="xl:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0a0c12]/95 backdrop-blur-lg border-t border-[#1f2433] px-2 py-1.5 shadow-2xl">
      <div className="flex items-center justify-around">
        {items.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 px-2.5 rounded-lg transition-all relative ${
                isActive
                  ? 'text-cyan-400 font-bold scale-105'
                  : 'text-gray-400 hover:text-gray-200'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 ${item.glow ? 'text-cyan-400 animate-pulse' : ''}`} />
                {item.badge && (
                  <span className="absolute -top-1.5 -right-3 text-[8px] bg-red-600 text-white font-black px-1 rounded-full">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-1 tracking-tight">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
