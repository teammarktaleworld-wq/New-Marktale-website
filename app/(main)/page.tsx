import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import HeroSection from '../components/HeroSection';
import NewYearBand from '../components/newyear/NewYearBand';
import ClientStrip from '../components/home/ClientStrip';
import WorkGallery from '../components/WorkGallery';
import ServicesSection from '../components/ServicesSection';
import Testimonials from '../components/Testimonials';
import PricingSection from '../components/PricingSection';
import HomeFaq from '../components/home/HomeFaq';
import HomeContactSection from '../components/HomeContactSection';

export const metadata: Metadata = pageMeta({
  title: 'Digital Marketing Agency in Delhi & Dubai | MarkTale',
  description:
    'MarkTale is a digital marketing agency in New Delhi and Dubai for SEO, website and app development, branding, social media and Google and Meta Ads.',
  path: '/',
});

export default function Home() {
  return (
    <>
      <HeroSection />
      <NewYearBand />
      <ClientStrip />
      <WorkGallery />
      <ServicesSection />
      <Testimonials />
      <PricingSection />
      <HomeFaq />
      <HomeContactSection />
    </>
  );
}
