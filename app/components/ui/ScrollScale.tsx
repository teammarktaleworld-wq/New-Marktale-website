'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

/** Grows from the left edge as it travels up the screen. */
export default function ScrollScale({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end 0.6'] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  return (
    <span ref={ref} className="block">
      <motion.span className={`sfx block origin-bottom-left ${className ?? ''}`} style={{ scale }}>
        {children}
      </motion.span>
    </span>
  );
}
