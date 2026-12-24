import PageHero from '@/components/ui/PageHero';
import ServicesGrid from '@/components/services/ServicesGrid';
import ProcessSteps from '@/components/services/ProcessSteps';
import TeamCTA from '@/components/TeamCTA';
import ServiceDeepDive from '@/components/services/ServiceDeepDive';

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Everything between idea and sale"
        description="Apps, websites, research, campaigns and content. Take one, or let the same team run all of it."
      />
      <ServicesGrid />
      <ProcessSteps />
      <ServiceDeepDive />
      <TeamCTA />
    </>
  );
}
