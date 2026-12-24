import { projects } from '@/lib/projects';
import { cn } from '@/lib/utils';
import ProjectTile from './ProjectTile';
import Reveal from '../ui/Reveal';
import SplitText from '@/components/ui/SplitText';

/** Wide and narrow tiles trade sides row by row, so the page has a rhythm instead of a grid. */
const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7'];

export default function ProjectsGallery() {
  return (
    <section id="work" className="bg-white">
      <div className="wrap band">
        <h2 className="t-title"><SplitText>Case studies</SplitText></h2>
        <div className="mt-14 grid gap-x-10 gap-y-16 lg:grid-cols-12">
          {projects.map((project, i) => {
            const lastAlone = projects.length % 2 === 1 && i === projects.length - 1;
            return (
              <Reveal key={project.id} className={lastAlone ? 'lg:col-span-12' : spans[i % 4]}>
                <ProjectTile
                  project={project}
                  className={cn('aspect-[3/2] lg:aspect-auto lg:h-[440px]', lastAlone && 'lg:h-[520px]')}
                />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
