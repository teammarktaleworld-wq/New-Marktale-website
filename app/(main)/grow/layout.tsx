import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Startup Growth Marketing Agency: Seed to Series B',
  description:
    'Growth marketing for funded startups: go-to-market, performance ads, SEO, landing pages and analytics. Get the free 0 to 10k users playbook.',
  path: '/grow',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
