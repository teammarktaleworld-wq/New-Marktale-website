import Link from 'next/link';
import { projects } from '@/lib/projects';
import type { ServiceData } from '@/lib/servicesData';
import ProjectTile from '../../projects/ProjectTile';

/** The short answer first, then the work that backs it up. */
export default function ServiceProof({ service }: { service: ServiceData }) {
  const work = service.caseStudies.flatMap((id) => projects.find((p) => p.id === id) ?? []).slice(0, 2);
  return (
    <section className="border-t border-line bg-white">
      <div className="wrap band">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <h2 className="t-title lg:text-[clamp(2rem,3.2vw,3rem)]">In short</h2>
          <div>
            <p className="t-lead max-w-[62ch]">{service.summary}</p>
            <p className="mt-6 max-w-[62ch] text-muted">
              We work with clients across Delhi NCR, the rest of India and{' '}
              <Link href="/digital-marketing-agency-dubai" className="font-semibold text-ink underline underline-offset-4">
                Dubai
              </Link>
              , in person or over video calls.
            </p>
          </div>
        </div>
        {work.length > 0 && (
          <div className="mt-16 grid gap-x-10 gap-y-14 md:mt-24 md:grid-cols-2">
            {work.map((project) => (
              <ProjectTile key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
