'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';

/** Picture frame that opens as it enters the screen, with the picture drifting slower than the page. */
export default function ScrollMedia({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const enter = useScroll({ target: ref, offset: ['start end', 'start 0.55'] });
  const pass = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const clipPath = useTransform(enter.scrollYProgress, [0, 1], ['inset(9% 9% 9% 9% round 40px)', 'inset(0% 0% 0% 0% round 6px)']);
  const y = useTransform(pass.scrollYProgress, [0, 1], ['-4%', '4%']);

  return (
    <motion.div ref={ref} className={cn('sfx media', className)} style={{ clipPath }}>
      <motion.div className="sfx absolute -inset-y-[5%] inset-x-0" style={{ y }}>
        {children}
      </motion.div>
    </motion.div>
  );
}
