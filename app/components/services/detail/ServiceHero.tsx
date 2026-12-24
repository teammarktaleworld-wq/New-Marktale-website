import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import Circle from '../../ui/Circle';
import { ButtonLink } from '../../ui/Button';

interface ServiceHeroProps {
  title: string;
  tagline: string;
  description: string;
  image: string;
}

export default function ServiceHero({ title, tagline, description, image }: ServiceHeroProps) {
  return (
    <section className="relative overflow-hidden bg-white">
      <Circle tone="sun" className="-left-[9vw] -top-[9vw] w-[34vw] min-w-[230px]" />
      <div className="wrap relative grid items-center gap-14 pb-20 pt-12 md:pb-28 md:pt-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
        <div>
          <Link href="/services" className="inline-flex items-center gap-2 font-semibold hover:underline">
            <ArrowLeft size={18} aria-hidden="true" /> All services
          </Link>
          <h1 className="t-hero mt-8">{title}</h1>
          <p className="t-sub mt-7 max-w-[30ch]">{tagline}</p>
          <p className="t-lead mt-5 max-w-[54ch] text-muted">{description}</p>
          <ButtonLink href="/contact" className="mt-10">
            Start your project
          </ButtonLink>
        </div>
        <div className="relative">
          <Circle tone="sky" className="-bottom-[7vw] -right-[9vw] w-[26vw] min-w-[180px]" />
          <div className="media aspect-square">
            <Image src={image} alt="" fill priority sizes="(max-width: 1024px) 100vw, 42vw" className="art-blue object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
