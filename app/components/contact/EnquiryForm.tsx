'use client';

import React, { useId, useState } from 'react';
import { cn } from '@/lib/utils';
import { contact } from '@/lib/contact';
import { trackLead } from '@/lib/analytics';
import { Button } from '../ui/Button';

const SERVICE_OPTIONS = [
  'Website Development',
  'App Development',
  'SEO',
  'Performance Marketing',
  'Branding and Design',
  'Lead Generation',
  'Social Media',
  'AI Automation',
];

const EMPTY = { name: '', phone: '', email: '', company: '', message: '' };

const fields = [
  { name: 'name', label: 'Your name', type: 'text', autoComplete: 'name', required: true },
  { name: 'phone', label: 'Phone', type: 'tel', autoComplete: 'tel', required: true },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', required: true },
  { name: 'company', label: 'Company (optional)', type: 'text', autoComplete: 'organization', required: false },
] as const;

export interface EnquiryFormProps {
  /** Pages with their own lead tracking post to /api/enquiries with a source tag. */
  endpoint?: '/api/contact' | '/api/enquiries';
  source?: string;
}

/** The one enquiry form, used on every page that takes enquiries. */
export default function EnquiryForm({ endpoint = '/api/contact', source }: EnquiryFormProps) {
  const id = useId();
  const [formData, setFormData] = useState(EMPTY);
  const [selected, setSelected] = useState<string[]>([]);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedEmail, setSubmittedEmail] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const toggle = (option: string) =>
    setSelected((prev) => (prev.includes(option) ? prev.filter((o) => o !== option) : [...prev, option]));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');
    try {
      const services = selected.join(', ');
      // /api/enquiries has no company field, so keep it with the message there.
      const payload = source
        ? {
            ...formData,
            message: formData.company ? `${formData.message}\n\nCompany: ${formData.company}` : formData.message,
            service: services,
            source,
          }
        : { ...formData, services };
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.success) throw new Error(data.error || 'Something went wrong. Please try again.');
      trackLead(source ?? 'contact-form', { services });
      setSubmittedEmail(formData.email);
      setFormData(EMPTY);
      setSelected([]);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  };

  if (status === 'success') {
    return (
      <div role="status" className="py-10">
        <h3 className="t-title">Got it. Thank you.</h3>
        <p className="t-lead mt-5 max-w-md text-muted">
          We will reply to <strong className="text-ink">{submittedEmail}</strong> within 24 hours. If nothing
          arrives, check spam or write to{' '}
          <a href={contact.emailHref} className="font-semibold text-deep underline underline-offset-4">
            {contact.email}
          </a>
          .
        </p>
        <button onClick={() => setStatus('idle')} className="tlink mt-8 cursor-pointer">
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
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
              value={formData[field.name]}
              onChange={handleChange}
              className="field"
            />
          </div>
        ))}
      </div>

      <fieldset className="mt-9">
        <legend className="field-label">What do you need?</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {SERVICE_OPTIONS.map((option) => {
            const active = selected.includes(option);
            return (
              <button
                key={option}
                type="button"
                aria-pressed={active}
                onClick={() => toggle(option)}
                className={cn(
                  'cursor-pointer rounded-full border-2 px-4 py-2 text-[0.9375rem] font-medium transition-colors',
                  active ? 'border-ink bg-sun' : 'border-line bg-white hover:border-ink'
                )}
              >
                {option}
              </button>
            );
          })}
        </div>
      </fieldset>

      <div className="mt-9">
        <label htmlFor={`${id}-message`} className="field-label">
          Tell us about it
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          required
          rows={3}
          value={formData.message}
          onChange={handleChange}
          placeholder="Where the business is now, and where you want it to go"
          className="field resize-y"
        />
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-5 font-medium text-red-700">
          {errorMsg}
        </p>
      )}

      <div className="mt-9">
        <Button type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Sending' : 'Send enquiry'}
        </Button>
      </div>
    </form>
  );
}
