'use client';

import { type FormEvent, useEffect, useId, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Logo from '@/components/Logo';
import MotionProvider from '@/components/ui/MotionProvider';
import Circle from '@/components/ui/Circle';
import Faq from '@/components/ui/Faq';
import { Button, ButtonLink } from '@/components/ui/Button';
import SplitText from '@/components/ui/SplitText';
import { track, trackLead } from '@/lib/analytics';

/** Campaign page: it has its own phone number and lead tracking, separate from the main site. */
const PHONE = '+91 85276 64228';
const PHONE_HREF = 'tel:+918527664228';
const WHATSAPP_NUMBER = '918527664228';
const EMAIL = 'marktaleworld@gmail.com';
const PRICE = '₹12,499';

const heroMessages = [
  { title: 'Business ko brand banao.', sub: 'From identity to digital presence, everything your brand needs.' },
  { title: 'Idea ko identity do.', sub: 'Build a visual identity people remember.' },
  { title: 'Online presence strong karo.', sub: 'Website, social media and content designed to work together.' },
  { title: 'Sirf logo nahi, pehchaan banao.', sub: 'Turn your business into a brand with a clear digital identity.' },
];

const offerItems = [
  'Brand identity',
  'Professional website',
  'Social media setup',
  '22 graphic creatives',
  '8 reels',
  'SEO setup',
  '1 month of brand building',
  '1 year of hosting',
  'Technical support',
];

const services = [
  { title: 'Brand identity', text: 'Logo, colours, type and a visual direction that give your business a personality people recognise.' },
  { title: 'Website', text: 'Modern, responsive websites built to turn visitors into enquiries.' },
  { title: 'Social media', text: 'Profile setup and creative content that keep your brand consistent and professional.' },
  { title: 'SEO and growth', text: 'The search and digital foundations that make your business easier to find.' },
];

const faqs = [
  {
    question: `What do I get for ${PRICE}?`,
    answer:
      'Brand identity, professional website, social media setup, 22 graphic creatives, 8 reels, SEO setup, 1 month brand building, 1 year hosting and technical support.',
  },
  {
    question: 'Is this suitable for a new business?',
    answer: 'Yes. The package is designed to give a new or growing business a complete professional starting point.',
  },
  {
    question: 'How quickly can I start?',
    answer: 'Send the form and our team will contact you to understand your business, what you need and the next steps.',
  },
];

const requirements = [
  'Complete brand building package',
  'Brand identity',
  'Website',
  'Social media and content',
  'SEO and digital growth',
  'Other',
];

const fields = [
  { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name', required: true },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', required: true },
  { name: 'business', label: 'Business name', type: 'text', autoComplete: 'organization', required: true },
  { name: 'email', label: 'Email (optional)', type: 'email', autoComplete: 'email', required: false },
];

function trackEvent(eventName: string, data: Record<string, string | number> = {}) {
  const w = window as Window & {
    fbq?: (...args: unknown[]) => void;
  };
  w.fbq?.('track', eventName, data);
  // Calls and WhatsApp chats are already counted for the whole site in GoogleAnalytics.
  if (eventName === 'Lead') trackLead('landing-page', data);
  else if (!/^(Call|WhatsApp)_/.test(eventName)) track(eventName.toLowerCase(), data);
}

const whatsappUrl = (message: string) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

function EnquiryForm() {
  const id = useId();
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) || '');
    setStatus('loading');
    try {
      const response = await fetch('/api/landing-page-contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: value('name'),
          phone: value('phone'),
          email: value('email'),
          business: value('business'),
          requirement: value('requirement'),
        }),
      });
      if (!response.ok) throw new Error('Contact submission failed');
      trackEvent('Lead', { content_name: 'Brand Building Package', value: 12499, currency: 'INR' });
      form.reset();
      setStatus('success');
    } catch (error) {
      console.error('Landing page contact submission failed:', error);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div role="status">
        <h3 className="t-title">Got it. Thank you.</h3>
        <p className="t-lead mt-5 max-w-md text-muted">Our team will call you within a few hours.</p>
        <button onClick={() => setStatus('idle')} className="tlink mt-8 cursor-pointer">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        {fields.map(({ label, ...field }) => (
          <div key={field.name}>
            <label htmlFor={`${id}-${field.name}`} className="field-label">
              {label}
            </label>
            <input id={`${id}-${field.name}`} className="field" {...field} />
          </div>
        ))}
      </div>
      <label htmlFor={`${id}-requirement`} className="field-label mt-7">
        What are you looking for?
      </label>
      <select id={`${id}-requirement`} name="requirement" defaultValue={requirements[0]} className="field cursor-pointer">
        {requirements.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
      {status === 'error' && (
        <p role="alert" className="mt-5 font-medium text-red-700">
          That did not go through. Please try again, or call {PHONE}.
        </p>
      )}
      <Button type="submit" disabled={status === 'loading'} className="mt-9">
        {status === 'loading' ? 'Sending' : 'Start my brand'}
      </Button>
    </form>
  );
}

