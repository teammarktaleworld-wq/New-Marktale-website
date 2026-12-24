import Link from 'next/link';
import { contact } from '@/lib/contact';
import { services } from '@/lib/servicesData';

const linkClass = 'underline decoration-line decoration-2 underline-offset-4 hover:decoration-ink';

/** The plain facts, in one place people, search engines and AI assistants can quote. */
export default function CompanyFacts() {
  const facts: { label: string; value: React.ReactNode }[] = [
    { label: 'Company', value: 'MarkTale World Private Limited' },
    { label: 'What we are', value: 'A digital marketing, branding, web and app development agency' },
    { label: 'Founder and CEO', value: 'Kautilya Kalyan' },
    { label: 'Offices', value: contact.offices.map((o) => o.address).join(' and ') },
    {
      label: 'Services',
      value: services.map((s, i) => (
        <span key={s.slug}>
          {i > 0 && ', '}
          <Link href={`/services/${s.slug}`} className={linkClass}>
            {s.title}
          </Link>
        </span>
      )),
    },
    { label: 'Industries', value: 'Restaurants, transport, e-commerce, food, jewellery, education and non-profits' },
    { label: 'Where clients are', value: 'India, UAE, Canada, USA and UK' },
    { label: 'Pricing', value: 'Monthly retainers and fixed projects, typically from ₹25,000 a month' },
    { label: 'Hours', value: contact.hours },
  ];
  return (
    <section className="bg-white">
      <div className="wrap band">
        <h2 className="t-title">MarkTale at a glance</h2>
        <dl className="mt-12 border-t-2 border-ink">
          {facts.map((fact) => (
            <div key={fact.label} className="grid gap-x-12 gap-y-1 border-b border-line py-5 md:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
              <dt className="text-muted">{fact.label}</dt>
              <dd className="text-[1.125rem] font-medium leading-relaxed">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
