import Image from 'next/image';
import SplitText from '../ui/SplitText';

export default function FounderQuote() {
  return (
    <section className="grid bg-mist lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="relative min-h-[460px] bg-sky lg:min-h-[720px]">
        <Image
          src="/founder/founderimage2.webp"
          alt="Kautilya Kalyan, founder and CEO of MarkTale"
          fill
          sizes="(max-width: 1024px) 100vw, 42vw"
          className="object-cover object-top"
        />
      </div>
      <figure className="flex flex-col justify-center px-[clamp(1.25rem,5vw,6rem)] py-16 md:py-24">
        <blockquote>
          <p className="t-title"><SplitText>{'“Numbers don’t lie, and neither do we.”'}</SplitText></p>
          <p className="t-lead mt-8 max-w-[52ch]">
            Every campaign we build is designed to prove its worth, through meaningful leads, measurable revenue and
            growth you can actually see.
          </p>
          <p className="mt-5 max-w-[60ch] text-[1.0625rem] leading-relaxed text-muted">
            At MarkTale, we believe great marketing should be measurable, purposeful and built for the long term. From
            SEO and performance marketing to AI-powered creative and brand strategy, we build growth systems that keep
            their momentum.
          </p>
        </blockquote>
        <figcaption className="mt-10">
          <span className="t-sub block">Kautilya Kalyan</span>
          <span className="mt-1 block text-muted">Founder and CEO</span>
          <a
            href="https://www.linkedin.com/in/kautilyakalyan/"
            target="_blank"
            rel="noopener noreferrer"
            className="tlink mt-5 inline-block"
          >
            Connect on LinkedIn
          </a>
        </figcaption>
      </figure>
    </section>
  );
}
