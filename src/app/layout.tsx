import type { Metadata } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { PreferencesProvider } from '@/context/PreferencesContext';
import { TVModeProvider } from '@/context/TVModeContext';
import { Navbar } from '@/components/Navbar';
import { MobileBottomNav } from '@/components/MobileBottomNav';
import { TVNavGuide } from '@/components/TVNavGuide';
import { Footer } from '@/components/Footer';

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap'
});

const outfit = Outfit({ 
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap'
});

export const metadata: Metadata = {
  title: 'DRAMA INDUSTRIES — ONE DESTINATION. EVERY STORY.',
  description: 'Premium streaming platform uniting Marvel Universe, Hollywood, Bollywood, and Tollywood cinema with conversational JAVA AI companion.',
  keywords: ['streaming', 'movies', 'series', 'documentary', 'marvel', 'mcu', 'hollywood', 'bollywood', 'tollywood', 'drama industries'],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#08090c',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} dark`}>
      <body className="bg-[#08090c] text-gray-100 min-h-screen flex flex-col font-sans antialiased selection:bg-cyan-500 selection:text-black">
        <AuthProvider>
          <PreferencesProvider>
            <TVModeProvider>
              <TVNavGuide />
              <Navbar />
              <main className="flex-1 w-full flex flex-col">
                {children}
              </main>
              <Footer />
              <MobileBottomNav />
            </TVModeProvider>
          </PreferencesProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
