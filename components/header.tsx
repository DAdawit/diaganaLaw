'use client';

import { sharedContent } from '@/content/shared';
import { site, navigation } from '@/content/site';
import { useT } from '@/lib/i18n';
import LanguageSwitcher from '@/components/language-switcher';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export default function Header() {
  const { t } = useT();
  const pathname = usePathname().replace(/\/$/, '') || '/';
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => { setOpenPath(null); }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        setOpenPath(null);
        menuButton.current?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 1280px)');
    const onResize = (event: MediaQueryListEvent) => { if (event.matches) setOpenPath(null); };
    window.addEventListener('keydown', close);
    desktop.addEventListener('change', onResize);
    return () => {
      window.removeEventListener('keydown', close);
      desktop.removeEventListener('change', onResize);
    };
  }, [open]);

  const consultation = (
    <a
      href={site.bookingUrl}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => setOpenPath(null)}
      className="btn-primary px-4 py-2 text-sm rounded-sm"
    >
      {t(sharedContent.actions.bookConsultation)}
    </a>
  );

  return (
    <>
      <header
        id="site-nav"
        className={`fixed top-0 left-0 right-0 z-50 border-b backdrop-blur-xl backdrop-saturate-150 transition-[background-color,border-color,box-shadow] duration-300 ${
          open || scrolled
            ? 'bg-white/90 border-navy-100/80 shadow-[0_12px_32px_-18px_rgba(17,30,54,0.4),inset_0_1px_0_rgba(255,255,255,0.7)]'
            : 'bg-white/65 border-white/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]'
        }`}
      >
        <div className="max-w-8xl mx-auto px-5 sm:px-6 lg:px-12 h-14 lg:h-16 flex items-center justify-between gap-4">
          <Link href="/" onClick={() => setOpenPath(null)} className="flex items-center shrink-0" aria-label={t(sharedContent.header.ariaLabelDiaganaLawHome)}>
            <Image
              src="/assets/logo.png"
              alt={t(sharedContent.header.altDiaganaLawLogo)}
              width={586}
              height={425}
              priority
              className="h-8 lg:h-11 w-auto object-contain"
            />
          </Link>
          <nav className="hidden xl:flex items-center gap-5 text-sm font-medium" aria-label={t(sharedContent.header.ariaLabelPrimaryNavigation)}>
            {navigation.map(([href, label]) => (
              <Link key={href} href={href} className={`nav-link pb-1 ${isActive(href) ? 'active' : ''}`} aria-current={isActive(href) ? 'page' : undefined}>
                {t(label)}
              </Link>
            ))}
          </nav>
          <div className="hidden xl:flex items-center gap-3 shrink-0">
            <LanguageSwitcher />
            {consultation}
          </div>
          <div className="flex xl:hidden items-center gap-2">
            <LanguageSwitcher />
            <button
              ref={menuButton}
              id="menu-btn"
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="p-2 -mr-2"
              aria-label={open ? t(sharedContent.header.closeMenu) : t(sharedContent.header.openMenu)}
              onClick={() => setOpenPath(open ? null : pathname)}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={open ? 'M6 18L18 6M6 6l12 12' : 'M4 7h16M4 12h16M4 17h16'} />
              </svg>
            </button>
          </div>
        </div>
        <div id="mobile-menu" data-open={open} inert={!open} className="xl:hidden border-t hr-line px-6">
          <nav className="flex flex-col py-4 gap-4 text-base font-medium" aria-label={t(sharedContent.header.ariaLabelMobileNavigation)}>
            {navigation.map(([href, label]) => (
              <Link key={href} href={href} onClick={() => setOpenPath(null)} className={isActive(href) ? 'active' : ''} aria-current={isActive(href) ? 'page' : undefined}>
                {t(label)}
              </Link>
            ))}
            {consultation}
          </nav>
        </div>
      </header>
      <div
        aria-hidden="true"
        onClick={() => setOpenPath(null)}
        className={`fixed inset-0 z-40 bg-navy-950/25 backdrop-blur-[2px] transition-opacity duration-300 xl:hidden ${
          open ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
    </>
  );
}
