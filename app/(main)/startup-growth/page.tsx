import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { ArrowDown, Check, X } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Steps from "@/components/ui/Steps";
import Faq from "@/components/ui/Faq";
import ServiceList from "@/components/services/ServiceList";
import ContactBlock from "@/components/contact/ContactBlock";
import ProjectTile from "@/components/projects/ProjectTile";
import { ButtonLink } from "@/components/ui/Button";
import { projects } from "@/lib/projects";
import Reveal from '@/components/ui/Reveal';
import SplitText from '@/components/ui/SplitText';

export const metadata: Metadata = pageMeta({
  title: "Marketing Agency for Startups in India",
  description:
    "MarkTale is a marketing agency for startups in India. Branding, website, content, SEO, ads and growth systems from one partner. Book a free call.",
  path: "/startup-growth",
});

const PROBLEMS = [
 { title: "No Professional Website", desc: "First impressions matter. Without a solid web presence, you lose credibility before the conversation even starts." },
 { title: "Weak Branding", desc: "If your brand doesn't stand out, you're competing on price alone, a race to the bottom you can't win." },
 { title: "Low Visibility", desc: "Great products go unnoticed without the right SEO, content, and distribution strategy in place." },
 { title: "Poor Lead Generation", desc: "Random social posts don't build pipelines. You need systems that generate qualified leads consistently." },
 { title: "Inconsistent Content", desc: "Posting once in a while won't build trust. Brands that win show up consistently with real value." },
 { title: "No Marketing Strategy", desc: "Tactics without strategy is noise. Most startups try everything and see results from nothing." },
 { title: "Limited Resources", desc: "You can't hire 6 specialists. You need one partner who brings the entire growth stack." },
 { title: "Expensive In-House Teams", desc: "A full marketing team costs ₹5–15L/month. A growth partner delivers more at a fraction of that cost." },
];

const COMPARISONS = [
 { agency: "Sells services, not outcomes", marktale: "Builds complete growth systems" },
 { agency: "Focuses on deliverables only", marktale: "Focuses on real business outcomes" },
 { agency: "Works project to project", marktale: "Acts as your long-term growth partner" },
 { agency: "One-size-fits-all packages", marktale: "Custom strategy for each startup" },
 { agency: "Reports vanity metrics", marktale: "Reports revenue impact and ROI" },
];

const TIMELINE = [
 { title: "Discovery", desc: "Deep dive into your business, audience, and competitive landscape. We learn your world before building in it." },
 { title: "Strategy", desc: "A clear growth roadmap with measurable KPIs, no guesswork, no vague deliverables. Just a focused plan." },
 { title: "Brand Building", desc: "Visual identity, tone of voice, and positioning that makes you unmistakable in your market segment." },
 { title: "Digital Presence", desc: "Website, social media, SEO setup, all channels built to convert visitors into customers, not just exist." },
 { title: "Marketing & Growth", desc: "Content, ads, lead generation, and community, consistent execution that compounds results over time." },
 { title: "Scale & Optimise", desc: "Data-driven iteration, automation, and expansion into new channels as your business grows." },
];

const FAQS = [
 { question: "How do you work with startups?", answer: "We start with a free strategy call to understand your business, stage, and goals. Then we build a custom roadmap, no generic packages. We embed ourselves as your growth team, not just a vendor you call once a month." },
 { question: "What industries do you work with?", answer: "We've built brands across EdTech, Restaurant, Transportation, E-commerce, Real Estate, NGOs, Food & FMCG, and more. If you're building something that needs to grow, we've likely done something similar before." },
 { question: "Do you offer branding and website development together?", answer: "Absolutely, and we recommend starting there. Brand identity and website go hand in hand. We deliver both with a single unified strategy so everything looks and feels consistent." },
 { question: "Can you manage our marketing completely?", answer: "Yes. Our Growth and Scale plans are designed to be your complete marketing function, from strategy to execution to reporting. No need to hire in-house for individual roles." },
 { question: "How do we get started?", answer: "Book a free 30-minute strategy call. We'll audit your current digital presence, identify your biggest growth levers, and give you a clear next step, whether you work with us or not." },
];

export default function StartupGrowthPage() {
  return (
    <>
      <PageHero
        tone="sun"
        title="Turn your startup into a brand people remember"
        description="Branding, website, content, SEO, paid ads and growth systems, so you can launch, grow and scale with one partner."
      >
        <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
          <ButtonLink href="#contact">Book a free call</ButtonLink>
          <a href="#services" className="tlink inline-flex items-center gap-2">
            See what we build <ArrowDown size={18} aria-hidden="true" />
          </a>
        </div>
      </PageHero>

      <section className="bg-white">
        <div className="wrap band">
          <h2 className="t-title max-w-[14ch]"><SplitText>Why most startups struggle to grow</SplitText></h2>
          <dl className="mt-14 grid gap-x-12 border-t-2 border-ink sm:grid-cols-2 lg:grid-cols-4">
            {PROBLEMS.map((problem, i) => (
              <Reveal key={problem.title} delay={(i % 4) * 0.08} className="border-b border-line py-7">
                <dt className="t-sub">{problem.title}</dt>
                <dd className="mt-3 leading-relaxed text-muted">{problem.desc}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section id="services" className="bg-ink text-white">
        <div className="wrap band">
          <h2 className="t-title mb-14 max-w-[14ch]"><SplitText>One partner for all of it</SplitText></h2>
          <ServiceList dark />
        </div>
      </section>

      <section className="bg-white">
        <div className="wrap band">
          <h2 className="t-title max-w-[12ch]"><SplitText>Brands we grew</SplitText></h2>
          <div className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-2">
            {projects.filter((project) => project.featured).map((project) => (
              <ProjectTile key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      <Steps title="Six steps from idea to scale" steps={TIMELINE} />

      <section className="bg-mist">
        <div className="wrap band">
          <h2 className="t-title max-w-[16ch]"><SplitText>An agency, or a growth partner</SplitText></h2>
          <div className="mt-14 grid overflow-hidden rounded-[6px] md:grid-cols-2">
            <div className="bg-white p-7 md:p-12">
              <h3 className="t-sub">A typical agency</h3>
              <ul className="mt-6">
                {COMPARISONS.map((row) => (
                  <li key={row.agency} className="flex gap-4 border-t border-line py-4 text-muted">
                    <X size={20} className="mt-0.5 flex-none" aria-hidden="true" /> {row.agency}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-sun p-7 md:p-12">
              <h3 className="t-sub">MarkTale</h3>
              <ul className="mt-6">
                {COMPARISONS.map((row) => (
                  <li key={row.marktale} className="flex gap-4 border-t border-ink/25 py-4 font-semibold">
                    <Check size={20} className="mt-0.5 flex-none" aria-hidden="true" /> {row.marktale}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Faq items={FAQS} />

      <ContactBlock
        id="contact"
        title="Book a free call"
        intro="Thirty minutes. We look at your digital presence and give you a clear next step, whether you work with us or not."
        form={{ endpoint: "/api/enquiries", source: "startup-growth-landing-page" }}
      />
    </>
  );
}
