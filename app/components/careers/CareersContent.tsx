'use client';

import React, { useId, useRef, useState } from 'react';
import { ArrowDown } from 'lucide-react';
import PageHero from '../ui/PageHero';
import { track } from '@/lib/analytics';
import { Button } from '../ui/Button';
import SplitText from '@/components/ui/SplitText';

const whyUs = [
  { title: 'Real brand projects', desc: 'You work on live client accounts from the start. No mock briefs, no shadowing.' },
  { title: 'Remote-friendly', desc: 'Work from where you work best, with flexible roles and async habits.' },
  { title: 'Small team, big impact', desc: 'No corporate inertia. Each person changes the direction of things.' },
  { title: 'Built-in learning', desc: 'Mentorship and personal development are part of the job.' },
  { title: 'AI in the workflow', desc: 'Good tools take the grunt work, so more of your day goes to creative work.' },
];

const positions = [
  { title: 'Senior Growth Strategist', location: 'New Delhi or remote', type: 'Full-time', desc: 'Lead go-to-market strategy for our Series A clients. You live and breathe CAC, LTV and retention metrics.' },
  { title: 'Full Stack Developer (Next.js)', location: 'Remote', type: 'Full-time', desc: 'Build pixel-perfect digital experiences. You know React, Node.js and modern CSS well.' },
  { title: 'Content Marketing Lead', location: 'New Delhi', type: 'Hybrid', desc: 'Shape the voice of fast-growing startups. Run editorial calendars and lead a team of writers working with AI.' },
  { title: 'Performance Marketing Executive', location: 'Remote', type: 'Full-time', desc: 'Manage and improve paid campaigns on Meta and Google. You care a great deal about ROAS.' },
  { title: 'Content & Social Media Manager', location: 'New Delhi', type: 'Full-time', desc: 'Make social-first content that builds communities and gets people talking.' },
  { title: 'Motion Designer', location: 'Remote', type: 'Full-time', desc: 'Bring brands to life through motion. After Effects and Premiere Pro are your daily tools.' },
  { title: 'Design Intern', location: 'New Delhi', type: 'Internship', desc: 'Three hands-on months beside senior designers on live brand projects.' },
];

const perks = [
  'Remote-first culture',
  'Equity packages',
  '₹25k learning budget a year',
  'Mental health support',
  'Team retreats',
  'Latest equipment',
  'Flexible hours',
  'Health insurance',
];

const EMPTY = { name: '', email: '', phone: '', portfolioUrl: '', message: '' };

const fields = [
  { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name', required: true },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', required: true },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true },
  { name: 'portfolioUrl', label: 'Portfolio, LinkedIn or CV link', type: 'url', autoComplete: 'url', required: false },
] as const;

export default function CareersContent() {
  const id = useId();
  const [role, setRole] = useState('');
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const formRef = useRef<HTMLElement>(null);

  const apply = (title: string) => {
    setRole(title);
    setStatus('idle');
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');
    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, role }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.error || 'Something went wrong. Please try again.');
      track('job_application', { role });
      setStatus('success');
      setForm(EMPTY);
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  return (
    <>
      <PageHero
        tone="sun"
        title="Do the best work of your career so far"
        description="We are hiring designers, developers and marketers who like building things people use."
      >
        <a href="#roles" className="tlink inline-flex items-center gap-2">
          See {positions.length} open roles <ArrowDown size={18} aria-hidden="true" />
        </a>
      </PageHero>

      <section id="roles" className="bg-white">
        <div className="wrap band">
          <h2 className="t-title"><SplitText>Open roles</SplitText></h2>
          <ul className="rise-rows mt-12 border-t-2 border-ink">
            {positions.map((job) => (
              <li
                key={job.title}
                className="grid gap-x-12 gap-y-4 border-b border-line py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,5fr)_auto] lg:items-center"
              >
                <div>
                  <h3 className="font-heading text-[clamp(1.5rem,2.3vw,2.125rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
                    {job.title}
                  </h3>
                  <p className="mt-2 text-deep">
                    {job.type}, {job.location}
                  </p>
                </div>
                <p className="max-w-[52ch] leading-relaxed text-muted">{job.desc}</p>
                <div>
                  <Button size="sm" onClick={() => apply(job.title)} aria-label={`Apply for ${job.title}`}>
                    Apply
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink text-white">
        <div className="wrap band grid gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div>
            <h2 className="t-title max-w-[10ch]"><SplitText>Where your work gets seen</SplitText></h2>
            <h3 className="t-sub mt-14">What comes with the job</h3>
            <ul className="mt-5 space-y-2 text-white/80">
              {perks.map((perk) => (
                <li key={perk}>{perk}</li>
              ))}
            </ul>
          </div>
          <dl className="rise-rows border-t border-white/25">
            {whyUs.map((item) => (
              <div key={item.title} className="border-b border-white/25 py-7">
                <dt className="t-sub text-sun">{item.title}</dt>
                <dd className="t-lead mt-2 max-w-[48ch] text-white/80">{item.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section ref={formRef} id="apply" className="scroll-mt-[var(--nav-h)] bg-white">
        <div className="wrap band grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <div>
            <h2 className="t-title"><SplitText>Apply</SplitText></h2>
            <p className="t-lead mt-6 max-w-[32ch] text-muted">
              A short intro is enough. We reply within 48 hours, with a real answer rather than a template.
            </p>
          </div>
          {status === 'success' ? (
            <div role="status">
              <h3 className="t-title">Application sent</h3>
              <p className="t-lead mt-5 text-muted">Thank you. We will look at your profile and get in touch.</p>
              <button onClick={() => setStatus('idle')} className="tlink mt-8 cursor-pointer">
                Apply for another role
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <label htmlFor={`${id}-role`} className="field-label">
                Role
              </label>
              <select id={`${id}-role`} required value={role} onChange={(e) => setRole(e.target.value)} className="field cursor-pointer">
                <option value="">Choose a role</option>
                {positions.map((job) => (
                  <option key={job.title}>{job.title}</option>
                ))}
              </select>
              <div className="mt-7 grid gap-x-8 gap-y-7 sm:grid-cols-2">
                {fields.map((field) => (
                  <div key={field.name}>
                    <label htmlFor={`${id}-${field.name}`} className="field-label">
                      {field.label}
                    </label>
                    <input
                      id={`${id}-${field.name}`}
                      name={field.name}
                      type={field.type}
                      autoComplete={field.autoComplete}
                      required={field.required}
                      value={form[field.name]}
                      onChange={handleChange}
                      className="field"
                    />
                  </div>
                ))}
              </div>
              <label htmlFor={`${id}-message`} className="field-label mt-7">
                Why this role?
              </label>
              <textarea id={`${id}-message`} name="message" rows={3} value={form.message} onChange={handleChange} className="field resize-y" />
              {status === 'error' && (
                <p role="alert" className="mt-5 font-medium text-red-700">
                  {errorMsg}
                </p>
              )}
              <Button type="submit" disabled={status === 'submitting'} className="mt-9">
                {status === 'submitting' ? 'Sending' : 'Send application'}
              </Button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
