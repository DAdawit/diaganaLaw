'use client';

import useAppStore from '@/store/useAppStore';
import { LANGUAGES } from '@/lib/i18n';

export default function LanguageSwitcher({ className = '' }: { className?: string }) {
  const language = useAppStore((state) => state.language);
  const setLanguage = useAppStore((state) => state.setLanguage);

  return (
    <div
      role="group"
      aria-label={language === 'fr' ? 'Sélectionner la langue' : 'Select language'}
      className={`inline-flex items-center rounded-sm border hr-line bg-navy-50/70 p-0.5 text-xs font-mono font-semibold ${className}`}
    >
      {LANGUAGES.map((item) => {
        const active = language === item.value;
        return (
          <button
            key={item.value}
            type="button"
            onClick={() => setLanguage(item.value)}
            aria-pressed={active}
            aria-label={item.label}
            className={`px-2.5 py-1.5 rounded-sm transition-colors ${
              active
                ? 'bg-navy-900 text-white'
                : 'text-neutral-600 hover:text-navy-900'
            }`}
          >
            {item.short}
          </button>
        );
      })}
    </div>
  );
}
