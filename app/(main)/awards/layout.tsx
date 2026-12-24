import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Awards and Track Record',
  description:
    'The awards, events and career milestones behind MarkTale and its founder Kautilya Kalyan, from the stage to Volvo Cars India and beyond.',
  path: '/awards',
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
