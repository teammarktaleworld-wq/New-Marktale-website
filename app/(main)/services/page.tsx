import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import PageHero from '@/components/ui/PageHero';
import ServicesGrid from '@/components/services/ServicesGrid';
import ProcessSteps from '@/components/services/ProcessSteps';
import TeamCTA from '@/components/TeamCTA';
import ServiceDeepDive from '@/components/services/ServiceDeepDive';

export const metadata: Metadata = pageMeta({
  title: 'Digital Marketing, SEO, Web & App Development Services',
  description:
    'See all MarkTale services: SEO, performance marketing, social media, branding, website and app development, video, lead generation and ORM.',
  path: '/services',
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Everything between idea and sale"
        description="Digital marketing, SEO, branding, websites and apps for businesses in Delhi NCR, Dubai and beyond. Take one, or let the same team run all of it."
      />
      <ServicesGrid />
      <ProcessSteps />
      <ServiceDeepDive />
      <TeamCTA />
    </>
  );
}
