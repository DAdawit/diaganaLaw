'use client';

import { useEffect } from 'react';
import useAppStore from '@/store/useAppStore';

export default function LocalePathSync() {
  const language = useAppStore((state) => state.language);
  const setLanguage = useAppStore((state) => state.setLanguage);

  // Restore saved language on client mount (prevents SSR/static hydration mismatch)
  useEffect(() => {
    try {
      const saved = localStorage.getItem('language');
      if ((saved === 'en' || saved === 'fr') && saved !== language) {
        setLanguage(saved);
      }
    } catch {
      // Ignore storage access errors
    }
    // Run once on mount to hydrate saved preference
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep <html lang="..."> and dir="ltr" in sync with the current language
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = 'ltr';
  }, [language]);

  return null;
}
