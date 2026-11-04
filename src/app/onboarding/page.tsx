'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CinemaIndustry, ContentType } from '@/types';
import { useAuth } from '@/context/AuthContext';
import { 
  Sparkles, 
  Check, 
  ArrowRight, 
  ArrowLeft, 
  Shield, 
  Film, 
  Tv2, 
  FileText, 
  User, 
  Mail, 
  Lock, 
  CheckSquare, 
  Square, 
  X,
  AlertCircle
} from 'lucide-react';

export default function OnboardingPage() {
  const router = useRouter();
  const { user, login, signup, loginWithGoogle, forgotPassword, updateProfile, skipOnboarding } = useAuth();

  const [currentStep, setCurrentStep] = useState<number>(1);

  // Step 2: Cinema Industries
  const [selectedIndustries, setSelectedIndustries] = useState<CinemaIndustry[]>([
    'MARVEL', 'HOLLYWOOD', 'BOLLYWOOD', 'TOLLYWOOD'
  ]);

  // Step 3: Content Types
  const [selectedContentTypes, setSelectedContentTypes] = useState<ContentType[]>([
    'MOVIES', 'WEB SERIES', 'DOCUMENTARY'
  ]);

  // Step 4: Auth Form State
  const [authMode, setAuthMode] = useState<'signup' | 'login' | 'forgot'>('signup');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authDisplayName, setAuthDisplayName] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Step 5: Profile Setup State
  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState(
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop'
  );
  const [selectedGenres, setSelectedGenres] = useState<string[]>(['Action', 'Sci-Fi', 'Drama']);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>(['English', 'Hindi']);
  const [favActors, setFavActors] = useState('Robert Downey Jr., Shah Rukh Khan, Prabhas');
  const [favDirectors, setFavDirectors] = useState('Christopher Nolan, S. S. Rajamouli');

  // Prepopulate if user exists
  useEffect(() => {
    if (user) {
      if (user.displayName) setDisplayName(user.displayName);
      if (user.username) setUsername(user.username);
      if (user.industries?.length) setSelectedIndustries(user.industries);
      if (user.contentTypes?.length) setSelectedContentTypes(user.contentTypes);
      if (user.onboardingCompleted) {
        // If returning user already completed onboarding, go to browse
        router.push('/browse');
      }
    }
  }, [user]);

  // STEP 2: Industry Cards Data
  const industryCards = [
    {
      id: 'MARVEL' as CinemaIndustry,
      name: 'MARVEL',
      subtitle: 'Multiverse & Cinematic Franchises',
      description: 'MCU Phases 1–5, X-Men, Spider-Verse, Wolverine, Deadpool & Animated Universes.',
      imageUrl: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=800&auto=format&fit=crop',
      accent: 'border-red-600 text-red-500 bg-red-950/20'
    },
    {
      id: 'HOLLYWOOD' as CinemaIndustry,
      name: 'HOLLYWOOD',
      subtitle: 'Global Cinema & Blockbusters',
      description: 'Award-winning dramas, visionary sci-fi spectacles, psychological thrillers, and franchises.',
      imageUrl: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=800&auto=format&fit=crop',
      accent: 'border-blue-600 text-blue-400 bg-blue-950/20'
    },
    {
      id: 'BOLLYWOOD' as CinemaIndustry,
      name: 'BOLLYWOOD',
      subtitle: 'Indian Hindi Cinema',
      description: 'High-octane mass action, heart-wrenching real dramas, timeless comedy, and folklore.',
      imageUrl: 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=800&auto=format&fit=crop',
      accent: 'border-amber-500 text-amber-400 bg-amber-950/20'
    },
    {
      id: 'TOLLYWOOD' as CinemaIndustry,
      name: 'TOLLYWOOD',
      subtitle: 'Telugu Cinema Epics',
      description: 'Larger-than-life mythologies, legendary action choreography, and pan-Indian historical epics.',
      imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
      accent: 'border-emerald-500 text-emerald-400 bg-emerald-950/20'
    }
  ];

  // STEP 3: Content Types Data
  const contentTypeCards = [
    {
      id: 'MOVIES' as ContentType,
      name: 'MOVIES',
      description: 'Full-length cinematic feature films, theatrical blockbusters, and award winners.',
      imageUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800&auto=format&fit=crop',
      icon: Film
    },
    {
      id: 'WEB SERIES' as ContentType,
      name: 'WEB SERIES',
      description: 'Binge-worthy multi-season shows, limited miniseries, and gripping character arcs.',
      imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
      icon: Tv2
    },
    {
      id: 'DOCUMENTARY' as ContentType,
      name: 'DOCUMENTARY',
      description: 'Real-world wildlife explorations, sports insider exposés, and historical chronicles.',
      imageUrl: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop',
      icon: FileText
    }
  ];

  const avatarsList = [
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1628157582853-a796fa650a6a?q=80&w=200&auto=format&fit=crop'
  ];

  const availableGenres = [
    'Action', 'Sci-Fi', 'Drama', 'Thriller', 'Comedy', 'Horror', 'Adventure', 'Mythology', 'Romance', 'Biography'
  ];

  const availableLanguages = [
    'English', 'Hindi', 'Telugu', 'Tamil', 'Malayalam', 'Kannada', 'Spanish', 'Korean'
  ];

  // Industry multi-select handlers
  const toggleIndustry = (id: CinemaIndustry) => {
    if (selectedIndustries.includes(id)) {
      if (selectedIndustries.length > 1) {
        setSelectedIndustries(selectedIndustries.filter(item => item !== id));
      }
    } else {
      setSelectedIndustries([...selectedIndustries, id]);
    }
  };

  const selectAllIndustries = () => {
    setSelectedIndustries(['MARVEL', 'HOLLYWOOD', 'BOLLYWOOD', 'TOLLYWOOD']);
  };

  const clearIndustries = () => {
    setSelectedIndustries(['MARVEL']); // Keep at least one
  };

  // Content type multi-select handlers
  const toggleContentType = (id: ContentType) => {
    if (selectedContentTypes.includes(id)) {
      if (selectedContentTypes.length > 1) {
        setSelectedContentTypes(selectedContentTypes.filter(item => item !== id));
      }
    } else {
      setSelectedContentTypes([...selectedContentTypes, id]);
    }
  };

  // Step 4: Auth submit handler
  const handleAuthSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');
    setAuthLoading(true);

    try {
      if (authMode === 'forgot') {
        const res = await forgotPassword(authEmail);
        if (res.success) {
          setAuthSuccess('Password reset link sent to your email! (Check your inbox)');
        } else {
          setAuthError(res.error || 'Failed to send reset link');
        }
      } else if (authMode === 'signup') {
        if (!authEmail.includes('@') || authPassword.length < 6) {
          setAuthError('Please enter a valid email and minimum 6-character password.');
          setAuthLoading(false);
          return;
        }
        const res = await signup(authEmail, authPassword, authDisplayName);
        if (res.success) {
          updateProfile({
            industries: selectedIndustries,
            contentTypes: selectedContentTypes
          });
          setCurrentStep(5);
        } else {
          setAuthError(res.error || 'Signup failed');
        }
      } else {
        // Login
        const res = await login(authEmail, authPassword);
        if (res.success) {
          updateProfile({
            industries: selectedIndustries,
            contentTypes: selectedContentTypes
          });
          setCurrentStep(5);
        } else {
          setAuthError(res.error || 'Login failed');
        }
      }
    } catch (err: any) {
      setAuthError(err?.message || 'Authentication error');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setAuthLoading(true);
    setAuthError('');
    try {
      const res = await loginWithGoogle();
      if (res.success) {
        updateProfile({
          industries: selectedIndustries,
          contentTypes: selectedContentTypes
        });
        setCurrentStep(5);
      } else {
        setAuthError(res.error || 'Google login failed');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  // Step 5: Profile finish or skip
  const handleProfileFinish = () => {
    updateProfile({
      displayName: displayName || user?.displayName || 'Cinema Explorer',
      username: username || user?.username || 'cinema_viewer',
      avatarUrl: selectedAvatar,
      favouriteGenres: selectedGenres,
      preferredLanguages: selectedLanguages,
      favouriteActors: favActors.split(',').map(s => s.trim()).filter(Boolean),
      favouriteDirectors: favDirectors.split(',').map(s => s.trim()).filter(Boolean),
      industries: selectedIndustries,
      contentTypes: selectedContentTypes,
      onboardingCompleted: true
    });
    router.push('/browse');
  };

  const handleSkip = () => {
    skipOnboarding();
    router.push('/browse');
  };

  return (
    <div className="min-h-screen bg-[#08090c] flex flex-col justify-center items-center py-12 px-4 sm:px-6 relative overflow-hidden">
      
      {/* Background Cinematic Atmosphere */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 -right-40 w-96 h-96 bg-red-600/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-blue-600/10 rounded-full blur-[100px]" />
      </div>

      {/* Progress Dots / Steps Indicator */}
      <div className="relative z-10 flex items-center gap-3 mb-8">
        {[1, 2, 3, 4, 5].map((stepNum) => (
          <div
            key={stepNum}
            className={`flex items-center gap-2 ${
              currentStep === stepNum
                ? 'text-cyan-400 font-bold'
                : currentStep > stepNum
                ? 'text-cyan-600'
                : 'text-gray-600'
            }`}
          >
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                currentStep === stepNum
                  ? 'bg-cyan-500 text-black shadow-electric-glow scale-110'
                  : currentStep > stepNum
                  ? 'bg-cyan-950 text-cyan-300 border border-cyan-700'
                  : 'bg-[#141622] text-gray-500 border border-[#232738]'
              }`}
            >
              {currentStep > stepNum ? <Check className="w-3.5 h-3.5" /> : stepNum}
            </div>
            {stepNum < 5 && <div className="w-4 sm:w-8 h-[2px] bg-[#1e2333]" />}
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-4xl w-full">
        
        {/* ==================== STEP 1: WELCOME SCREEN ==================== */}
        {currentStep === 1 && (
          <div className="bg-[#10121b]/95 border border-[#222738] rounded-3xl p-6 sm:p-12 text-center shadow-2xl backdrop-blur-xl animate-in fade-in duration-300">
            {/* Logo Badge */}
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-600 to-red-600 p-[2px] shadow-electric-glow mb-6">
              <div className="w-full h-full bg-[#08090c] rounded-[14px] flex items-center justify-center">
                <span className="font-display font-black text-3xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                  DI
                </span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-5xl font-display font-black tracking-tight text-white">
              DRAMA <span className="text-cyan-400">INDUSTRIES</span>
            </h1>

            <p className="text-sm sm:text-base tracking-widest text-cyan-300/90 font-bold uppercase mt-2 glow-text-blue">
              "ONE DESTINATION. EVERY STORY."
            </p>

            <p className="text-gray-300 text-sm sm:text-base max-w-xl mx-auto mt-6 leading-relaxed">
              Step into the world’s definitive entertainment platform. Experience seamless access to Marvel Universe chronologies, Hollywood cinematic benchmarks, Bollywood epics, and Tollywood spectacles — enhanced with our conversational <strong className="text-cyan-400">JAVA AI</strong> companion.
            </p>

            <div className="pt-8">
              <button
                onClick={() => setCurrentStep(2)}
                data-tv-focusable="true"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-base tracking-wide shadow-electric-glow transition-all hover:scale-105"
              >
                <span>Continue to Onboarding</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* ==================== STEP 2: SELECT CINEMA INDUSTRY ==================== */}
        {currentStep === 2 && (
          <div className="bg-[#10121b]/95 border border-[#222738] rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-xl animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#202538] gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Step 2 of 5</span>
                <h2 className="text-2xl sm:text-3xl font-display font-black text-white mt-1">
                  Select Cinema Industry
                </h2>
                <p className="text-xs sm:text-sm text-gray-400 mt-1">
                  Choose your preferred film universes and industries (Multiple selections allowed).
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={selectAllIndustries}
                  className="px-3 py-1.5 rounded-lg bg-[#181a26] hover:bg-[#202436] text-xs font-semibold text-gray-300 border border-[#2d3247] transition-colors"
                >
                  Select All
                </button>
                <button
                  onClick={clearIndustries}
                  className="px-3 py-1.5 rounded-lg bg-[#181a26] hover:bg-[#202436] text-xs font-semibold text-gray-300 border border-[#2d3247] transition-colors"
                >
                  Reset
                </button>
              </div>
            </div>

            {/* 4 Primary Industry Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
              {industryCards.map((ind) => {
                const isSelected = selectedIndustries.includes(ind.id);
                return (
                  <div
                    key={ind.id}
                    onClick={() => toggleIndustry(ind.id)}
                    data-tv-focusable="true"
                    tabIndex={0}
                    className={`relative rounded-2xl overflow-hidden cursor-pointer border-2 transition-all p-4 flex gap-4 items-center ${
                      isSelected
                        ? 'border-cyan-400 bg-cyan-950/20 shadow-electric-glow'
                        : 'border-[#222738] bg-[#141722] hover:border-gray-600'
                    }`}
                  >
                    <img
                      src={ind.imageUrl}
                      alt={ind.name}
                      className="w-20 h-24 sm:w-24 sm:h-28 object-cover rounded-xl flex-shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className={`text-xs font-black px-2 py-0.5 rounded uppercase tracking-wider ${
                          ind.id === 'MARVEL' ? 'bg-red-600 text-white' : 'bg-gray-800 text-gray-200'
                        }`}>
                          {ind.name}
                        </span>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                          isSelected ? 'bg-cyan-400 text-black border-cyan-300' : 'border-gray-600'
                        }`}>
                          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                      </div>

                      <h3 className="text-white font-bold text-sm mt-1.5">{ind.subtitle}</h3>
                      <p className="text-[11px] text-gray-400 mt-1 line-clamp-2">{ind.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#202538]">
              <button
                onClick={() => setCurrentStep(1)}
                className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-white px-4 py-2.5 rounded-lg"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                onClick={() => setCurrentStep(3)}
                data-tv-focusable="true"
                disabled={selectedIndustries.length === 0}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-sm shadow-electric-glow transition-all disabled:opacity-50"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ==================== STEP 3: SELECT CONTENT TYPE ==================== */}
        {currentStep === 3 && (
          <div className="bg-[#10121b]/95 border border-[#222738] rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-xl animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#202538] gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Step 3 of 5</span>
                <h2 className="text-2xl sm:text-3xl font-display font-black text-white mt-1">
                  Select Content Type
                </h2>
                <p className="text-xs sm:text-sm text-gray-400 mt-1">
                  Choose what formats you love exploring (Multiple selections allowed).
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSelectedContentTypes(['MOVIES', 'WEB SERIES', 'DOCUMENTARY'])}
                  className="px-3 py-1.5 rounded-lg bg-[#181a26] hover:bg-[#202436] text-xs font-semibold text-gray-300 border border-[#2d3247] transition-colors"
                >
                  Select All
                </button>
                <button
                  onClick={() => setSelectedContentTypes(['MOVIES'])}
                  className="px-3 py-1.5 rounded-lg bg-[#181a26] hover:bg-[#202436] text-xs font-semibold text-gray-300 border border-[#2d3247] transition-colors"
                >
                  Reset
                </button>
              </div>
            </div>

            {/* 3 Primary Content Type Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
              {contentTypeCards.map((ct) => {
                const isSelected = selectedContentTypes.includes(ct.id);
                const Icon = ct.icon;
                return (
                  <div
                    key={ct.id}
                    onClick={() => toggleContentType(ct.id)}
                    data-tv-focusable="true"
                    tabIndex={0}
                    className={`relative rounded-2xl overflow-hidden cursor-pointer border-2 transition-all flex flex-col justify-between p-5 min-h-[200px] ${
                      isSelected
                        ? 'border-cyan-400 bg-cyan-950/20 shadow-electric-glow'
                        : 'border-[#222738] bg-[#141722] hover:border-gray-600'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-black/60 flex items-center justify-center text-cyan-400 border border-cyan-500/30">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center border ${
                        isSelected ? 'bg-cyan-400 text-black border-cyan-300' : 'border-gray-600'
                      }`}>
                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </div>

                    <div className="mt-6">
                      <h3 className="text-white font-extrabold text-base tracking-wide">{ct.name}</h3>
                      <p className="text-xs text-gray-400 mt-1 leading-relaxed">{ct.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#202538]">
              <button
                onClick={() => setCurrentStep(2)}
                className="flex items-center gap-2 text-xs font-bold text-gray-400 hover:text-white px-4 py-2.5 rounded-lg"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                onClick={() => setCurrentStep(4)}
                data-tv-focusable="true"
                disabled={selectedContentTypes.length === 0}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-sm shadow-electric-glow transition-all disabled:opacity-50"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ==================== STEP 4: AUTHENTICATION (STAGE 1) ==================== */}
        {currentStep === 4 && (
          <div className="bg-[#10121b]/95 border border-[#222738] rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-xl animate-in fade-in duration-300 max-w-lg mx-auto">
            <div className="text-center pb-6 border-b border-[#202538]">
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Step 4 of 5</span>
              <h2 className="text-2xl sm:text-3xl font-display font-black text-white mt-1">
                {authMode === 'signup' ? 'Create Your Account' : authMode === 'login' ? 'Welcome Back' : 'Reset Password'}
              </h2>
              <p className="text-xs sm:text-sm text-gray-400 mt-1">
                {authMode === 'signup'
                  ? 'Sign up to synchronize your Watchlist and personal AI recommendations.'
                  : authMode === 'login'
                  ? 'Sign in to access your personal library and continue watching.'
                  : 'Enter your registered email to receive a password reset link.'}
              </p>
            </div>

            {/* Error or Success notification */}
            {authError && (
              <div className="mt-4 p-3 rounded-xl bg-red-950/60 border border-red-700/50 text-red-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{authError}</span>
              </div>
            )}
            {authSuccess && (
              <div className="mt-4 p-3 rounded-xl bg-emerald-950/60 border border-emerald-700/50 text-emerald-300 text-xs flex items-center gap-2">
                <Check className="w-4 h-4 flex-shrink-0" />
                <span>{authSuccess}</span>
              </div>
            )}

            {/* Google Authentication Button */}
            {authMode !== 'forgot' && (
              <div className="mt-6">
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  disabled={authLoading}
                  data-tv-focusable="true"
                  className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-xl bg-white text-gray-800 font-bold text-xs sm:text-sm hover:bg-gray-100 transition-all shadow-md"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </button>

                <div className="flex items-center my-5">
                  <div className="flex-1 border-t border-[#232738]" />
                  <span className="px-3 text-[11px] uppercase tracking-wider text-gray-500 font-semibold">Or with email</span>
                  <div className="flex-1 border-t border-[#232738]" />
                </div>
              </div>
            )}

            {/* Email & Password Form */}
            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authMode === 'signup' && (
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Display Name</label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="e.g. Tony Stark"
                      value={authDisplayName}
                      onChange={(e) => setAuthDisplayName(e.target.value)}
                      data-tv-focusable="true"
                      className="w-full bg-[#161824] text-white text-xs sm:text-sm rounded-xl pl-10 pr-4 py-3 border border-[#262b3d] focus:border-cyan-400 focus:outline-none"
                    />
                    <User className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Email Address</label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={authEmail}
                    onChange={(e) => setAuthEmail(e.target.value)}
                    data-tv-focusable="true"
                    className="w-full bg-[#161824] text-white text-xs sm:text-sm rounded-xl pl-10 pr-4 py-3 border border-[#262b3d] focus:border-cyan-400 focus:outline-none"
                  />
                  <Mail className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {authMode !== 'forgot' && (
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-semibold text-gray-300">Password</label>
                    {authMode === 'login' && (
                      <button
                        type="button"
                        onClick={() => setAuthMode('forgot')}
                        className="text-[11px] text-cyan-400 hover:underline"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      data-tv-focusable="true"
                      className="w-full bg-[#161824] text-white text-xs sm:text-sm rounded-xl pl-10 pr-4 py-3 border border-[#262b3d] focus:border-cyan-400 focus:outline-none"
                    />
                    <Lock className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={authLoading}
                data-tv-focusable="true"
                className="w-full py-3.5 px-4 rounded-xl bg-cyan-400 hover:bg-cyan-300 disabled:bg-gray-800 disabled:text-gray-500 text-black font-extrabold text-sm shadow-electric-glow transition-all mt-2"
              >
                {authLoading ? 'Verifying...' : authMode === 'signup' ? 'Sign Up & Continue' : authMode === 'login' ? 'Sign In' : 'Send Reset Link'}
              </button>
            </form>

            {/* Toggle Modes */}
            <div className="text-center pt-5 border-t border-[#202538] mt-5 text-xs text-gray-400">
              {authMode === 'signup' ? (
                <p>
                  Already have an account?{' '}
                  <button onClick={() => setAuthMode('login')} className="text-cyan-400 font-bold hover:underline">
                    Sign In
                  </button>
                </p>
              ) : (
                <p>
                  Don't have an account?{' '}
                  <button onClick={() => setAuthMode('signup')} className="text-cyan-400 font-bold hover:underline">
                    Create One
                  </button>
                </p>
              )}
            </div>
          </div>
        )}

        {/* ==================== STEP 5: PROFILE SETUP (STAGE 2) ==================== */}
        {currentStep === 5 && (
          <div className="bg-[#10121b]/95 border border-[#222738] rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-xl animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-[#202538] gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-cyan-400">Step 5 of 5</span>
                <h2 className="text-2xl sm:text-3xl font-display font-black text-white mt-1">
                  Complete Your Cinephile Profile
                </h2>
                <p className="text-xs sm:text-sm text-gray-400 mt-1">
                  Personalize your profile or skip to dive straight into the catalogue.
                </p>
              </div>

              {/* SKIP FOR NOW BUTTON */}
              <button
                onClick={handleSkip}
                data-tv-focusable="true"
                className="px-5 py-2.5 rounded-xl border border-gray-600 hover:border-gray-400 text-gray-300 hover:text-white font-bold text-xs uppercase tracking-wider transition-colors"
              >
                SKIP FOR NOW
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
              
              {/* Left Column: Avatar & Basic Info */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-2">Choose Avatar</label>
                  <div className="flex items-center gap-3">
                    {avatarsList.map((av, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setSelectedAvatar(av)}
                        className={`relative rounded-full overflow-hidden p-0.5 border-2 transition-all ${
                          selectedAvatar === av ? 'border-cyan-400 shadow-electric-glow scale-110' : 'border-transparent opacity-60 hover:opacity-100'
                        }`}
                      >
                        <img src={av} alt="Avatar" className="w-12 h-12 rounded-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Display Name</label>
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={displayName}
                    onChange={(e) => setDisplayName(e.target.value)}
                    className="w-full bg-[#161824] text-white text-xs sm:text-sm rounded-xl px-4 py-2.5 border border-[#262b3d] focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Username</label>
                  <input
                    type="text"
                    placeholder="cinema_handle"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-[#161824] text-white text-xs sm:text-sm rounded-xl px-4 py-2.5 border border-[#262b3d] focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Favourite Actors</label>
                  <input
                    type="text"
                    placeholder="Robert Downey Jr., Shah Rukh Khan, Prabhas..."
                    value={favActors}
                    onChange={(e) => setFavActors(e.target.value)}
                    className="w-full bg-[#161824] text-white text-xs sm:text-sm rounded-xl px-4 py-2.5 border border-[#262b3d] focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Favourite Directors</label>
                  <input
                    type="text"
                    placeholder="Christopher Nolan, S. S. Rajamouli..."
                    value={favDirectors}
                    onChange={(e) => setFavDirectors(e.target.value)}
                    className="w-full bg-[#161824] text-white text-xs sm:text-sm rounded-xl px-4 py-2.5 border border-[#262b3d] focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Right Column: Genres & Languages */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-2">Favourite Genres</label>
                  <div className="flex flex-wrap gap-2">
                    {availableGenres.map((g) => {
                      const selected = selectedGenres.includes(g);
                      return (
                        <button
                          key={g}
                          type="button"
                          onClick={() => {
                            setSelectedGenres(
                              selected ? selectedGenres.filter(i => i !== g) : [...selectedGenres, g]
                            );
                          }}
                          className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-all ${
                            selected
                              ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 shadow-sm'
                              : 'bg-[#161824] border-[#272c3d] text-gray-400 hover:text-white'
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
                    {availableLanguages.map((l) => {
                      const selected = selectedLanguages.includes(l);
                      return (
                        <button
                          key={l}
                          type="button"
                          onClick={() => {
                            setSelectedLanguages(
                              selected ? selectedLanguages.filter(i => i !== l) : [...selectedLanguages, l]
                            );
                          }}
                          className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-all ${
                            selected
                              ? 'bg-blue-600/30 border-blue-400 text-blue-300 shadow-sm'
                              : 'bg-[#161824] border-[#272c3d] text-gray-400 hover:text-white'
                          }`}
                        >
                          {l}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-cyan-950/30 border border-cyan-800/40 text-xs text-cyan-300 space-y-1">
                  <p className="font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Personalization Ready
                  </p>
                  <p className="text-gray-400 text-[11px]">
                    Your cinema industries ({selectedIndustries.join(', ')}) and preferred formats ({selectedContentTypes.join(', ')}) are saved to your profile.
                  </p>
                </div>
              </div>

            </div>

            <div className="flex items-center justify-between pt-4 border-t border-[#202538]">
              <button
                onClick={handleSkip}
                className="text-xs font-bold text-gray-400 hover:text-white px-4 py-2.5 rounded-lg"
              >
                Skip for now
              </button>
              <button
                onClick={handleProfileFinish}
                data-tv-focusable="true"
                className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-black font-extrabold text-sm shadow-electric-glow transition-all hover:scale-105"
              >
                <span>Enter DRAMA INDUSTRIES</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
