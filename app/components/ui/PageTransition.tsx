'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Loader from './Loader';

const EASE = 'cubic-bezier(0.65, 0, 0.35, 1)';
const COVER_MS = 380;
const LIFT_MS = 620;
/** Never leave a visitor behind the curtain if a page fails to load. */
const GIVE_UP_MS = 8000;

/** Pages that use a different layout, so the curtain could not lift again. */
const OUTSIDE = /^\/(admin|api|landing-page)(\/|$)|\.\w+$/;

/** A yellow circle opens from the clicked link, the page changes behind it, then it lifts away. */
export default function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const curtain = useRef<HTMLDivElement>(null);
  const covering = useRef(false);
  const giveUp = useRef<number | undefined>(undefined);
  const [slow, setSlow] = useState(false);
  const slowTimer = useRef<number | undefined>(undefined);

  const lift = useCallback(() => {
    if (!covering.current || !curtain.current) return;
    covering.current = false;
    window.clearTimeout(giveUp.current);
    window.clearTimeout(slowTimer.current);
    const el = curtain.current;
    const animation = el.animate(
      { clipPath: ['circle(150vmax at 50% 0)', 'circle(0 at 50% 0)'] },
      { duration: LIFT_MS, easing: EASE, fill: 'forwards' }
    );
    animation.onfinish = () => {
      setSlow(false);
      if (covering.current) return;
      el.style.visibility = 'hidden';
      el.getAnimations().forEach((a) => a.cancel());
    };
  }, []);

  useEffect(lift, [pathname, lift]);

  // The first-visit intro is over: later headlines must not keep waiting for it.
  useEffect(() => {
    const timer = window.setTimeout(() => {
      document.documentElement.dataset.intro = 'seen';
    }, 2500);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element).closest?.('a');
      const el = curtain.current;
      if (!link || !el || link.target === '_blank' || link.hasAttribute('download')) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
      if (OUTSIDE.test(url.pathname) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      event.preventDefault(); // next/link stands down when the default is prevented
      if (covering.current) return;
      covering.current = true;

      const href = url.pathname + url.search + url.hash;
      router.prefetch(href);

      const box = link.getBoundingClientRect();
      const x = event.clientX || box.left + box.width / 2;
      const y = event.clientY || box.top + box.height / 2;
      el.style.visibility = 'visible';
      el.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(150vmax at ${x}px ${y}px)`] },
        { duration: COVER_MS, easing: EASE, fill: 'forwards' }
      );
      window.setTimeout(() => router.push(href), COVER_MS);
      slowTimer.current = window.setTimeout(() => setSlow(true), COVER_MS + 200);
      giveUp.current = window.setTimeout(lift, GIVE_UP_MS);
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [router, lift]);

  return (
    <div ref={curtain} className="invisible fixed inset-0 z-[45] grid place-items-center bg-sun">
      {slow && <Loader label="Loading page" />}
    </div>
  );
}
