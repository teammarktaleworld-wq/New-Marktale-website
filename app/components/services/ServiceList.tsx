'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { services } from '@/lib/servicesData';
import { cn } from '@/lib/utils';

/** Every service as a big line of type. The picture on the right follows the line you are on. */
export default function ServiceList({ dark = false }: { dark?: boolean }) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-x-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)]">
      <ul className={cn('rise-rows border-t', dark ? 'border-white/20' : 'border-line')}>
        {services.map((service, i) => (
          <li key={service.slug} className={cn('border-b', dark ? 'border-white/20' : 'border-line')}>
            <Link
              href={`/services/${service.slug}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className="group relative isolate flex items-center gap-5 py-5 md:py-6"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 -left-4 -right-4 -z-10 origin-left scale-x-0 rounded-[6px] bg-sun transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-x-100"
              />
              <span className="flex-1 transition-colors group-hover:text-ink">
                <span className="block font-heading text-[clamp(1.5rem,2.7vw,2.5rem)] font-semibold leading-[1.08] tracking-[-0.03em]">
                  {service.title}
                </span>
                <span
                  className={cn(
                    'mt-2 block max-w-[56ch] transition-colors group-hover:text-ink',
                    dark ? 'text-white/70' : 'text-muted'
                  )}
                >
                  {service.desc}
                </span>
              </span>
              <ArrowUpRight
                size={30}
                strokeWidth={1.75}
                className="flex-none transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-ink"
              />
            </Link>
          </li>
        ))}
      </ul>

      <div className="hidden lg:block" aria-hidden="true">
        <div className="media sticky top-[calc(var(--nav-h)+40px)] aspect-[4/5]">
          {services.map((service, i) => (
            <Image
              key={service.slug}
              src={service.image}
              alt=""
              fill
              sizes="400px"
              className={cn('art-blue object-cover !transition-opacity !duration-500', i === active ? 'opacity-100' : 'opacity-0')}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
