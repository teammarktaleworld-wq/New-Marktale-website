import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Manifesto from '@/components/about/Manifesto';
import PhilosophyGrid from '@/components/about/PhilosophyGrid';
import FounderQuote from '@/components/about/FounderQuote';
import CompanyFacts from '@/components/about/CompanyFacts';
import HomeContactSection from '@/components/HomeContactSection';

export const metadata: Metadata = pageMeta({
  title: 'About MarkTale: Marketing & Branding Agency, New Delhi',
  description:
    'Meet MarkTale, a digital marketing, branding, web and app agency founded by Kautilya Kalyan, with offices in New Delhi and Dubai.',
  path: '/about',
});

export default function AboutPage() {
  return (
    <>
      <Manifesto />
      <PhilosophyGrid />
      <FounderQuote />
      <CompanyFacts />
      <HomeContactSection />
    </>
  );
}
