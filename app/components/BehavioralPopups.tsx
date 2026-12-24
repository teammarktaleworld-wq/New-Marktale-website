'use client';

/**
 * Two quiet dialogs, each shown at most once a day:
 *   25s  goal picker, sends people to /grow
 *   75s  newsletter, never again once someone has subscribed
 *
 * localStorage: mt_grow_seen, mt_email_seen (ms timestamps), mt_email_subscribed ("1")
 */
import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, X } from 'lucide-react';
import { track } from '@/lib/analytics';
import { Button } from './ui/Button';

const DAY_MS = 24 * 60 * 60 * 1000;

const wasSeenToday = (key: string) => Date.now() - Number(localStorage.getItem(key) ?? 0) < DAY_MS;
const markSeen = (key: string) => localStorage.setItem(key, String(Date.now()));

const isTyping = () => {
  const el = document.activeElement;
  return el instanceof HTMLInputElement || el instanceof HTMLTextAreaElement || el instanceof HTMLSelectElement;
};

const GOALS = ['Grow my brand', 'Get more leads', 'Build a community', 'Launch a product', 'Scale revenue', 'Build an app'];

function Popup({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="popup-title"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      className="m-auto w-[min(92vw,460px)] rounded-[10px] bg-white text-ink backdrop:bg-ink/60"
    >
      <div className="relative p-7 sm:p-9">
        <button
          onClick={() => ref.current?.close()}
          aria-label="Close"
          className="absolute right-4 top-4 grid size-11 cursor-pointer place-items-center rounded-full bg-mist hover:bg-sun"
        >
          <X size={18} />
        </button>
        <h2 id="popup-title" className="pr-12 font-heading text-[2.25rem] font-bold leading-none tracking-[-0.035em]">
          {title}
        </h2>
        {children}
      </div>
    </dialog>
  );
}

function GrowPopup({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  return (
    <Popup title="What do you want next?" onClose={onClose}>
      <ul className="mt-6 border-t-2 border-ink">
        {GOALS.map((goal) => (
          <li key={goal} className="border-b border-line">
            <button
              onClick={() => {
                onClose();
                router.push('/grow');
              }}
              className="group flex w-full cursor-pointer items-center justify-between py-3 text-left font-heading text-xl font-semibold hover:text-deep"
            >
              {goal}
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
    </Popup>
  );
}

function EmailPopup({ onClose }: { onClose: () => void }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error(`Subscribe failed: ${res.status}`);
      track('newsletter_signup', { location: 'popup' });
      localStorage.setItem('mt_email_subscribed', '1');
      setStatus('success');
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <Popup title="You are in" onClose={onClose}>
        <p className="mt-4 text-muted">Check your inbox for a confirmation.</p>
      </Popup>
    );
  }

  return (
    <Popup title="One useful marketing idea a week" onClose={onClose}>
      <p className="mt-4 text-muted">Real experiments, brand case studies and the tools we use.</p>
      <form onSubmit={handleSubmit} className="mt-6">
        <label htmlFor="popup-email" className="field-label">
          Email
        </label>
        <input
          id="popup-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="field"
        />
        {status === 'error' && (
          <p role="alert" className="mt-3 font-medium text-red-700">
            That did not go through. Please try again.
          </p>
        )}
        <Button type="submit" disabled={status === 'loading'} className="mt-7">
          {status === 'loading' ? 'Joining' : 'Join the list'}
        </Button>
      </form>
    </Popup>
  );
}

export default function BehavioralPopups() {
  const [active, setActive] = useState<'grow' | 'email' | null>(null);

  useEffect(() => {
    const show = (popup: 'grow' | 'email', key: string) => {
      // Never interrupt someone filling in a form or reading another dialog.
      if (isTyping() || document.querySelector('dialog[open]')) return;
      markSeen(key);
      setActive(popup);
    };
    const timers: ReturnType<typeof setTimeout>[] = [];
    if (!wasSeenToday('mt_grow_seen')) timers.push(setTimeout(() => show('grow', 'mt_grow_seen'), 25_000));
    if (!localStorage.getItem('mt_email_subscribed') && !wasSeenToday('mt_email_seen')) {
      timers.push(setTimeout(() => show('email', 'mt_email_seen'), 75_000));
    }
    return () => timers.forEach(clearTimeout);
  }, []);

  if (active === 'grow') return <GrowPopup onClose={() => setActive(null)} />;
  if (active === 'email') return <EmailPopup onClose={() => setActive(null)} />;
  return null;
}
