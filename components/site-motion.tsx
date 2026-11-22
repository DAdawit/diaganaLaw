'use client';

import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { animate, inView, motion, useReducedMotion, useScroll } from 'framer-motion';

export default function SiteMotion({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  // Remount the scoped controller with each route, including client navigation.
  return <PageMotion key={pathname}>{children}</PageMotion>;
}

function PageMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  useLayoutEffect(() => {
    const root = scope.current;
    if (!root || reducedMotion || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const animations: ReturnType<typeof animate>[] = [];
    const stops: (() => void)[] = [];
    const originals = new Map<HTMLElement, { opacity: string; translate: string }>();
    const pending = new Set<HTMLElement>();
    const reveal = (element: HTMLElement, delay = 0) => {
      if (!pending.delete(element)) return;
      element.dataset.motionState = 'entering';
      animations.push(animate(element, { opacity: 1, translate: '0px 0px' }, {
        duration: 0.85, delay, ease: [0.22, 1, 0.36, 1],
        onComplete: () => { element.dataset.motionState = 'visible'; },
      }));
    };
    const prepare = () => {
      root.querySelectorAll<HTMLElement>('.hero-in, .reveal, .reveal-stagger > *').forEach(element => {
        if (originals.has(element)) return;
        // Avoid hiding an entire tall section around independently animated cards.
        if (element.classList.contains('reveal') && element.querySelector('.reveal-stagger')) return;
        originals.set(element, { opacity: element.style.opacity, translate: element.style.translate });
        element.style.opacity = '0';
        element.style.translate = '0px 36px';
        element.dataset.motionState = 'pending';
        pending.add(element);
        if (element.classList.contains('hero-in')) {
          const step = Number(element.className.match(/hero-in-(\d+)/)?.[1] ?? 1);
          reveal(element, Math.min(step - 1, 4) * 0.1);
        } else {
          const isCard = element.parentElement?.classList.contains('reveal-stagger');
          const index = isCard ? Array.from(element.parentElement!.children).indexOf(element) : 0;
          stops.push(inView(element, () => { reveal(element, (index % 3) * 0.1); }, {
            amount: 'some', margin: '0px 0px -80px 0px',
          }));
        }
      });
    };
    prepare();
    // Also register content arriving through App Router streaming.
    const observer = new MutationObserver(prepare);
    observer.observe(root, { childList: true, subtree: true });
    const onFocus = (event: FocusEvent) => {
      pending.forEach(element => {
        if (event.target instanceof Node && element.contains(event.target)) {
          pending.delete(element);
          element.style.opacity = '1';
          element.style.translate = 'none';
          element.dataset.motionState = 'visible';
        }
      });
    };
    root.addEventListener('focusin', onFocus);
    return () => {
      observer.disconnect();
      root.removeEventListener('focusin', onFocus);
      stops.forEach(stop => stop());
      animations.forEach(animation => animation.cancel());
      originals.forEach((style, element) => {
        element.style.opacity = style.opacity;
        element.style.translate = style.translate;
        delete element.dataset.motionState;
      });
    };
  }, [reducedMotion]);

  return <>
    <div ref={scope} className="contents">{children}</div>
    <motion.div id="scroll-progress" aria-hidden="true" style={{ scaleX: scrollYProgress }} />
  </>;
}
