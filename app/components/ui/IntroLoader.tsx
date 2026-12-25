import Image from 'next/image';
import { NEW_YEAR, NEW_YEAR_THEME } from '@/lib/newYear';

/**
 * First-visit opener, once per browser session. Pure CSS, so it always clears itself;
 * the inline script in the root layout decides whether it plays.
 */
export default function IntroLoader() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="relative">
        <span className="intro-sun" />
        <span className="intro-sky" />
        <Image
          src="/logos/MarkTale-logo-transparent.png"
          alt=""
          width={1003}
          height={372}
          priority
          sizes="260px"
          className="intro-logo relative h-auto w-[min(62vw,340px)]"
        />
        {NEW_YEAR_THEME && (
          <p className="intro-logo absolute inset-x-0 top-full mt-5 text-center font-heading text-2xl font-semibold text-white">
            Happy New Year {NEW_YEAR}
          </p>
        )}
      </div>
    </div>
  );
}
