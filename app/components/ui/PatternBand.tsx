'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';

const tiles = [
  ['bg-sun', 'bg-ink'],
  ['bg-ink', 'bg-sky'],
  ['bg-white', 'bg-sun'],
  ['bg-sky', 'bg-white'],
  ['bg-ink', 'bg-sun'],
  ['bg-sun', 'bg-sky'],
  ['bg-sky', 'bg-ink'],
  ['bg-white', 'bg-sky'],
  ['bg-ink', 'bg-white'],
  ['bg-sun', 'bg-ink'],
  ['bg-sky', 'bg-sun'],
  ['bg-white', 'bg-ink'],
];

const spring = { stiffness: 110, damping: 17 };

/** The logo circles cut into quarters. Each tile turns as the band crosses the screen. */
export default function PatternBand() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  // Whole quarter turns only, so the tiles always come to rest in a clean pattern.
  const quarter = useSpring(useTransform(scrollYProgress, (p) => Math.round(p * 4) * 90), spring);
  const back = useSpring(useTransform(scrollYProgress, (p) => Math.round(0.5 - p * 5) * 90), spring);
  const half = useSpring(useTransform(scrollYProgress, (p) => Math.round(1 + p * 3) * 90), spring);
  const turns = [quarter, back, half];

  return (
    <div ref={ref} aria-hidden="true" className="grid grid-cols-6 overflow-hidden md:grid-cols-12">
      {tiles.map(([ground, shape], i) => (
        <div key={i} className={cn('aspect-square overflow-hidden', ground)}>
          <motion.div className={cn('size-full rounded-tl-[100%]', shape)} style={{ rotate: turns[i % 3] }} />
        </div>
      ))}
    </div>
  );
}
