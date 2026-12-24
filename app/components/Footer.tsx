'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';
import { services } from '@/lib/servicesData';
import { contact } from '@/lib/contact';
import { track } from '@/lib/analytics';
import Logo from './Logo';
import PatternBand from './ui/PatternBand';

const socialLinks = [
  { icon: Instagram, href: 'https://www.instagram.com/marktaleworld/', label: 'Instagram' },
  { icon: Linkedin, href: 'https://www.linkedin.com/company/marktaleworld/posts/?feedView=all', label: 'LinkedIn' },
  { icon: Facebook, href: 'https://www.facebook.com/marktaleworld', label: 'Facebook' },
  { icon: Twitter, href: 'https://x.com/MarktaleAi', label: 'X (Twitter)' },
];

const companyLinks = [
  { name: 'About', href: '/about' },
  { name: 'Work', href: '/portfolio' },
  { name: 'Events and awards', href: '/awards' },
  { name: 'Startups', href: '/startup-growth' },
  { name: 'Careers', href: '/careers' },
  { name: 'Blog', href: '/blog' },
  { name: 'Dubai office', href: '/digital-marketing-agency-dubai' },
  { name: 'Contact', href: '/contact' },
];

const linkClass = 'text-white/70 transition-colors hover:text-sun';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error('Subscribe failed');
      track('newsletter_signup', { location: 'footer' });
      setStatus('done');
      setEmail('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <footer className="bg-ink text-white">
      <PatternBand />
      <div className="wrap pb-10 pt-20 md:pt-28">
        <div className="grid gap-14 lg:grid-cols-[1.5fr_1fr_1.2fr_1.3fr] lg:gap-10">
          <div>
            <Logo className="h-[84px]" />
            <form onSubmit={handleSubscribe} className="mt-10 max-w-sm">
              <label htmlFor="footer-email" className="font-heading text-xl font-semibold">
                One useful marketing idea a week
              </label>
              <div className="mt-3 flex items-center border-b-2 border-white/30 transition-colors focus-within:border-sun">
                <input
                  id="footer-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="min-w-0 flex-1 bg-transparent py-3 text-white placeholder:text-white/50 focus:outline-none focus-visible:!outline-none"
                />
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  aria-label="Subscribe"
                  className="grid size-10 cursor-pointer place-items-center rounded-full bg-sun text-ink transition-transform hover:translate-x-1 disabled:opacity-60"
                >
                  <ArrowRight size={18} strokeWidth={2.5} />
                </button>
              </div>
              <p role="status" className="mt-2 min-h-6 text-sm text-white/80">
                {status === 'done' && 'You are on the list.'}
                {status === 'error' && 'That did not go through. Please try again.'}
              </p>
            </form>
          </div>

          <nav aria-label="Company">
            <h2 className="text-xl font-semibold">Company</h2>
            <ul className="mt-5 space-y-3">
              {companyLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h2 className="text-xl font-semibold">Services</h2>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link href={`/services/${service.slug}`} className={linkClass}>
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xl font-semibold">Find us</h2>
            <div className="mt-5 space-y-6">
              {contact.offices.map((office) => (
                <address key={office.country} className="not-italic">
                  <p className="font-semibold">{office.country}</p>
                  <a href={office.map} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {office.address}
                  </a>
                  <br />
                  <a href={office.phoneHref} className={linkClass}>
                    {office.phone}
                  </a>
                </address>
              ))}
              <a href={contact.emailHref} className={`${linkClass} break-all`}>
                {contact.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-6 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/60">
            © {new Date().getFullYear()} MarkTale World Private Limited
          </p>
          <ul className="flex gap-3 sm:pr-20">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid size-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-sun hover:text-ink"
                >
                  <Icon size={19} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
