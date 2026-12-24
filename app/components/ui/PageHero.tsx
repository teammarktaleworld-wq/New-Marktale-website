import { cn } from '@/lib/utils';
import Circle from './Circle';
import Pattern from './Pattern';
import SplitText from './SplitText';

interface PageHeroProps {
  title: React.ReactNode;
  description?: React.ReactNode;
  tone?: 'light' | 'sun' | 'ink';
  children?: React.ReactNode;
}

const tones = {
  light: 'bg-white text-ink',
  sun: 'bg-sun text-ink',
  ink: 'bg-ink text-white',
};

/** Page opener built like the logo: yellow circle behind the first word, blue one bottom right. */
export default function PageHero({ title, description, tone = 'light', children }: PageHeroProps) {
  return (
    <section className={cn('relative overflow-hidden', tones[tone])}>
      {tone === 'light' && (
        <Circle tone="sun" className="-left-[8vw] -top-[8vw] w-[31vw] min-w-[230px]" />
      )}
      {tone === 'ink' && (
        <Circle tone="sun" className="right-[20vw] -top-[13vw] w-[22vw] min-w-[130px]" />
      )}
      <Circle tone="sky" className="-bottom-[17vw] -right-[7vw] w-[34vw] min-w-[200px]" />
      <Pattern
        kind="dots"
        className={cn('right-[4vw] top-[14%] hidden h-[182px] w-[208px] md:block', tone === 'ink' ? 'text-white/25' : 'text-ink/25')}
      />
      <div className="wrap relative pb-24 pt-20 md:pb-32 md:pt-32">
        <h1 className="t-hero max-w-[13ch]">{typeof title === 'string' ? <SplitText onLoad>{title}</SplitText> : title}</h1>
        {description && (
          <p className={cn('t-lead mt-8 max-w-[50ch]', tone === 'ink' && 'text-white/80')}>{description}</p>
        )}
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}
