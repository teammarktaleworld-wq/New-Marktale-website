import Faq from '../../ui/Faq';
import type { ServiceFAQ as FAQType } from '@/lib/servicesData';

export default function ServiceFAQ({ faqs }: { faqs: FAQType[] | undefined }) {
  return <Faq title="Before you ask" items={faqs ?? []} />;
}
