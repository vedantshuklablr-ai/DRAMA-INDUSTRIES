'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

interface TVModeContextType {
  isTVMode: boolean;
  toggleTVMode: () => void;
  focusedIndex: number;
  setFocusedIndex: (idx: number) => void;
}

const TVModeContext = createContext<TVModeContextType | undefined>(undefined);

export const TVModeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isTVMode, setIsTVMode] = useState<boolean>(false);
  const [focusedIndex, setFocusedIndex] = useState<number>(0);

  // Auto-detect Smart TV User Agents or enable if previously toggled
  useEffect(() => {
    try {
      const isTVUserAgent = /SmartTV|GoogleTV|AppleTV|HbbTV|POV_TV|NETTV|WebOS|Tizen|Viera|Bravia/i.test(
        navigator.userAgent
      );
      const savedPref = localStorage.getItem('drama_tv_mode');
      if (savedPref !== null) {
        setIsTVMode(savedPref === 'true');
      } else if (isTVUserAgent) {
        setIsTVMode(true);
      }
    } catch (e) {
      // ignore
    }
  }, []);

  const toggleTVMode = () => {
    setIsTVMode(prev => {
      const next = !prev;
      localStorage.setItem('drama_tv_mode', String(next));
      return next;
    });
  };

  // Keyboard remote control navigation when TV mode is active
  useEffect(() => {
    if (!isTVMode) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      const focusableElements = Array.from(
        document.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"]), [data-tv-focusable="true"]'
        )
      ).filter(el => el.offsetParent !== null && !el.hasAttribute('disabled'));

      if (focusableElements.length === 0) return;

      const currentFocused = document.activeElement as HTMLElement;
      let currentIndex = focusableElements.indexOf(currentFocused);

      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          e.preventDefault();
          const nextIndex = currentIndex < focusableElements.length - 1 ? currentIndex + 1 : 0;
          focusableElements[nextIndex]?.focus();
          focusableElements[nextIndex]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setFocusedIndex(nextIndex);
          break;

        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault();
          const prevIndex = currentIndex > 0 ? currentIndex - 1 : focusableElements.length - 1;
          focusableElements[prevIndex]?.focus();
          focusableElements[prevIndex]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setFocusedIndex(prevIndex);
          break;

        case 'Enter':
          if (currentFocused && currentFocused !== document.body) {
            currentFocused.click();
          }
          break;

        case 'Backspace':
        case 'Escape':
          window.history.back();
          break;

        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isTVMode]);

  return (
    <TVModeContext.Provider value={{ isTVMode, toggleTVMode, focusedIndex, setFocusedIndex }}>
      <div className={isTVMode ? 'tv-mode-active text-xl' : ''}>
        {children}
      </div>
    </TVModeContext.Provider>
  );
};

export const useTVMode = () => {
  const context = useContext(TVModeContext);
  if (!context) {
    throw new Error('useTVMode must be used within a TVModeProvider');
  }
  return context;
};
