'use client';

import { useEffect, useId, useRef, useState } from 'react';
import useAppStore, { type Language } from '@/store/useAppStore';

const LANGUAGE_OPTIONS: readonly { value: Language; label: string; short: string; flag: string }[] = [
  { value: 'en', label: 'English', short: 'EN', flag: '/usa.png' },
  { value: 'fr', label: 'Français', short: 'FR', flag: '/france.png' },
];

export default function LanguageSwitcher({ className = '' }: { className?: string }) {
  const language = useAppStore((state) => state.language);
  const setLanguage = useAppStore((state) => state.setLanguage);
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const listboxId = useId();

  const current = LANGUAGE_OPTIONS.find((opt) => opt.value === language) ?? LANGUAGE_OPTIONS[0];
  const across = language === 'fr';

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const index = LANGUAGE_OPTIONS.findIndex((option) => option.value === language);
    optionRefs.current[index < 0 ? 0 : index]?.focus();
  }, [open, language]);

  const handleSelect = (value: Language) => {
    setLanguage(value);
    setOpen(false);
    buttonRef.current?.focus();
  };

  const handleListKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (!open) return;
    const count = LANGUAGE_OPTIONS.length;
    const currentIndex = optionRefs.current.findIndex((option) => option === document.activeElement);

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const next = currentIndex < 0 ? (step === 1 ? 0 : count - 1) : (currentIndex + step + count) % count;
      optionRefs.current[next]?.focus();
    } else if (event.key === 'Home') {
      event.preventDefault();
      optionRefs.current[0]?.focus();
    } else if (event.key === 'End') {
      event.preventDefault();
      optionRefs.current[count - 1]?.focus();
    }
  };

  return (
    <div ref={containerRef} className={`relative inline-block text-left ${className}`} onKeyDown={handleListKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-label={across ? 'Sélectionner la langue' : 'Select language'}
        className="inline-flex items-center gap-2 rounded-sm border hr-line bg-white hover:bg-navy-50/70 px-2.5 py-2 text-xs font-mono font-semibold text-navy-900 transition-colors"
      >
        <img src={current.flag} alt="" aria-hidden="true" className="w-4 h-3 object-cover rounded-[1px]" />
        <span>{current.short}</span>
        <svg
          className={`w-3.5 h-3.5 text-neutral-500 transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <ul
          id={listboxId}
          role="listbox"
          aria-label={across ? 'Langues disponibles' : 'Available languages'}
          className="absolute right-0 mt-1.5 w-36 rounded-sm border hr-line bg-white shadow-lg py-1 z-50"
        >
          {LANGUAGE_OPTIONS.map((option, index) => {
            const active = option.value === language;
            return (
              <li key={option.value} role="none">
                <button
                  ref={(element) => { optionRefs.current[index] = element; }}
                  type="button"
                  role="option"
                  aria-selected={active}
                  tabIndex={active ? 0 : -1}
                  onClick={() => handleSelect(option.value)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-navy-50 text-navy-900 font-semibold'
                      : 'text-neutral-700 hover:bg-navy-50/60 hover:text-navy-900'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <img src={option.flag} alt="" aria-hidden="true" className="w-4 h-3 object-cover rounded-[1px]" />
                    <span>{option.label}</span>
                  </span>
                  {active && (
                    <svg className="w-3.5 h-3.5 text-navy-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
