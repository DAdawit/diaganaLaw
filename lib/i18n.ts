'use client';

import useAppStore, { type Language } from '@/store/useAppStore';

export type { Language };

export interface Localized<T = string> {
  en: T;
  fr: T;
}

export const LANGUAGES = [
  { value: 'en', label: 'English', short: 'EN', dir: 'ltr' },
  { value: 'fr', label: 'Français', short: 'FR', dir: 'ltr' },
] as const;

export function languageTranslate<E, F>(lang: Language, node: { en: E; fr: F }): E | F;
export function languageTranslate<T>(lang: Language, node: T): T;
export function languageTranslate(lang: Language, node: unknown): unknown {
  if (node && typeof node === 'object' && 'en' in node && 'fr' in node) {
    const localized = node as { en: unknown; fr: unknown };
    return localized[lang] ?? localized.en;
  }
  return node;
}

export function useT() {
  const language = useAppStore((state) => state.language);
  const setLanguage = useAppStore((state) => state.setLanguage);
  function t<E, F>(node: { en: E; fr: F }): E | F;
  function t<T>(node: T): T;
  function t(node: unknown): unknown {
    return languageTranslate(language, node);
  }
  return { language, setLanguage, t };
}
