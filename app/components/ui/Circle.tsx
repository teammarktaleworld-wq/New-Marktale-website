'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';

/**
 * One of the two circles from the MarkTale logo. Size and position come from className.
 * As the page scrolls the yellow one sinks and the blue one climbs, so they pass each other.
 */
export default function Circle({ tone, className }: { tone: 'sun' | 'sky'; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], tone === 'sun' ? ['-14%', '14%'] : ['22%', '-22%']);
  const scale = useTransform(scrollYProgress, [0, 1], tone === 'sun' ? [0.9, 1.1] : [0.8, 1.15]);

  return (
    <motion.span
      ref={ref}
      aria-hidden="true"
      style={{ y, scale }}
      className={cn(
        'sfx pointer-events-none absolute aspect-square rounded-full',
        tone === 'sun' ? 'bg-sun' : 'bg-sky',
        className
      )}
    />
  );
}
