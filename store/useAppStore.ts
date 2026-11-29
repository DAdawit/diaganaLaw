import { create } from 'zustand';

export type Language = 'en' | 'fr';

interface AppState {
  language: Language;
  setLanguage: (language: Language) => void;
  getLanguage: () => Language;
}

const useAppStore = create<AppState>((set, get) => ({
  // Default to English for consistent initial static rendering / hydration
  language: 'en',

  setLanguage: (language: Language) => {
    set({ language });
    try {
      localStorage.setItem('language', language);
    } catch {
      // Safe fallback if localStorage is blocked
    }
  },

  getLanguage: () => get().language,
}));

export default useAppStore;