export default function BrandBuildingLandingPage() {
  const [heroIndex, setHeroIndex] = useState(0);
  const hero = heroMessages[heroIndex];

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const interval = window.setInterval(() => setHeroIndex((i) => (i + 1) % heroMessages.length), 4500);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <MotionProvider>
      <div className="site bg-white text-ink">
        <header className="sticky top-0 z-50 bg-ink text-white">
          <div className="wrap flex h-[var(--nav-h)] items-center justify-between gap-6">
            <Logo priority className="h-12 md:h-[52px]" />
            <nav aria-label="Page" className="hidden items-center gap-8 font-heading font-semibold md:flex">
              <a href="#offer" className="hover:text-sun">Offer</a>
              <a href="#services" className="hover:text-sun">Services</a>
              <Link href="/portfolio" className="hover:text-sun">Our work</Link>
            </nav>
            <ButtonLink href="#contact" size="sm" variant="sun" onClick={() => trackEvent('CTA_Click', { location: 'navbar' })}>
              Get started
            </ButtonLink>
          </div>
        </header>

        <main>
          <section className="relative overflow-hidden">
            <Circle tone="sun" className="-left-[10vw] -top-[10vw] w-[40vw] min-w-[270px]" />
            <div className="wrap relative grid items-center gap-14 py-14 md:py-20 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <div>
                <div className="grid min-h-[calc(4*0.95*clamp(2.75rem,6.6vw,6.25rem))] items-end lg:min-h-[calc(3*0.95*clamp(2.75rem,6.6vw,6.25rem))]">
                  <h1 className="sr-only">Complete brand building package at {PRICE}</h1>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.p
                      key={heroIndex}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.35 }}
                      className="t-hero max-w-[11ch]"
                    >
                      {hero.title}
                    </motion.p>
                  </AnimatePresence>
                </div>
                <p className="t-lead mt-7 min-h-[3em] max-w-[40ch]">{hero.sub}</p>
                <p className="t-sub mt-4">
                  The complete package is <span className="bg-ink px-2 py-0.5 text-white">{PRICE}</span>
                </p>
                <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5">
                  <ButtonLink href="#contact" onClick={() => trackEvent('CTA_Click', { location: 'hero' })}>
                    Start your brand
                  </ButtonLink>
                  <Link href="/portfolio" className="tlink" onClick={() => trackEvent('Portfolio_Click', { location: 'hero' })}>
                    See our work
                  </Link>
                </div>
              </div>
              <div className="relative">
                <Circle tone="sky" className="-bottom-[8vw] -right-[12vw] w-[32vw] min-w-[220px]" />
                <div className="media mx-auto aspect-[4/5] max-w-[460px] bg-ink">
                  <video
                    src="/founder/foundervideo.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-label="MarkTale brand work"
                    className="size-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>

          <section id="offer" className="scroll-mt-[var(--nav-h)] bg-sun">
            <div className="wrap band grid gap-14 lg:grid-cols-2 lg:gap-20">
              <div>
                <h2 className="t-title max-w-[12ch]"><SplitText>Everything to start, one price</SplitText></h2>
                <p className="t-mega mt-10">{PRICE}</p>
                <p className="t-lead mt-6 max-w-[36ch]">
                  Paid once. Your identity, website and content foundation in one focused package.
                </p>
                <ButtonLink href="#contact" className="mt-9" onClick={() => trackEvent('CTA_Click', { location: 'offer' })}>
                  Claim the offer
                </ButtonLink>
              </div>
              <ul className="self-end border-t-2 border-ink">
                {offerItems.map((item) => (
                  <li key={item} className="t-sub flex items-center gap-4 border-b border-ink/25 py-3.5">
                    <Check size={22} strokeWidth={2.75} className="flex-none" aria-hidden="true" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section id="services" className="scroll-mt-[var(--nav-h)]">
            <div className="wrap band">
              <h2 className="t-title max-w-[14ch]"><SplitText>What your brand needs to look ready</SplitText></h2>
              <dl className="mt-14 border-t-2 border-ink">
                {services.map((service) => (
                  <div key={service.title} className="grid gap-x-12 gap-y-3 border-b border-line py-8 md:grid-cols-2 md:items-center">
                    <dt className="t-title text-[clamp(1.875rem,3.4vw,3.125rem)]">{service.title}</dt>
                    <dd className="t-lead max-w-[46ch] text-muted">{service.text}</dd>
                  </div>
                ))}
              </dl>
              <Link
                href="/portfolio"
                className="tlink mt-12 inline-block"
                onClick={() => trackEvent('Portfolio_Click', { location: 'work_cta' })}
              >
                See what we have built
              </Link>
            </div>
          </section>

          <section id="contact" className="grid scroll-mt-[var(--nav-h)] bg-mist lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <div className="bg-deep px-[clamp(1.25rem,4vw,3.5rem)] py-16 text-white md:py-24">
              <h2 className="t-title"><SplitText>Ready to build?</SplitText></h2>
              <p className="t-lead mt-6 max-w-[34ch]">Tell us about your business. It takes less than a minute.</p>
              <ul className="t-sub mt-12 space-y-4">
                <li>
                  <a href={PHONE_HREF} className="hover:text-sun" onClick={() => trackEvent('Call_Click', { location: 'contact' })}>
                    {PHONE}
                  </a>
                </li>
                <li>
                  <a
                    href={whatsappUrl(`Hi MarkTale, I want to discuss the ${PRICE} Brand Building Package.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-sun"
                    onClick={() => trackEvent('WhatsApp_Click', { location: 'contact' })}
                  >
                    WhatsApp us
                  </a>
                </li>
                <li>
                  <a href={`mailto:${EMAIL}`} className="break-all hover:text-sun">
                    {EMAIL}
                  </a>
                </li>
              </ul>
            </div>
            <div className="bg-white px-[clamp(1.25rem,4vw,4.5rem)] py-16 md:py-24">
              <div className="max-w-2xl">
                <EnquiryForm />
              </div>
            </div>
          </section>

          <Faq title="Before you hit send" items={faqs} />
        </main>

        <footer className="bg-ink text-white">
          <div className="wrap flex flex-wrap items-center justify-between gap-6 py-10">
            <p>© {new Date().getFullYear()} MarkTale World Private Limited</p>
            <Link href="/" className="tlink">
              Visit marktaleworld.com
            </Link>
          </div>
        </footer>
      </div>
    </MotionProvider>
  );
}
