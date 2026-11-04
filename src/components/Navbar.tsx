'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Search, 
  Sparkles, 
  Tv, 
  Bookmark, 
  User, 
  Bell, 
  Menu, 
  X, 
  Film, 
  Tv2, 
  Video, 
  ShieldAlert,
  LogOut,
  Flame,
  Clock
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { usePreferences } from '@/context/PreferencesContext';
import { useTVMode } from '@/context/TVModeContext';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const { watchlist } = usePreferences();
  const { isTVMode, toggleTVMode } = useTVMode();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { label: 'Home', href: '/browse' },
    { label: 'Movies', href: '/movies' },
    { label: 'Web Series', href: '/series' },
    { label: 'Documentary', href: '/documentary' },
    { label: 'Marvel Universe', href: '/marvel', badge: 'MARVEL', badgeColor: 'bg-red-600 text-white' },
    { label: 'Hollywood', href: '/industry/hollywood' },
    { label: 'Bollywood', href: '/industry/bollywood' },
    { label: 'Tollywood', href: '/industry/tollywood' },
    { label: 'Trending', href: '/trending' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#08090c]/95 backdrop-blur-md shadow-lg shadow-black/50 border-b border-[#1c202d]'
          : 'bg-gradient-to-b from-[#08090c]/90 via-[#08090c]/50 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          
          {/* Brand Logo */}
          <div className="flex items-center gap-6">
            <Link 
              href="/browse" 
              className="flex items-center gap-2.5 group focus:outline-none"
              data-tv-focusable="true"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-400 via-blue-600 to-red-600 p-[2px] shadow-electric-glow transition-transform group-hover:scale-105">
                <div className="w-full h-full bg-[#08090c] rounded-[6px] flex items-center justify-center">
                  <span className="font-display font-black text-lg tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                    DI
                  </span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-lg md:text-xl tracking-wider text-white flex items-center gap-1.5">
                  DRAMA <span className="text-cyan-400">INDUSTRIES</span>
                </span>
                <span className="text-[9px] tracking-widest uppercase text-gray-400 -mt-1 font-semibold">
                  ONE DESTINATION. EVERY STORY.
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center gap-1 lg:gap-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    data-tv-focusable="true"
                    className={`px-3 py-1.5 rounded-md text-xs font-semibold tracking-wide transition-all duration-200 flex items-center gap-1.5 ${
                      isActive
                        ? 'text-cyan-400 bg-cyan-950/40 border border-cyan-800/50 shadow-sm shadow-cyan-900/50'
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {link.label}
                    {link.badge && (
                      <span className={`text-[9px] font-black px-1.5 py-0.5 rounded ${link.badgeColor}`}>
                        {link.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Right Action Icons & Controls */}
          <div className="flex items-center gap-2 sm:gap-4">
            
            {/* Quick Search Input */}
            <form onSubmit={handleSearchSubmit} className="hidden md:flex items-center relative">
              <input
                type="text"
                placeholder="Search movies, series, Marvel..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-tv-focusable="true"
                className="w-48 lg:w-64 bg-[#12141c]/90 text-sm text-gray-200 placeholder-gray-500 rounded-full pl-9 pr-4 py-1.5 border border-[#232738] focus:border-cyan-400 focus:outline-none focus:ring-1 focus:ring-cyan-400 transition-all"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </form>

            {/* Mobile Search Button */}
            <Link
              href="/search"
              data-tv-focusable="true"
              className="md:hidden p-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-full"
            >
              <Search className="w-5 h-5" />
            </Link>

            {/* JAVA AI Quick Button */}
            <Link
              href="/ai"
              data-tv-focusable="true"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-cyan-500/20 via-blue-600/20 to-purple-600/20 hover:from-cyan-500/30 hover:to-blue-600/30 border border-cyan-500/40 text-cyan-300 text-xs font-bold tracking-wide transition-all shadow-electric-glow animate-pulse-subtle"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">JAVA AI</span>
            </Link>

            {/* TV Mode Toggle Switch */}
            <button
              onClick={toggleTVMode}
              data-tv-focusable="true"
              title="Toggle Smart TV Remote D-Pad Navigation"
              className={`p-2 rounded-full border transition-all ${
                isTVMode
                  ? 'bg-cyan-500 text-black border-cyan-300 shadow-electric-glow font-bold'
                  : 'bg-[#12141c] text-gray-300 border-[#232738] hover:text-white hover:border-gray-500'
              }`}
            >
              <Tv className="w-4 h-4" />
            </button>

            {/* Watchlist Quick Link */}
            <Link
              href="/watchlist"
              data-tv-focusable="true"
              className="p-2 text-gray-300 hover:text-cyan-400 rounded-full hover:bg-white/5 transition-colors relative"
            >
              <Bookmark className="w-4 h-4" />
              {watchlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center">
                  {watchlist.length}
                </span>
              )}
            </Link>

            {/* Notifications Toggle */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                data-tv-focusable="true"
                className="p-2 text-gray-300 hover:text-cyan-400 rounded-full hover:bg-white/5 transition-colors relative"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cyan-400 ring-2 ring-[#08090c]" />
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-3 w-72 sm:w-80 bg-[#12141c] border border-[#232738] rounded-xl shadow-2xl p-4 z-50 animate-in fade-in slide-in-from-top-2">
                  <div className="flex items-center justify-between pb-2 border-b border-[#232738]">
                    <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Notifications</span>
                    <button onClick={() => setShowNotifications(false)} className="text-gray-400 hover:text-white">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="mt-3 space-y-2.5">
                    <div className="p-2.5 rounded-lg bg-[#181a26] text-xs space-y-1">
                      <p className="font-semibold text-white">Deadpool & Wolverine Now Streaming</p>
                      <p className="text-gray-400 text-[11px]">Available now in 4K HDR with Dolby Atmos.</p>
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#181a26] text-xs space-y-1">
                      <p className="font-semibold text-white">JAVA AI Recommendation Ready</p>
                      <p className="text-gray-400 text-[11px]">Personalized cinematic recommendations curated for your taste.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* User Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                data-tv-focusable="true"
                className="flex items-center gap-2 p-1 rounded-full border border-transparent hover:border-cyan-400/50 transition-all focus:outline-none"
              >
                <img
                  src={user?.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop'}
                  alt={user?.displayName || 'Profile'}
                  className="w-8 h-8 rounded-full object-cover border border-cyan-400/40"
                />
              </button>

              {profileDropdownOpen && (
                <div className="absolute right-0 mt-3 w-56 bg-[#12141c] border border-[#232738] rounded-xl shadow-2xl py-2 z-50">
                  <div className="px-4 py-2 border-b border-[#232738]">
                    <p className="text-sm font-bold text-white truncate">{user?.displayName || 'Cinema Explorer'}</p>
                    <p className="text-xs text-gray-400 truncate">@{user?.username || 'viewer'}</p>
                  </div>
                  <Link
                    href="/profile"
                    onClick={() => setProfileDropdownOpen(false)}
                    data-tv-focusable="true"
                    className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <User className="w-4 h-4 text-cyan-400" />
                    My Profile & Preferences
                  </Link>
                  <Link
                    href="/watchlist"
                    onClick={() => setProfileDropdownOpen(false)}
                    data-tv-focusable="true"
                    className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <Bookmark className="w-4 h-4 text-cyan-400" />
                    My Watchlist & Library
                  </Link>
                  <Link
                    href="/admin"
                    onClick={() => setProfileDropdownOpen(false)}
                    data-tv-focusable="true"
                    className="flex items-center gap-2.5 px-4 py-2.5 text-xs text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <ShieldAlert className="w-4 h-4 text-purple-400" />
                    Admin Dashboard
                  </Link>
                  <div className="border-t border-[#232738] my-1" />
                  <button
                    onClick={() => {
                      logout();
                      setProfileDropdownOpen(false);
                      router.push('/onboarding');
                    }}
                    data-tv-focusable="true"
                    className="w-full text-left flex items-center gap-2.5 px-4 py-2 text-xs text-red-400 hover:bg-red-950/20 transition-colors"
                  >
                    <LogOut className="w-4 h-4 text-red-400" />
                    Sign Out
                  </button>
                </div>
              )}
            </div>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-tv-focusable="true"
              className="xl:hidden p-2 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#0a0c12] border-b border-[#232738] px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-gray-200 hover:text-cyan-400 hover:bg-white/5"
            >
              <div className="flex items-center justify-between">
                <span>{link.label}</span>
                {link.badge && (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${link.badgeColor}`}>
                    {link.badge}
                  </span>
                )}
              </div>
            </Link>
          ))}
          <div className="border-t border-[#232738] pt-2">
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-purple-400 hover:bg-white/5"
            >
              Admin Dashboard
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
