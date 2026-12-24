import { cn } from '@/lib/utils';
import DrawLine from './DrawLine';
import Pattern from './Pattern';
import Reveal from './Reveal';
import SplitText from './SplitText';

interface StepsProps {
  title: string;
  intro?: string;
  steps: { title: string; desc: string }[];
}

/** An ordered process on black. Numbered because the order matters. */
export default function Steps({ title, intro, steps }: StepsProps) {
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      <Pattern kind="rings" className="-right-[160px] -top-[120px] w-[560px] text-white/12" />
      <div className="wrap band relative">
        <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
          <h2 className="t-title max-w-[14ch]"><SplitText>{title}</SplitText></h2>
          {intro && <p className="t-lead max-w-[40ch] text-white/75">{intro}</p>}
        </div>
        <ol
          className={cn(
            'mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:mt-24',
            steps.length % 3 === 0 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
          )}
        >
          {steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={(i % 4) * 0.08}>
                <span className="font-heading text-[4.5rem] font-bold leading-none tracking-[-0.04em] text-sun">{i + 1}</span>
                <DrawLine className="mt-5 bg-white/40" delay={(i % 4) * 0.12} />
                <h3 className="t-sub pt-5">{step.title}</h3>
                <p className="mt-3 max-w-[36ch] leading-relaxed text-white/75">{step.desc}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
