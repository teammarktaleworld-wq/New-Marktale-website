'use client';

import React, { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { trackLead } from '@/lib/analytics';
import PageHero from '@/components/ui/PageHero';
import Steps from '@/components/ui/Steps';
import TeamCTA from '@/components/TeamCTA';
import { Button, ButtonLink } from '@/components/ui/Button';
import CountUp from '@/components/ui/CountUp';
import SplitText from '@/components/ui/SplitText';

const SERVICES = [
  { title: 'Go-to-market strategy', desc: 'Positioning, roadmap and a pre-launch campaign, so your MVP does not launch to silence.' },
  { title: 'Performance and growth ads', desc: 'Meta, Google and LinkedIn ads tuned for acquisition cost and lifetime value.' },
  { title: 'Community and social', desc: 'Organic growth on X, LinkedIn and short video, built around your product and vision.' },
  { title: 'Websites that convert', desc: 'Next.js landing pages and SaaS sites built for speed, search and sign-ups.' },
  { title: 'Product and app scaling', desc: 'UX and full-stack work. We have scaled ride-hailing and EdTech apps to thousands of concurrent users.' },
  { title: 'SEO and content', desc: 'Programmatic SEO and useful content that keep bringing in users over time.' },
  { title: 'Founder branding', desc: 'We write and run your LinkedIn and X presence, because people buy into founders first.' },
  { title: 'Data and analytics', desc: 'Mixpanel, GA4 and dashboards that show exactly where users drop off.' },
];

const RESULTS = [
  { metric: '$50k', label: 'new MRR in 90 days', brand: 'SaaSify', note: 'B2B SaaS, USA. LinkedIn ads and founder brand.' },
  { metric: '40%', label: 'drop in acquisition cost', brand: 'FinFlow', note: 'FinTech, UK. New onboarding and a Meta Ads overhaul.' },
  { metric: '1M+', label: 'app downloads', brand: 'CabTale', note: 'Transport, India. 12 cities in 18 months.' },
];

const PROCESS = [
  { title: 'Free strategy audit', desc: 'We look at your funnel, acquisition cost and product-market fit, and tell you where money is leaking.' },
  { title: 'Growth blueprint', desc: 'A 90-day sprint plan with KPIs, timelines and budget, lined up with your next round.' },
  { title: 'Rapid execution', desc: 'Campaigns and code ship in days. We test until we find the channels that work.' },
  { title: 'Scale', desc: 'Weekly reviews. Once the unit economics are healthy, we put more behind what works.' },
];

const GUIDE_FILE = 'The Business Growth Blueprint - Marktale.pdf';

function GuideForm() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/grow-guide', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error);
      trackLead('growth-guide');
      setStatus('success');
      const link = document.createElement('a');
      link.href = `/guides/${GUIDE_FILE}`;
      link.download = GUIDE_FILE;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <p role="status" className="t-sub max-w-[24ch]">
        It is downloading now, and there is a copy in your inbox.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="guide-email" className="field-label">
        Work email
      </label>
      <input
        id="guide-email"
        type="email"
        required
        autoComplete="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="field !border-ink"
      />
      {status === 'error' && (
        <p role="alert" className="mt-4 font-medium text-red-700">
          That did not go through. Please try again.
        </p>
      )}
      <Button type="submit" disabled={status === 'loading'} className="mt-8">
        {status === 'loading' ? 'Sending' : 'Get the playbook'}
      </Button>
    </form>
  );
}

export default function GrowPage() {
  return (
    <>
      <PageHero
        title="You build the product. We build the user base."
        description="Growth marketing for startups from seed to Series B, by one marketing and tech partner that lowers acquisition cost and grows revenue."
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
          <ButtonLink href="/contact">Book a free call</ButtonLink>
          <a href="#free-guide" className="tlink inline-flex items-center gap-2">
            Get the free playbook <ArrowDown size={18} aria-hidden="true" />
          </a>
        </div>
      </PageHero>

      <section className="bg-white">
        <div className="wrap band">
          <h2 className="t-title max-w-[15ch]"><SplitText>Instead of eight freelancers</SplitText></h2>
          <dl className="rise-rows mt-14 grid gap-x-16 border-t-2 border-ink md:grid-cols-2">
            {SERVICES.map((service) => (
              <div key={service.title} className="border-b border-line py-8">
                <dt className="font-heading text-[clamp(1.5rem,2.3vw,2.125rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
                  {service.title}
                </dt>
                <dd className="mt-3 max-w-[48ch] text-[1.0625rem] leading-relaxed text-muted">{service.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="free-guide" className="grid bg-sun lg:grid-cols-2">
        <div className="px-[clamp(1.25rem,4vw,3.5rem)] py-16 md:py-28">
          <h2 className="t-title max-w-[12ch]"><SplitText>The 0 to 10k users playbook</SplitText></h2>
          <p className="t-lead mt-6 max-w-[44ch]">
            The frameworks we use to find product-market fit, lower acquisition cost and grow early-stage startups. Free.
          </p>
        </div>
        <div className="px-[clamp(1.25rem,4vw,3.5rem)] pb-16 lg:self-end lg:py-28">
          <ul className="rise-rows mb-10 border-t-2 border-ink">
            {['How to validate your MVP quickly', 'How to work out your true LTV to CAC', 'Ways to reach your first 1,000 users with no ad budget'].map(
              (item) => (
                <li key={item} className="border-b border-ink/25 py-4 font-semibold">
                  {item}
                </li>
              )
            )}
          </ul>
          <GuideForm />
        </div>
      </section>

      <section className="bg-white">
        <div className="wrap band">
          <h2 className="t-title max-w-[14ch]"><SplitText>Traction investors look for</SplitText></h2>
          <ul className="rise-rows mt-14 border-t-2 border-ink">
            {RESULTS.map((result) => (
              <li
                key={result.brand}
                className="grid items-end gap-x-12 gap-y-4 border-b border-line py-9 lg:grid-cols-[minmax(0,4fr)_minmax(0,4fr)_minmax(0,4fr)]"
              >
                <p className="t-mega text-deep"><CountUp value={result.metric} />
                </p>
                <p className="t-sub">{result.label}</p>
                <div>
                  <h3 className="font-semibold">{result.brand}</h3>
                  <p className="mt-1 text-muted">{result.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Steps title="How we sprint with you" steps={PROCESS} />

      <section className="bg-deep text-white">
        <figure className="wrap band">
          <blockquote className="t-title max-w-[26ch] text-[clamp(1.875rem,3.6vw,3.375rem)]">
            “They acted like our co-founders. They fixed our onboarding flow, revamped our messaging, and helped us close
            our Seed round by proving our acquisition model.”
          </blockquote>
          <figcaption className="mt-9">
            <span className="t-sub block">Sarah Jenkins</span>
            <span className="mt-1 block text-white/85">Founder and CEO, FinFlow</span>
          </figcaption>
        </figure>
      </section>

      <TeamCTA />
    </>
  );
}
