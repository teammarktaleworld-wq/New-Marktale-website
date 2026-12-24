import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { projects } from '@/lib/projects';
import { services } from '@/lib/servicesData';
import { JsonLd, absoluteUrl, breadcrumbs, clip, organizationRef, pageMeta } from '@/lib/seo';
import { ButtonLink } from '@/components/ui/Button';
import CountUp from '@/components/ui/CountUp';
import SplitText from '@/components/ui/SplitText';
import ScrollMedia from '@/components/ui/ScrollMedia';

type Props = { params: Promise<{ id: string }> };

export async function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return { title: 'Project not found' };
  return pageMeta({
    title: `${project.title} case study: ${project.result}`,
    description: clip(`${project.tagline.replace(/\.$/, '')}. How MarkTale helped this ${project.category} brand in ${project.location} with ${project.services.slice(0, 3).join(', ')}.`),
    path: `/portfolio/${id}`,
    image: project.heroImage ?? project.image,
    type: 'article',
  });
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const index = projects.findIndex((p) => p.id === id);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const story = [
    { title: 'The client', text: project.overview },
    { title: 'The problem', text: project.challenge },
    { title: 'What we did', text: project.solution },
  ];
  const related = services.filter((service) => service.caseStudies.includes(project.id));
  const facts = [
    { label: 'Industry', value: project.category },
    { label: 'Location', value: project.location },
    { label: 'Year', value: project.year },
    { label: 'Growth', value: project.growth },
  ].filter((fact) => fact.value);

  return (
    <article className="bg-white">
      <JsonLd
        data={[
          {
            '@type': 'CreativeWork',
            name: `${project.title} case study`,
            headline: project.tagline,
            description: project.overview,
            url: absoluteUrl(`/portfolio/${project.id}`),
            image: absoluteUrl(project.heroImage ?? project.image),
            creator: organizationRef,
            about: { '@type': 'Organization', name: project.client ?? project.title, ...(project.website && { url: project.website }) },
            keywords: project.services.join(', '),
          },
          breadcrumbs([
            ['Work', '/portfolio'],
            [project.title, `/portfolio/${project.id}`],
          ]),
        ]}
      />
      <header className="wrap pb-14 pt-12 md:pt-16">
        <Link href="/portfolio" className="inline-flex items-center gap-2 font-semibold hover:underline">
          <ArrowLeft size={18} aria-hidden="true" /> All work
        </Link>
        <h1 className="t-mega mt-8">{project.title}</h1>
        <p className="t-lead mt-6 max-w-[40ch] text-muted">{project.tagline}</p>
      </header>

      <div className="wrap">
        <ScrollMedia className="aspect-[4/3] md:aspect-video">
          <Image
            src={project.heroImage ?? project.image}
            alt={`${project.title}, ${project.category} project by MarkTale`}
            fill
            priority
            sizes="(max-width: 1360px) 100vw, 1360px"
            className="object-cover"
          />
        </ScrollMedia>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-6 border-b border-line py-8 md:grid-cols-4">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="text-muted">{fact.label}</dt>
              <dd className="t-sub mt-1">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="wrap band space-y-16 md:space-y-24">
        {story.map((part) => (
          <section key={part.title} className="grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
            <h2 className="t-title text-[clamp(2rem,3.4vw,3.25rem)]">{part.title}</h2>
            <p className="t-lead max-w-[62ch]">{part.text}</p>
          </section>
        ))}
        <section className="grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
          <h2 className="t-title text-[clamp(2rem,3.4vw,3.25rem)]"><SplitText>Services</SplitText></h2>
          <div>
            <ul className="border-t border-line">
              {project.services.map((service) => (
                <li key={service} className="t-sub border-b border-line py-4">
                  {service}
                </li>
              ))}
            </ul>
            {project.technologies && project.technologies.length > 0 && (
              <p className="mt-6 text-muted">Built with {project.technologies.join(', ')}.</p>
            )}
            {related.length > 0 && (
              <p className="mt-6 text-muted">
                Need something similar? See{' '}
                {related.map((service, i) => (
                  <span key={service.slug}>
                    {i > 0 && (i === related.length - 1 ? ' and ' : ', ')}
                    <Link href={`/services/${service.slug}`} className="font-semibold text-ink underline underline-offset-4">
                      {service.title}
                    </Link>
                  </span>
                ))}
                .
              </p>
            )}
            {project.website && (
              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                className="tlink mt-8 inline-flex items-center gap-1.5"
              >
                Visit the live site <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            )}
          </div>
        </section>
      </div>

      {project.gallery && project.gallery.length > 0 && (
        <section className="wrap grid gap-5 pb-24 sm:grid-cols-2" aria-label="Project images">
          {project.gallery.map((src, i) => (
            <ScrollMedia key={src} className="aspect-video">
              <Image src={src} alt={`${project.title}, image ${i + 1}`} fill sizes="(max-width: 640px) 100vw, 50vw" className="object-cover" />
            </ScrollMedia>
          ))}
        </section>
      )}

      <section className="bg-sun">
        <div className="wrap band">
          <h2 className="t-title"><SplitText>What changed</SplitText></h2>
          <p className="t-lead mt-6 max-w-[56ch]">{project.outcome}</p>
          <dl className="mt-16 grid gap-10 border-t-2 border-ink pt-8 sm:grid-cols-3">
            {project.stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-3 text-lg">{stat.label}</dt>
                <dd className="t-hero"><CountUp value={stat.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {project.testimonial && (
        <section className="bg-deep text-white">
          <figure className="wrap band">
            <blockquote className="t-title max-w-[24ch] text-[clamp(2rem,3.8vw,3.5rem)]">“{project.testimonial.quote}”</blockquote>
            <figcaption className="mt-9">
              <span className="t-sub block">{project.testimonial.author}</span>
              <span className="mt-1 block text-white/85">{project.testimonial.role}</span>
            </figcaption>
          </figure>
        </section>
      )}

      <section className="bg-ink text-white">
        <div className="wrap grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <h2 className="text-lg text-white/75">Next project</h2>
            <Link href={`/portfolio/${next.id}`} className="t-hero mt-3 block transition-colors hover:text-sun">
              {next.title}
            </Link>
          </div>
          <div className="lg:justify-self-end">
            <p className="t-lead mb-6 max-w-[28ch]">Want a page like this about your brand?</p>
            <ButtonLink href="/contact" variant="sun">
              Start your project
            </ButtonLink>
          </div>
        </div>
      </section>
    </article>
  );
}
