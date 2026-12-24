import ServiceList from './services/ServiceList';
import Pattern from './ui/Pattern';
import Reveal from './ui/Reveal';
import SplitText from '@/components/ui/SplitText';

export default function ServicesSection() {
  return (
    <section id="services" className="band relative overflow-clip bg-ink text-white">
      <Pattern kind="rings" className="-right-[200px] -top-[160px] w-[680px] text-white/12" />
      <div className="wrap relative">
        <Reveal className="mb-14 grid gap-6 md:mb-20 md:grid-cols-2 md:items-end">
          <h2 className="t-hero max-w-[10ch]"><SplitText>One team, start to sale</SplitText></h2>
          <p className="t-lead max-w-[42ch] text-white/75 md:justify-self-end">
            Strategy, build and marketing sit at the same table here, so your story does not get lost between
            three different vendors.
          </p>
        </Reveal>
        <ServiceList dark />
      </div>
    </section>
  );
}
