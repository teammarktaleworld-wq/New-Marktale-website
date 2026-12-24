import VisualJourneyHero from '@/components/projects/VisualJourneyHero';
import ProjectsGallery from '@/components/projects/ProjectsGallery';
import BestPostersGallery from '@/components/projects/BestPostersGallery';
import ReelsShowcase from '@/components/projects/ReelsShowcase';
import InfluencerMarketing from '@/components/projects/InfluencerMarketing';
import TeamCTA from '@/components/TeamCTA';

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
