'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import Circle from './ui/Circle';
import Pattern from './ui/Pattern';

const testimonials = [
  {
    quote:
      "MarkTale didn't just market our restaurant. They made us the go-to place for the entire Indian community in our city.",
    name: 'Owner, Delhi059',
    detail: 'Restaurant, Canada',
  },
  {
    quote: "The team's dedication and creativity is unmatched. Our ROI increased by 300% in just 6 months.",
    name: 'Priya Sharma',
    detail: 'Founder, EcoCart',
  },
  {
    quote: 'They transformed our digital presence completely. Best investment we ever made.',
    name: 'Michael Chen',
    detail: 'Marketing Director, GrowthX',
  },
  {
    quote: 'Flawless project delivery. They exceeded our expectations in every way.',
    name: 'Sarah Johnson',
    detail: 'CEO, TechStart',
  },
  {
    quote: 'Exceptional service and outstanding results. They truly understand what it takes to scale a business.',
    name: 'David Wilson',
    detail: 'CTO, InnovateLabs',
  },
];

const arrowClass =
  'grid size-14 cursor-pointer place-items-center rounded-full bg-white text-ink transition-colors hover:bg-sun';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const go = (step: number) => setIndex((index + step + testimonials.length) % testimonials.length);
  const current = testimonials[index];

  return (
    <section aria-label="What clients say" className="relative overflow-hidden bg-deep text-white">
      <Circle tone="sun" className="-right-[9vw] -top-[13vw] w-[27vw] min-w-[170px]" />
      <Pattern kind="rings" className="-bottom-[220px] right-[6vw] w-[560px] text-white/20" />
      <div className="wrap relative flex min-h-[560px] flex-col justify-between gap-14 py-20 md:min-h-[660px] md:py-28">
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={index}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.28 }}
            aria-live="polite"
          >
            <blockquote className="t-title max-w-[19ch] pt-20 !leading-[1.06] md:pt-0 lg:max-w-[21ch]">
              “{current.quote}”
            </blockquote>
            <figcaption className="mt-10">
              <span className="t-sub block">{current.name}</span>
              <span className="mt-1 block text-white/80">{current.detail}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>

        <div className="flex items-center gap-3">
          <button onClick={() => go(-1)} aria-label="Previous quote" className={arrowClass}>
            <ArrowLeft size={22} />
          </button>
          <button onClick={() => go(1)} aria-label="Next quote" className={arrowClass}>
            <ArrowRight size={22} />
          </button>
          <span className="ml-3 tabular-nums text-white/80">
            {index + 1} of {testimonials.length}
          </span>
        </div>
      </div>
    </section>
  );
}
