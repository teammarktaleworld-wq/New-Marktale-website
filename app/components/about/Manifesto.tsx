import PageHero from '../ui/PageHero';
import ScrollWords from '../ui/ScrollWords';

export default function Manifesto() {
  return (
    <>
      <PageHero tone="ink" title="We help brands grow up, and grow" />
      <section className="bg-white">
        <div className="wrap band grid gap-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
          <ScrollWords className="font-heading text-[clamp(1.625rem,2.9vw,2.75rem)] font-semibold leading-[1.15] tracking-[-0.025em]">
            MarkTale is a full-service digital marketing and branding agency. We help startups, businesses and growing
            brands with strategy, website development, SEO, performance marketing and creative branding.
          </ScrollWords>
          <p className="t-lead self-end text-muted">
            What sets us apart is a commitment to results you can measure. Our team puts creativity, strategy and
            technology together to build brands, bring in good leads and make digital experiences that keep a business
            growing for years.
          </p>
        </div>
      </section>
    </>
  );
}
