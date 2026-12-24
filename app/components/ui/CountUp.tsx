'use client';

import { useEffect, useRef } from 'react';
import { animate, useInView } from 'framer-motion';

/** Counts to the number inside a label such as "150+" or "4.95". The final value is in the HTML from the start. */
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });

  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
    if (!inView || !el || !match) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const [, before, number, after] = match;
    if (/^\d$/.test(number)) return; // "#1" or "4" has nothing to count through
    const decimals = number.split('.')[1]?.length ?? 0;
    const controls = animate(0, Number(number), {
      duration: 1.4,
      ease: [0.2, 0.8, 0.2, 1],
      onUpdate: (n) => {
        el.textContent = `${before}${n.toFixed(decimals)}${after}`;
      },
    });
    return () => {
      controls.stop();
      el.textContent = value;
    };
  }, [inView, value]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true" className="tabular-nums">
        {value}
      </span>
    </>
  );
}
