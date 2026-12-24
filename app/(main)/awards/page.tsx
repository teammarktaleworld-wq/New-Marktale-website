'use client';

import { useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import Stats from '@/components/ui/Stats';
import Reveal from '@/components/ui/Reveal';
import TeamCTA from '@/components/TeamCTA';
import SplitText from '@/components/ui/SplitText';

const milestones = [
  {
    year: '2024',
    company: 'MarkTale',
    role: 'Founder and CEO',
    result: 'Founded and scaled MarkTale, taking Delhi059 by Chef Kanishk, TripTale, Dee Cee Pearls and Down Ridge from zero to revenue.',
    metrics: ['4 brands launched', '500% average growth'],
  },
  {
    year: '2023',
    company: 'Volvo Cars India',
    role: 'Digital Marketing Lead',
    result: 'Led web, SEO and SEM, email, social and display for one of the most premium car brands in India.',
    metrics: ['300% ROI', '10x ROAS'],
  },
  {
    year: '2021',
    company: 'Kamalraj Group',
    role: 'Head of Marketing',
    result: 'Drove client subscriptions and society activations across homes and commercial property.',
    metrics: ['50+ societies', '100% occupancy'],
  },
  {
    year: '2019',
    company: 'Mindwise Media Research',
    role: 'Senior Zonal Coordinator',
    result: 'Ran election surveys with a large field team across several zones, accurately and against tight deadlines.',
    metrics: ['120 team members', '99% accuracy'],
  },
  {
    year: '2018',
    company: 'Commercial Direction',
    role: 'Director and Cinematographer',
    result: 'Directed and filmed commercials for Unique Builders, eBay.in and Square Animation Company.',
    metrics: ['10+ ads produced', '1M+ views'],
  },
  {
    year: '2017',
    company: 'National Theatre',
    role: 'Actor, Delhi representative',
    result: 'Represented Delhi in national competitive theatre. The storytelling at MarkTale starts here.',
    metrics: ['National level', 'Award winner'],
  },
];

const controlClass = 'grid size-11 cursor-pointer place-items-center rounded-full bg-white text-ink hover:bg-sun';

export default function AwardsPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void video.play();
    else video.pause();
  };

  return (
    <>
      <section className="grid bg-ink text-white lg:grid-cols-2">
        <div className="flex flex-col justify-end px-[clamp(1.25rem,4vw,3.5rem)] py-16 lg:py-24">
          <h1 className="t-hero max-w-[9ch]">From stage to scale</h1>
          <p className="t-lead mt-8 max-w-[42ch] text-white/80">
            Our founder began on a national theatre stage. This is the road from there to MarkTale, and the awards
            along it.
          </p>
        </div>
        <div className="relative aspect-[4/5] sm:aspect-video lg:aspect-auto lg:min-h-[640px]">
          <video
            ref={videoRef}
            src="/founder/Awards-video.mp4"
            autoPlay
            muted
            loop
            playsInline
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            className="absolute inset-0 size-full object-cover"
          />
          <div className="absolute bottom-4 left-4 flex gap-2">
            <button onClick={togglePlay} aria-label={playing ? 'Pause video' : 'Play video'} className={controlClass}>
              {playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
            </button>
            <button
              onClick={() => {
                if (videoRef.current) videoRef.current.muted = !muted;
                setMuted(!muted);
              }}
              aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
              className={controlClass}
            >
              {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="wrap band">
          <h2 className="t-title"><SplitText>The track record</SplitText></h2>
          <ol className="mt-14 border-t-2 border-ink">
            {milestones.map((item) => (
              <li key={item.company} className="border-b border-line py-10 md:py-14">
                <Reveal className="grid gap-x-12 gap-y-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,5fr)_minmax(0,4fr)]">
                  <p className="t-hero leading-[0.85] text-sky">{item.year}</p>
                  <div>
                    <h3 className="t-title text-[clamp(1.875rem,3vw,2.75rem)]">{item.company}</h3>
                    <p className="mt-2 font-semibold">{item.role}</p>
                    <p className="mt-4 max-w-[48ch] text-[1.0625rem] leading-relaxed text-muted">{item.result}</p>
                  </div>
                  <ul className="t-sub space-y-2 lg:text-right">
                    {item.metrics.map((metric) => (
                      <li key={metric}>{metric}</li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ol>
          <div className="mt-20">
            <Stats
              items={[
                { value: '10+', label: 'years of experience' },
                { value: '150+', label: 'brands scaled' },
                { value: '50+', label: 'major campaigns' },
                { value: '98%', label: 'success rate' },
              ]}
            />
          </div>
        </div>
      </section>
      <TeamCTA />
    </>
  );
}
