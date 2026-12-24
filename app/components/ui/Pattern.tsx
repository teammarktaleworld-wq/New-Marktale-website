'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';

/** Decorative dots or rings in the current text colour. The parent must be positioned and clip its overflow. */
export default function Pattern({ kind, className }: { kind: 'dots' | 'rings'; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [70, -70]);
  const rotate = useTransform(scrollYProgress, [0, 1], kind === 'dots' ? [0, 0] : [-30, 60]);

  return (
    <motion.span
      ref={ref}
      aria-hidden="true"
      style={{ y, rotate }}
      className={cn('sfx pointer-events-none absolute', kind === 'dots' ? 'pat-dots' : 'pat-rings', className)}
    />
  );
}
