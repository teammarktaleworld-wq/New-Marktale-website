import Image from 'next/image';
import { cn } from '@/lib/utils';
import Reveal from '../ui/Reveal';
import ScrollMedia from '../ui/ScrollMedia';
import SplitText from '@/components/ui/SplitText';

const deepDives = [
    {
        title: "Captivating Visuals",
        subtitle: "Video Content Creation",
        content: "Crafting captivating video content is crucial for brands to engage their audience and showcase their products or services in a compelling manner. Our team of creative professionals specializes in producing high-quality, attention-grabbing videos that tell your brand’s story and drive meaningful connections with your target market.",
        benefits: ["High-quality Production", "Attention-Grabbing", "Brand Storytelling", "Meaningful Connections"],
        image: "/images/services/video_content_1768164776471.png"
    },
    {
        title: "Deep Understanding",
        subtitle: "Market Research",
        content: "We employ a multi-faceted approach to understand your audience:\n\n• Qualitative Research: In-depth interviews and focus groups to understand audience needs, pain points, and preferences.\n• Quantitative Analysis: Analysis of large-scale survey data to identify statistically significant trends.\n• Observational Studies: Ethnographic research observing customers in natural environments.",
        benefits: ["Audience Needs", "Pain Points", "Significant Trends", "Natural Behaviors"],
        image: "/images/services/market_research_1768164791783.png"
    },
    {
        title: "Strategy First",
        subtitle: "Marketing Plan Development",
        content: "We take a strategic, data-driven approach to marketing, blending traditional and digital techniques to create customized solutions for your brand. Our comprehensive planning includes data-driven insights and creative ideation to ensure your marketing efforts yield maximum impact.",
        benefits: ["Comprehensive Planning", "Data-Driven Insights", "Creative Ideation", "Customized Solutions"],
        image: "/images/services/marketing_strategy_1768164808685.png"
    }
];

export default function ServiceDeepDive() {
  return (
    <section className="bg-white">
      <div className="wrap band">
        <h2 className="t-title max-w-[16ch]"><SplitText>We go deeper than the deliverable</SplitText></h2>
        <p className="t-lead mt-6 max-w-[46ch] text-muted">
          Good marketing starts with the mechanics of the business behind it.
        </p>

        <div className="mt-20 space-y-24 md:space-y-32">
          {deepDives.map((dive, i) => (
            <Reveal key={dive.title}>
              <article className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
                <ScrollMedia className={cn('aspect-[4/3]', i % 2 === 1 && 'lg:order-2')}>
                  <Image src={dive.image} alt="" fill sizes="(max-width: 1024px) 100vw, 50vw" className="art-blue object-cover" />
                </ScrollMedia>
                <div>
                  <h3 className="t-title">{dive.subtitle}</h3>
                  <p className="mt-6 whitespace-pre-line text-[1.0625rem] leading-relaxed text-muted">{dive.content}</p>
                  <ul className="mt-8 grid gap-x-8 sm:grid-cols-2">
                    {dive.benefits.map((benefit) => (
                      <li key={benefit} className="border-t border-line py-3 font-semibold">
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
