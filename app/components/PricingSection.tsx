import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import Reveal from './ui/Reveal';
import { ButtonLink } from './ui/Button';
import SplitText from '@/components/ui/SplitText';

const plans = [
  {
    name: 'Startup Building Plan',
    tagline: 'For new startups and founders who need the whole foundation in one go.',
    features: [
      'Website, domain and hosting',
      'Brand setup',
      'Social media setup and optimisation',
      'Content: graphics, reels, articles',
      'SEO basics',
      'Monthly report',
    ],
    cta: 'Book a free consultation',
  },
  {
    name: 'Growth Plan',
    tagline: 'For businesses that are already selling and ready to scale.',
    popular: true,
    features: [
      'Everything in the Startup plan',
      'E-commerce product listing and optimisation',
      'Paid ads setup',
      'Advanced growth strategy',
      'Funnel and retargeting',
    ],
    cta: 'Get started',
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="band bg-white">
      <div className="wrap">
        <Reveal className="mb-14 grid gap-6 md:mb-20 md:grid-cols-2 md:items-end">
          <h2 className="t-hero max-w-[9ch]"><SplitText>Two ways to begin</SplitText></h2>
          <p className="t-lead max-w-[42ch] text-muted md:justify-self-end">
            No hidden fees. Start with what you need, add more as you grow. Dedicated support comes with both.
          </p>
        </Reveal>

        <div className="grid overflow-hidden rounded-[10px] lg:grid-cols-2">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={cn(i === 0 ? 'slide-from-left' : 'slide-from-right', 'flex flex-col p-8 md:p-12 xl:p-14', plan.popular ? 'bg-sun' : 'bg-mist')}
            >
              <h3 className="t-title max-w-[9ch]">{plan.name}</h3>
              <p className="t-lead mt-5 max-w-[34ch]">
                {plan.tagline}
                {plan.popular && ' Our most popular plan.'}
              </p>
              <ul className={cn('mb-12 mt-9 border-t-2', plan.popular ? 'border-ink' : 'border-ink/15')}>
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className={cn(
                      'flex items-start gap-3 border-b py-3.5 font-medium',
                      plan.popular ? 'border-ink/20' : 'border-ink/10'
                    )}
                  >
                    <Check size={20} strokeWidth={2.75} className="mt-0.5 flex-none" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <ButtonLink href="/contact">{plan.cta}</ButtonLink>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
