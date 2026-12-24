import type { Metadata } from 'next';
import Contactpagecontent from '@/components/contact/Contactpagecontent';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Talk to MarkTale in New Delhi or Dubai about your website, app, brand or campaign.',
};

export default function ContactPage() {
  return <Contactpagecontent />;
}
