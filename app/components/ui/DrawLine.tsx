'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

/** A hairline that draws itself from the left when it comes into view. Colour comes from className. */
export default function DrawLine({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.span
      aria-hidden="true"
      className={cn('sfx block h-px origin-left', className)}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.9, delay, ease: [0.65, 0, 0.35, 1] }}
    />
  );
}
