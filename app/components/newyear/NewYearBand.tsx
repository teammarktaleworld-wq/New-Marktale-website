'use client';

import { useSyncExternalStore } from 'react';
import { motion } from 'framer-motion';
import { NEW_YEAR, NEW_YEAR_THEME } from '@/lib/newYear';
import Circle from '../ui/Circle';
import Pattern from '../ui/Pattern';
import SplitText from '../ui/SplitText';
import { ButtonLink } from '../ui/Button';

const everySecond = (tick: () => void) => {
  const timer = window.setInterval(tick, 1000);
  return () => window.clearInterval(timer);
};
const now = () => Math.floor(Date.now() / 1000);

/** Seconds until midnight where the visitor is. Null on the server, which cannot know that. */
function useSecondsLeft() {
  const time = useSyncExternalStore(everySecond, now, () => null);
  return time === null ? null : Math.max(0, new Date(NEW_YEAR, 0, 1).getTime() / 1000 - time);
}

/** The zero of 2027: a clock that sweeps up to midnight as it scrolls into view. */
function ClockZero({ struck }: { struck: boolean }) {
  const hand = 'absolute bottom-1/2 left-1/2 origin-bottom -translate-x-1/2 rounded-full bg-ink';
  const sweep = { duration: 2.2, ease: [0.2, 0.8, 0.2, 1] as const };
  const viewport = { once: true, amount: 0.6 };
  return (
    <span className="relative mx-[0.03em] inline-block size-[0.74em] rounded-full bg-sun align-baseline">
      {[0, 90, 180, 270].map((angle) => (
        <span key={angle} className="absolute inset-0" style={{ rotate: `${angle}deg` }}>
          <span className="absolute left-1/2 top-[6%] h-[9%] w-[4%] -translate-x-1/2 rounded-full bg-ink" />
        </span>
      ))}
      <motion.span
        key={`hour-${struck}`}
        className={`${hand} h-[24%] w-[8%]`}
        initial={{ rotate: -62 }}
        whileInView={{ rotate: struck ? 0 : -3 }}
        viewport={viewport}
        transition={sweep}
      />
      <motion.span
        key={`minute-${struck}`}
        className={`${hand} h-[36%] w-[6%]`}
        initial={{ rotate: -750 }}
        whileInView={{ rotate: struck ? 0 : -36 }}
        viewport={viewport}
        transition={sweep}
      />
      <span className="absolute left-1/2 top-1/2 size-[13%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink" />
    </span>
  );
}

function Countdown({ left }: { left: number | null }) {
  const parts = [
    { label: 'days', value: left === null ? null : Math.floor(left / 86400) },
    { label: 'hours', value: left === null ? null : Math.floor(left / 3600) % 24 },
    { label: 'minutes', value: left === null ? null : Math.floor(left / 60) % 60 },
    { label: 'seconds', value: left === null ? null : Math.floor(left) % 60 },
  ];
  return (
    <div role="timer" aria-label={`Time left until ${NEW_YEAR}`} className="mt-10 grid max-w-[480px] grid-cols-4 gap-4 border-t-2 border-white/25 pt-5">
      {parts.map(({ label, value }) => (
        <div key={label}>
          <span className="block font-heading text-[clamp(2rem,3.4vw,3.25rem)] font-bold leading-none tracking-[-0.035em] tabular-nums text-sun">
            {value === null ? '00' : String(value).padStart(2, '0')}
          </span>
          <span className="mt-1.5 block text-sm text-white/75">{label}</span>
        </div>
      ))}
    </div>
  );
}

/** New Year greeting on the home page: the year as big type, the countdown, and one thing to do. */
export default function NewYearBand() {
  const left = useSecondsLeft();
  if (!NEW_YEAR_THEME) return null;
  const struck = left === 0;
  const [first, , third, last] = String(NEW_YEAR);

  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <Circle tone="sky" className="-bottom-[20vw] -left-[12vw] w-[46vw] min-w-[260px]" />
      <Pattern kind="dots" className="bottom-[8%] left-[35vw] hidden h-[156px] w-[234px] text-white/25 lg:block" />
      <div className="wrap band relative grid items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
        <p
          aria-hidden="true"
          className="whitespace-nowrap font-heading text-[36vw] font-bold leading-[0.8] tracking-[-0.04em] lg:text-[min(22vw,19.5rem)]"
        >
          {first}
          <ClockZero struck={struck} />
          {third}
          {last}
        </p>
        <div>
          <h2 className="t-title"><SplitText>{`Happy New Year ${NEW_YEAR}`}</SplitText></h2>
          <p className="t-lead mt-6 max-w-[38ch] text-white/80">
            A new year is a clean page. Tell us what you want on it, and we will build the brand, the website and the
            campaigns to get you there.
          </p>
          {!struck && <Countdown left={left} />}
          <ButtonLink href="/contact" variant="sun" className="mt-10">
            Plan your {NEW_YEAR}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
