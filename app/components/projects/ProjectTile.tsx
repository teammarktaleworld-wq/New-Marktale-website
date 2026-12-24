import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/lib/projects';
import { cn } from '@/lib/utils';
import ScrollMedia from '../ui/ScrollMedia';

/** Case study: the picture, who it was for, and the number that came out of it. */
export default function ProjectTile({ project, className }: { project: Project; className?: string }) {
  return (
    <Link href={`/portfolio/${project.id}`} className="group block">
      <ScrollMedia className={cn('aspect-[3/2]', className)}>
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 55vw"
          className="object-cover"
        />
      </ScrollMedia>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <h3 className="t-sub underline decoration-transparent decoration-[3px] underline-offset-[6px] transition-colors group-hover:decoration-sun">
            {project.title}
          </h3>
          <p className="mt-1.5 text-muted">
            {project.category}, {project.location}
          </p>
        </div>
        <p className="t-sub flex-none text-right text-deep">{project.result}</p>
      </div>
    </Link>
  );
}
