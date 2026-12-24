'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play } from 'lucide-react';
import { cn } from '@/lib/utils';
import Circle from './ui/Circle';
import { ButtonLink } from './ui/Button';
import Pattern from './ui/Pattern';
import SplitText from './ui/SplitText';

const reels = [
  { src: '/founder/marktale-video-creation-video3.mp4', label: 'Event film' },
  { src: '/founder/foundervideo.mp4', label: 'Startup campaign' },
  { src: '/founder/marktale-promotion-video.mp4', label: 'Agency promo' },
  { src: '/founder/marktale-propmotion-video2.mp4', label: 'Brand story' },
];

function Reel() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      videoRef.current?.pause();
    }
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) video.play().catch(() => setPlaying(false));
    else video.pause();
  };

  return (
    <div className="relative aspect-[9/16] w-full overflow-hidden rounded-[10px] bg-ink">
      <video
        key={reels[index].src}
        ref={videoRef}
        src={reels[index].src}
        className="size-full object-cover"
        autoPlay
        muted
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setIndex((index + 1) % reels.length)}
        onTimeUpdate={(e) => {
          const { currentTime, duration } = e.currentTarget;
          if (barRef.current && duration) {
            barRef.current.style.transform = `scaleX(${currentTime / duration})`;
          }
        }}
      />

      <div className="absolute inset-x-3 top-3 flex gap-1.5">
        {reels.map((reel, i) => (
          <button
            key={reel.src}
            onClick={() => setIndex(i)}
            aria-label={`Show reel ${i + 1}: ${reel.label}`}
            aria-current={i === index}
            className="flex-1 cursor-pointer py-2"
          >
            <span className="block h-[3px] overflow-hidden rounded-full bg-white/45">
              <span
                ref={i === index ? barRef : undefined}
                className={cn('block h-full origin-left bg-white', i >= index && 'scale-x-0')}
              />
            </span>
          </button>
        ))}
      </div>

      <button
        onClick={togglePlay}
        aria-label={playing ? 'Pause video' : 'Play video'}
        className="absolute bottom-3 left-3 grid size-11 cursor-pointer place-items-center rounded-full bg-white text-ink transition-colors hover:bg-sun"
      >
        {playing ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
      </button>
    </div>
  );
}

/** The logo at full scale: a headline strung between the yellow and the blue circle. */
export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white">
      <motion.div
        aria-hidden="true"
        className="absolute inset-0"
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
      >
        <Circle tone="sun" className="-left-[9vw] -top-[6vw] w-[62vw] md:w-[37vw]" />
        <Circle tone="sky" className="-bottom-[14vw] -right-[12vw] w-[74vw] md:-bottom-[13vw] md:-right-[9vw] md:w-[45vw]" />
      </motion.div>

      <Pattern kind="dots" className="bottom-[9%] left-[44%] hidden h-[156px] w-[234px] text-ink/20 lg:block" />

      <div className="wrap relative grid items-center gap-12 pb-16 pt-14 md:grid-cols-[minmax(0,1fr)_minmax(220px,24vw)] md:gap-10 md:pb-20 md:pt-16 lg:min-h-[calc(100svh-var(--nav-h)-var(--bar-h))]">
        <div>
          <h1 className="t-mega">
            <span className="block">
              <SplitText onLoad start={0}>Turning</SplitText>
            </span>
            <span className="block">
              <SplitText onLoad start={1}>your tale</SplitText>
            </span>
            <span className="block">
              <SplitText onLoad start={3}>into sales.</SplitText>
            </span>
          </h1>
          <p className="t-lead mt-8 max-w-[44ch] md:mt-10">
            MarkTale is a digital marketing agency in New Delhi and Dubai. We build the brand, the website and the
            campaigns, then stay until the numbers move.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
            <ButtonLink href="/contact">Start your project</ButtonLink>
            <a href="#work" className="tlink">
              See the work
            </a>
          </div>
        </div>

        <motion.div
          className="mx-auto w-[min(62vw,280px)] md:mx-0 md:w-full"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <Reel />
        </motion.div>
      </div>
    </section>
  );
}
