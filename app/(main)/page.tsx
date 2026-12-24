import HeroSection from '../components/HeroSection';
import ClientStrip from '../components/home/ClientStrip';
import WorkGallery from '../components/WorkGallery';
import ServicesSection from '../components/ServicesSection';
import Testimonials from '../components/Testimonials';
import PricingSection from '../components/PricingSection';
import HomeContactSection from '../components/HomeContactSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <ClientStrip />
      <WorkGallery />
      <ServicesSection />
      <Testimonials />
      <PricingSection />
      <HomeContactSection />
    </>
  );
}
