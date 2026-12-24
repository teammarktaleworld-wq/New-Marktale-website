import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Branding Package for Small Business at ₹12,499',
  description:
    'Logo and brand identity, website, social media setup, 22 creatives, 8 reels, SEO setup and 1 year of hosting for one price of ₹12,499.',
  path: '/landing-page',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
