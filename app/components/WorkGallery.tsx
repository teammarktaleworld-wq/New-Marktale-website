import { projects } from '@/lib/projects';
import ProjectTile from './projects/ProjectTile';
import CountUp from './ui/CountUp';
import Reveal from './ui/Reveal';
import { ButtonLink } from './ui/Button';
import SplitText from '@/components/ui/SplitText';

const featured = projects.filter((project) => project.featured).slice(0, 4);

const stats = [
  { value: '150+', label: 'brands scaled' },
  { value: '200%', label: 'average growth' },
  { value: '98%', label: 'of clients stay' },
  { value: '4.95', label: 'client rating out of 5' },
];

export default function WorkGallery() {
  return (
    <section id="work" className="band bg-white">
      <div className="wrap">
        <div className="grid gap-x-[clamp(1.5rem,5vw,5rem)] gap-y-16 md:grid-cols-2">
          <div className="space-y-16 md:space-y-28">
            <Reveal>
              <h2 className="t-hero max-w-[9ch]"><SplitText>Work with a number attached</SplitText></h2>
              <p className="t-lead mt-7 max-w-[40ch] text-muted">
                A restaurant, a ride-hailing app, a grocery brand, an academy. Different tales, same question:
                what changed after we got involved?
              </p>
            </Reveal>
            {featured
              .filter((_, i) => i % 2 === 0)
              .map((project, i) => (
                <Reveal key={project.id}>
                  <ProjectTile project={project} className={i === 0 ? 'aspect-[4/3]' : undefined} />
                </Reveal>
              ))}
          </div>

          <div className="space-y-16 md:space-y-28 md:pt-10">
            {featured
              .filter((_, i) => i % 2 === 1)
              .map((project, i) => (
                <Reveal key={project.id}>
                  <ProjectTile project={project} className={i === 0 ? 'md:aspect-[1/1]' : undefined} />
                </Reveal>
              ))}
            <ButtonLink href="/portfolio">All case studies</ButtonLink>
          </div>
        </div>

        <dl className="mt-24 grid grid-cols-2 gap-y-10 border-t-2 border-ink pt-10 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 text-muted">{stat.label}</dt>
              <dd className="t-title"><CountUp value={stat.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
