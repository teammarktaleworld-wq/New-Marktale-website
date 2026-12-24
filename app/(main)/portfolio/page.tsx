import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import VisualJourneyHero from '@/components/projects/VisualJourneyHero';
import ProjectsGallery from '@/components/projects/ProjectsGallery';
import BestPostersGallery from '@/components/projects/BestPostersGallery';
import ReelsShowcase from '@/components/projects/ReelsShowcase';
import InfluencerMarketing from '@/components/projects/InfluencerMarketing';
import TeamCTA from '@/components/TeamCTA';

export const metadata: Metadata = pageMeta({
  title: 'Case Studies: Apps, SEO, E-commerce & Branding',
  description:
    'See what MarkTale built and what changed: CabTale with 1M+ downloads, Delhi059 with 650+ Google reviews, BG Foods with 50,000+ orders and more.',
  path: '/portfolio',
});

export default function PortfolioPage() {
  return (
    <>
      <VisualJourneyHero />
      <ProjectsGallery />
      <BestPostersGallery />
      <ReelsShowcase />
      <InfluencerMarketing />
      <TeamCTA />
    </>
  );
}
