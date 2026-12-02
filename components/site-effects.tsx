'use client';

import { sharedContent } from '@/content/shared';
import { useT } from '@/lib/i18n';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function SiteEffects() {
  const { t } = useT();
  const pathname = usePathname();
  const back = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const onScroll = () => {
      const top = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
      document.getElementById('site-nav')?.classList.toggle('scrolled', top > 8);
      back.current?.classList.toggle('visible', top > 240);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true, signal });
    document.addEventListener('scroll', onScroll, { capture: true, passive: true, signal });
    document.querySelectorAll<HTMLElement>('.card-interactive').forEach(card => {
      card.addEventListener('mousemove', event => {
        const bounds = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${event.clientX - bounds.left}px`);
        card.style.setProperty('--mouse-y', `${event.clientY - bounds.top}px`);
      }, { signal });
    });
    const highlight = () => {
      let id: string;
      try { id = decodeURIComponent(window.location.hash.slice(1)); } catch { return; }
      const target = document.getElementById(id);
      if (target) { target.classList.remove('anchor-highlight'); void target.offsetWidth; target.classList.add('anchor-highlight'); }
    };
    window.addEventListener('hashchange', highlight, { signal });
    timers.push(setTimeout(highlight, 450));
    const filters = document.querySelectorAll<HTMLButtonElement>('[data-insight-filter]');
    filters.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.insightFilter === 'all'));
      button.addEventListener('click', () => {
        filters.forEach(filter => {
          const active = filter === button;
          filter.setAttribute('aria-pressed', String(active));
          ['bg-navy-700', 'text-white', 'border-navy-700'].forEach(cls => filter.classList.toggle(cls, active));
          ['bg-white', 'text-navy-700'].forEach(cls => filter.classList.toggle(cls, !active));
        });
        document.querySelectorAll<HTMLElement>('[data-insight-category]').forEach(card => {
          card.style.display = button.dataset.insightFilter === 'all' || button.dataset.insightFilter === card.dataset.insightCategory ? '' : 'none';
        });
      }, { signal });
    });
    return () => { controller.abort(); timers.forEach(clearTimeout); };
  }, [pathname]);
  return (
    <button
      id="back-to-top"
      aria-label={t(sharedContent.siteEffects.ariaLabelBackToTop)}
      ref={back}
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}
    >
      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
}
