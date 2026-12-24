import Faq from '../ui/Faq';

const faqs = [
  {
    question: 'What does MarkTale do?',
    answer:
      'MarkTale is a full-service digital marketing agency with offices in New Delhi and Dubai. We handle SEO, Google and Meta Ads, social media, branding, website and app development, video, lead generation, market research and online reputation management.',
  },
  {
    question: 'How much does a digital marketing agency in Delhi cost?',
    answer:
      'It depends on the channels you need and how much content and advertising is involved. At MarkTale, monthly engagements typically start from ₹25,000. Websites, apps and branding are quoted as fixed projects, with no hidden fees.',
  },
  {
    question: 'Do you work with startups and small businesses?',
    answer:
      'Yes. The Startup Building Plan covers a website, brand setup, social media, content and SEO basics in one package, and the Growth Plan adds paid ads, funnels and e-commerce once you are selling.',
  },
  {
    question: 'How do I choose the right digital marketing agency?',
    answer:
      'Ask to see work with real numbers, find out who will actually do yours, and agree on what will be measured before you sign. Be careful with anyone who guarantees a first position on Google.',
  },
  {
    question: 'Which areas do you serve?',
    answer:
      'Our New Delhi office is in Chattarpur and serves Delhi NCR, including Gurugram and Noida. Our Dubai office is in Discovery Gardens. We also work with clients in Canada, the USA and the UK over video calls.',
  },
];

export default function HomeFaq() {
  return <Faq items={faqs} />;
}
