'use client';

import { sharedContent } from '@/content/shared';

import { site, navigation } from "@/content/site";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';


export default function Header() {
  const pathname = usePathname().replace(/\/$/, '') || '/';
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => { setOpenPath(null); }, [pathname]);
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && open) {
        setOpenPath(null);
        menuButton.current?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onResize = (event: MediaQueryListEvent) => { if (event.matches) setOpenPath(null); };
    window.addEventListener('keydown', close);
    desktop.addEventListener('change', onResize);
    return () => {
      window.removeEventListener('keydown', close);
      desktop.removeEventListener('change', onResize);
    };
  }, [open]);
  const consultation = <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary px-6 py-3 text-base rounded-sm">{sharedContent.actions.bookConsultation}</a>;
  return <header id="site-nav" className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b hr-line">
    <div className="max-w-8xl mx-auto px-6 lg:px-12 h-20 lg:h-24 flex items-center justify-between">
      <Link href="/" onClick={() => setOpenPath(null)} className="flex items-center shrink-0" aria-label={sharedContent.header.ariaLabelDiaganaLawHome}><img src="/assets/logo.png" alt={sharedContent.header.altDiaganaLawLogo} className="h-10 sm:h-14 lg:h-20 w-auto object-contain" /></Link>
      <nav className="hidden lg:flex items-center gap-8 text-base font-medium" aria-label={sharedContent.header.ariaLabelPrimaryNavigation}>
        {navigation.map(([href, label]) => <Link key={href} href={href} className={`nav-link pb-1 ${pathname === href ? 'active' : ''}`} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>)}
      </nav>
      <div className="hidden lg:block">{consultation}</div>
      <button ref={menuButton} id="menu-btn" type="button" aria-expanded={open} aria-controls="mobile-menu" className="lg:hidden p-2 -mr-2" aria-label={open ? sharedContent.header.closeMenu : sharedContent.header.openMenu} onClick={() => setOpenPath(open ? null : pathname)}>
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={open ? 'M6 18L18 6M6 6l12 12' : 'M4 7h16M4 12h16M4 17h16'} /></svg>
      </button>
    </div>
    <div id="mobile-menu" data-open={open} inert={!open} className="lg:hidden border-t hr-line px-6">
      <nav className="flex flex-col py-4 gap-4 text-base font-medium" aria-label={sharedContent.header.ariaLabelMobileNavigation}>
        {navigation.map(([href, label]) => <Link key={href} href={href} onClick={() => setOpenPath(null)} className={pathname === href ? 'active' : ''} aria-current={pathname === href ? 'page' : undefined}>{label}</Link>)}
        {consultation}
      </nav>
    </div>
  </header>;
}
