'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

function Word({ progress, range, children }: { progress: MotionValue<number>; range: [number, number]; children: string }) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span className="sfx" style={{ opacity }}>
      {children}
    </motion.span>
  );
}

/** A paragraph that inks itself in, word by word, at reading pace as you scroll. */
export default function ScrollWords({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.55'] });
  const words = children.split(' ');

  return (
    <p ref={ref} className={className}>
      {words.map((text, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 3) / words.length)]}>
          {i < words.length - 1 ? `${text} ` : text}
        </Word>
      ))}
    </p>
  );
}
