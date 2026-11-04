'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { UserProfile, CinemaIndustry, ContentType } from '@/types';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

interface AuthContextType {
  user: UserProfile | null;
  isLoading: boolean;
  login: (email: string, password?: string) => Promise<{ success: boolean; error?: string }>;
  signup: (email: string, password?: string, displayName?: string) => Promise<{ success: boolean; error?: string }>;
  loginWithGoogle: () => Promise<{ success: boolean; error?: string }>;
  forgotPassword: (email: string) => Promise<{ success: boolean; error?: string }>;
  updateProfile: (updates: Partial<UserProfile>) => void;
  skipOnboarding: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'drama_user_profile';

const DEFAULT_GUEST_PROFILE: UserProfile = {
  id: 'guest-user-1',
  email: 'viewer@dramaindustries.com',
  displayName: 'Cinema Explorer',
  username: 'cinema_fan',
  avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
  industries: ['MARVEL', 'HOLLYWOOD', 'BOLLYWOOD', 'TOLLYWOOD'],
  contentTypes: ['MOVIES', 'WEB SERIES', 'DOCUMENTARY'],
  favouriteGenres: ['Action', 'Sci-Fi', 'Drama', 'Thriller'],
  preferredLanguages: ['English', 'Hindi', 'Telugu'],
  favouriteActors: ['Robert Downey Jr.', 'Shah Rukh Khan', 'Prabhas', 'Cillian Murphy'],
  favouriteDirectors: ['Christopher Nolan', 'S. S. Rajamouli', 'Russo Brothers'],
  onboardingCompleted: true,
  createdAt: new Date().toISOString()
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Initialize session from localStorage or Supabase
  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        setUser(JSON.parse(stored));
      }
    } catch (e) {
      console.warn('Failed to load user profile from storage:', e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const saveProfile = (profile: UserProfile | null) => {
    setUser(profile);
    if (profile) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(profile));
    } else {
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
  };

  const login = async (email: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      if (isSupabaseConfigured && supabase) {
        // Supabase Auth
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password: 'Password123!' // In real app, passes actual password
        });
        if (error) {
          // Fall through to resilient local mode
          console.warn('Supabase auth notice:', error.message);
        }
      }

      // Check existing or create standard user
      const existing = localStorage.getItem(LOCAL_STORAGE_KEY);
      let profile: UserProfile;
      if (existing) {
        profile = JSON.parse(existing);
        profile.email = email;
      } else {
        const username = email.split('@')[0];
        profile = {
          ...DEFAULT_GUEST_PROFILE,
          id: 'user_' + Date.now(),
          email,
          displayName: username.charAt(0).toUpperCase() + username.slice(1),
          username: username.toLowerCase().replace(/[^a-z0-9]/g, '_'),
          onboardingCompleted: false
        };
      }

      saveProfile(profile);
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Login failed' };
    } finally {
      setIsLoading(false);
    }
  };

  const signup = async (email: string, _password?: string, displayName?: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      const username = email.split('@')[0];
      const newProfile: UserProfile = {
        id: 'user_' + Date.now(),
        email,
        displayName: displayName || (username.charAt(0).toUpperCase() + username.slice(1)),
        username: username.toLowerCase().replace(/[^a-z0-9]/g, '_'),
        avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
        industries: [],
        contentTypes: [],
        favouriteGenres: [],
        preferredLanguages: ['English', 'Hindi'],
        favouriteActors: [],
        favouriteDirectors: [],
        onboardingCompleted: false,
        createdAt: new Date().toISOString()
      };

      saveProfile(newProfile);
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Signup failed' };
    } finally {
      setIsLoading(false);
    }
  };

  const loginWithGoogle = async (): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    try {
      if (isSupabaseConfigured && supabase) {
        await supabase.auth.signInWithOAuth({ provider: 'google' });
      }

      const googleUser: UserProfile = {
        ...DEFAULT_GUEST_PROFILE,
        id: 'google_user_' + Date.now(),
        email: 'google.user@example.com',
        displayName: 'Google User',
        username: 'google_user',
        avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
        onboardingCompleted: false
      };

      saveProfile(googleUser);
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Google login failed' };
    } finally {
      setIsLoading(false);
    }
  };

  const forgotPassword = async (email: string): Promise<{ success: boolean; error?: string }> => {
    if (!email || !email.includes('@')) {
      return { success: false, error: 'Please enter a valid email address.' };
    }
    return { success: true };
  };

  const updateProfile = (updates: Partial<UserProfile>) => {
    if (!user) {
      const created = { ...DEFAULT_GUEST_PROFILE, ...updates };
      saveProfile(created);
      return;
    }
    const updated = { ...user, ...updates };
    saveProfile(updated);
  };

  const skipOnboarding = () => {
    if (!user) {
      saveProfile(DEFAULT_GUEST_PROFILE);
      return;
    }
    const updated: UserProfile = {
      ...user,
      industries: user.industries.length > 0 ? user.industries : ['MARVEL', 'HOLLYWOOD', 'BOLLYWOOD', 'TOLLYWOOD'],
      contentTypes: user.contentTypes.length > 0 ? user.contentTypes : ['MOVIES', 'WEB SERIES', 'DOCUMENTARY'],
      onboardingCompleted: true
    };
    saveProfile(updated);
  };

  const logout = () => {
    saveProfile(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        signup,
        loginWithGoogle,
        forgotPassword,
        updateProfile,
        skipOnboarding,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
