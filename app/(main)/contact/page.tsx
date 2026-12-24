import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Contactpagecontent from '@/components/contact/Contactpagecontent';

export const metadata: Metadata = pageMeta({
  title: 'Contact MarkTale: Marketing Agency in Delhi & Dubai',
  description:
    'Talk to MarkTale about SEO, ads, a website, an app or your brand. Offices in Chattarpur, New Delhi and Discovery Gardens, Dubai. Reply in 24 hours.',
  path: '/contact',
});

export default function ContactPage() {
  return <Contactpagecontent />;
}
