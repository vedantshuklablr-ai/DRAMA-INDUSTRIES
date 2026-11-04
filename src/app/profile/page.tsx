'use client';

import React, { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import { User, Mail, Shield, Check, LogOut, ArrowRight, Save, Film, Sparkles } from 'lucide-react';
import { CinemaIndustry, ContentType } from '@/types';

export default function ProfilePage() {
  const { user, updateProfile, logout } = useAuth();
  const router = useRouter();

  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [username, setUsername] = useState(user?.username || '');
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || '');
  const [favouriteGenres, setFavouriteGenres] = useState<string[]>(user?.favouriteGenres || []);
  const [preferredLanguages, setPreferredLanguages] = useState<string[]>(user?.preferredLanguages || []);
  const [favActors, setFavActors] = useState((user?.favouriteActors || []).join(', '));
  const [favDirectors, setFavDirectors] = useState((user?.favouriteDirectors || []).join(', '));
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    if (user) {
      setDisplayName(user.displayName);
      setUsername(user.username);
      setAvatarUrl(user.avatarUrl);
      setFavouriteGenres(user.favouriteGenres || []);
      setPreferredLanguages(user.preferredLanguages || []);
      setFavActors((user.favouriteActors || []).join(', '));
      setFavDirectors((user.favouriteDirectors || []).join(', '));
    }
  }, [user]);

  const avatarsList = [
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?q=80&w=200&auto=format&fit=crop'
  ];

  const allGenres = ['Action', 'Sci-Fi', 'Drama', 'Thriller', 'Comedy', 'Horror', 'Adventure', 'Mythology'];
  const allLanguages = ['English', 'Hindi', 'Telugu', 'Tamil', 'Malayalam', 'Kannada', 'Spanish'];

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({
      displayName,
      username,
      avatarUrl,
      favouriteGenres,
      preferredLanguages,
      favouriteActors: favActors.split(',').map(s => s.trim()).filter(Boolean),
      favouriteDirectors: favDirectors.split(',').map(s => s.trim()).filter(Boolean)
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#08090c] pt-24 pb-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#202538] gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-xs uppercase tracking-widest">
            <User className="w-4 h-4" />
            <span>ACCOUNT SETTINGS</span>
          </div>
          <h1 className="text-3xl font-display font-black text-white mt-1">
            User Profile & Preferences
          </h1>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">
            Manage your personal cinephile profile, favorite cinema industries, and avatars.
          </p>
        </div>

        <button
          onClick={() => {
            logout();
            router.push('/onboarding');
          }}
          data-tv-focusable="true"
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-950/60 border border-red-800 text-red-400 hover:bg-red-900/80 text-xs font-bold transition-colors self-start"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>

      {savedSuccess && (
        <div className="mb-6 p-3.5 rounded-xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
          <Check className="w-4 h-4" />
          <span>Profile updated successfully!</span>
        </div>
      )}

      {/* Profile Form */}
      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Avatar Section */}
        <div className="p-6 rounded-2xl bg-[#12141c] border border-[#222738] space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Profile Avatar</h3>
          <div className="flex items-center gap-4">
            <img src={avatarUrl} alt="Avatar" className="w-16 h-16 rounded-full object-cover border-2 border-cyan-400 shadow-electric-glow" />
            <div className="flex items-center gap-3">
              {avatarsList.map((av, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setAvatarUrl(av)}
                  className={`w-10 h-10 rounded-full overflow-hidden border-2 transition-all ${
                    avatarUrl === av ? 'border-cyan-400 scale-110' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={av} alt="option" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Basic Fields */}
        <div className="p-6 rounded-2xl bg-[#12141c] border border-[#222738] space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Personal Information</h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Display Name</label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                data-tv-focusable="true"
                className="w-full bg-[#181a26] text-white text-xs sm:text-sm rounded-xl px-4 py-2.5 border border-[#272c3d] focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                data-tv-focusable="true"
                className="w-full bg-[#181a26] text-white text-xs sm:text-sm rounded-xl px-4 py-2.5 border border-[#272c3d] focus:border-cyan-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Email Address</label>
              <input
                type="email"
                disabled
                value={user?.email || 'viewer@dramaindustries.com'}
                className="w-full bg-[#141620] text-gray-400 text-xs sm:text-sm rounded-xl px-4 py-2.5 border border-[#202434] cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Favorite Actors</label>
              <input
                type="text"
                value={favActors}
                onChange={(e) => setFavActors(e.target.value)}
                data-tv-focusable="true"
                className="w-full bg-[#181a26] text-white text-xs sm:text-sm rounded-xl px-4 py-2.5 border border-[#272c3d] focus:border-cyan-400 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Preferences: Genres & Languages */}
        <div className="p-6 rounded-2xl bg-[#12141c] border border-[#222738] space-y-4">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Cinephile Preferences</h3>
          
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-2">Favorite Genres</label>
            <div className="flex flex-wrap gap-2">
              {allGenres.map((g) => {
                const selected = favouriteGenres.includes(g);
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() => {
                      setFavouriteGenres(
                        selected ? favouriteGenres.filter(x => x !== g) : [...favouriteGenres, g]
                      );
                    }}
                    className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-all ${
                      selected
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-sm'
                        : 'bg-[#181a26] border-[#272c3d] text-gray-400 hover:text-white'
                    }`}
                  >
                    {g}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-2">Preferred Languages</label>
            <div className="flex flex-wrap gap-2">
              {allLanguages.map((l) => {
                const selected = preferredLanguages.includes(l);
                return (
                  <button
                    key={l}
                    type="button"
                    onClick={() => {
                      setPreferredLanguages(
                        selected ? preferredLanguages.filter(x => x !== l) : [...preferredLanguages, l]
                      );
                    }}
                    className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-all ${
                      selected
                        ? 'bg-blue-600/30 border-blue-400 text-blue-300 shadow-sm'
                        : 'bg-[#181a26] border-[#272c3d] text-gray-400 hover:text-white'
                    }`}
                  >
                    {l}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <button
          type="submit"
          data-tv-focusable="true"
          className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-sm shadow-electric-glow transition-all hover:scale-105"
        >
          <Save className="w-4 h-4" />
          <span>Save Changes</span>
        </button>

      </form>

    </div>
  );
}
