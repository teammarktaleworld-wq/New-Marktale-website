import ContactBlock from './ContactBlock';
import Faq from '../ui/Faq';

const faqs = [
  {
    question: 'How quickly do you reply?',
    answer:
      'Within 24 hours on business days for anything sent through the form. If it is urgent, message us on WhatsApp.',
  },
  {
    question: 'How fast can you onboard a new client?',
    answer: 'We usually finish discovery and start the work within 5 to 7 business days.',
  },
  {
    question: 'Do you work with pre-seed startups?',
    answer:
      "Yes, we specialize in them. Our 'MaaS for Startups' package gives early-stage founders a full marketing stack without the C-suite costs.",
  },
  {
    question: 'What is your pricing model?',
    answer:
      'We offer monthly retainers (MaaS) and project-based pricing, with no hidden fees. Engagements typically start from ₹25,000 a month.',
  },
  {
    question: 'Can you handle international projects?',
    answer:
      'Yes. We serve clients across India, UAE, USA, UK and Southeast Asia, with regular video calls across time zones.',
  },
];

export default function Contactpagecontent() {
  return (
    <>
      <h1 className="sr-only">Contact MarkTale</h1>
      <ContactBlock
        title="Tell us your tale"
        intro="Tell us what you are working on. A person reads it and replies within 24 hours."
      />
      <iframe
        src="https://maps.google.com/maps?q=Chattarpur,%20New%20Delhi%20110074&t=&z=14&ie=UTF8&iwloc=&output=embed"
        title="Map showing Chattarpur, New Delhi"
        loading="lazy"
        className="block h-[420px] w-full border-0"
      />
      <Faq items={faqs} />
    </>
  );
}
