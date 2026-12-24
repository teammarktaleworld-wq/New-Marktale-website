import type { Metadata } from 'next';
import PageHero from '@/components/ui/PageHero';
import Steps from '@/components/ui/Steps';
import Faq from '@/components/ui/Faq';
import { ButtonLink } from '@/components/ui/Button';
import ServiceList from '@/components/services/ServiceList';
import ProjectTile from '@/components/projects/ProjectTile';
import ContactBlock from '@/components/contact/ContactBlock';
import { contact } from '@/lib/contact';
import { projects } from '@/lib/projects';
import { JsonLd, breadcrumbs, pageMeta } from '@/lib/seo';

const PATH = '/digital-marketing-agency-dubai';
const dubai = contact.offices[1];

export const metadata: Metadata = pageMeta({
  title: 'Digital Marketing Agency in Dubai, UAE | MarkTale',
  description:
    'MarkTale is a digital marketing agency in Dubai for SEO, Google and Meta Ads, social media, branding, websites and apps. Office in Discovery Gardens.',
  path: PATH,
});

const steps = [
  { title: 'Meet', desc: 'We talk in Dubai or on a call about your business, your customers and what growth should look like.' },
  { title: 'Plan', desc: 'You get a clear scope: channels, budget, timeline and the numbers we will report on.' },
  { title: 'Build', desc: 'Our strategists, designers and developers in New Delhi do the work, with one contact for you.' },
  { title: 'Grow', desc: 'We review the results together every month, and move budget to what is bringing in business.' },
];

const faqs = [
  {
    question: 'Where is the MarkTale office in Dubai?',
    answer: `Our Dubai office is in Discovery Gardens. You can call ${dubai.phone} to arrange a meeting before you visit.`,
  },
  {
    question: 'Which services do you offer in Dubai?',
    answer:
      'All of them: SEO, Google Ads and Meta Ads, social media marketing, branding, website and app development, video, lead generation, market research and online reputation management.',
  },
  {
    question: 'Why hire an agency with teams in both Dubai and India?',
    answer:
      'You get someone close by who understands the UAE market, and a full production team in New Delhi. The time difference is only an hour and a half, so both work through the same day.',
  },
  {
    question: 'Can you market an Indian brand in the UAE?',
    answer:
      'Yes. We help Indian brands enter the UAE, and UAE businesses reach customers in India, with research, positioning, a website and campaigns adapted to each market.',
  },
];

const work = ['bg-foods', 'delhi059'].flatMap((id) => projects.find((p) => p.id === id) ?? []);

export default function DubaiPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([['Dubai', PATH]])} />
      <PageHero
        title="Digital marketing agency in Dubai"
        description="SEO, ads, social media, branding, websites and apps for businesses in Dubai and across the UAE, from one team."
      >
        <ButtonLink href="#contact">Start your project</ButtonLink>
      </PageHero>
      <section className="bg-white">
        <div className="wrap band">
          <h2 className="t-title mb-12 max-w-[16ch]">What we do for businesses in the UAE</h2>
          <ServiceList />
        </div>
      </section>
      <Steps title="How we work with you" steps={steps} />
      <section className="bg-white">
        <div className="wrap band">
          <h2 className="t-title max-w-[18ch]">Brands we have grown outside India</h2>
          <div className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-2">
            {work.map((project) => (
              <ProjectTile key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>
      <Faq items={faqs} />
      <ContactBlock
        id="contact"
        title="Tell us your tale"
        intro="Tell us what you are working on in the UAE. We reply within 24 hours."
      />
    </>
  );
}
