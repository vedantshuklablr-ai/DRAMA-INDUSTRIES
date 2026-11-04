'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function RootPage() {
  const router = useRouter();
  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (!isLoading) {
      if (user && user.onboardingCompleted) {
        router.replace('/browse');
      } else {
        router.replace('/onboarding');
      }
    }
  }, [user, isLoading, router]);

  return (
    <div className="min-h-screen bg-[#08090c] flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-600 to-red-600 p-[2px] shadow-electric-glow animate-pulse">
          <div className="w-full h-full bg-[#08090c] rounded-[14px] flex items-center justify-center">
            <span className="font-display font-black text-2xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              DI
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-semibold text-gray-400 tracking-widest uppercase">
            Loading DRAMA INDUSTRIES...
          </span>
        </div>
      </div>
    </div>
  );
}
