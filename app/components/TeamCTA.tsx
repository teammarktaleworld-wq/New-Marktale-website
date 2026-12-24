import { contact } from '@/lib/contact';
import Circle from './ui/Circle';
import Pattern from './ui/Pattern';
import ScrollScale from './ui/ScrollScale';
import { ButtonLink } from './ui/Button';

/** Closing band. The type does what the sentence says: scale is big, care is close and small. */
export default function TeamCTA() {
  return (
    <section className="relative overflow-hidden bg-sun">
      <Circle tone="sky" className="-bottom-[16vw] -right-[8vw] w-[36vw] min-w-[220px]" />
      <Pattern kind="dots" className="right-[6vw] top-[12%] hidden h-[182px] w-[208px] text-ink/25 lg:block" />
      <div className="wrap band relative">
        <h2>
          <ScrollScale className="t-mega">
            Big enough to
            <br />
            manage scale.
          </ScrollScale>
          <span className="t-sub mt-6 block">Small enough to understand the care you need.</span>
        </h2>
        <p className="t-lead mt-10 max-w-[46ch]">
          An established company with a process for everything, or a self-funded startup looking for its place: we are
          here to make things work.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <ButtonLink href="/contact">Start your project</ButtonLink>
          <a href={contact.offices[0].phoneHref} className="tlink">
            Call {contact.offices[0].phone}
          </a>
        </div>
      </div>
    </section>
  );
}
