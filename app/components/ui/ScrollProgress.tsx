'use client';

import { motion, useScroll, useSpring } from 'framer-motion';

/** Thin yellow line under the navbar showing how far down the page you are. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  return <motion.div aria-hidden="true" style={{ scaleX }} className="absolute inset-x-0 top-full h-[3px] origin-left bg-sun" />;
}
