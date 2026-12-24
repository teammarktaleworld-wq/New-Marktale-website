import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import CareersContent from '@/components/careers/CareersContent';
import TeamCulture from '@/components/about/TeamCulture';

export const metadata: Metadata = pageMeta({
  title: 'Digital Marketing Jobs & Internships in Delhi',
  description:
    'Open roles at MarkTale in New Delhi and remote: growth strategy, Next.js development, performance marketing, social media, motion and design.',
  path: '/careers',
});

export default function CareersPage() {
  return (
    <>
      <CareersContent />
      <TeamCulture />
    </>
  );
}
