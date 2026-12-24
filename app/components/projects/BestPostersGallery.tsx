'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Expand, X } from 'lucide-react';
import FallbackImage from '../ui/FallbackImage';
import { cn } from '@/lib/utils';
import SplitText from '@/components/ui/SplitText';

interface Poster {
  id: number;
  title: string;
  brand: string;
  category: string;
  image: string;
  description: string;
  link?: string;
}

const categories = ['All', 'Social Media', 'Print', 'Digital Ads', 'Branding', 'Events'];

const posters: Poster[] = [
    {
        id: 1,
        title: 'Delhi059 Grand Opening',
        brand: 'Delhi059',
        category: 'Social Media',
        image: 'https://www.instagram.com/p/DBjCxUbuKge/media/?size=l',
        description: 'Launch campaign that generated 10K+ impressions',
        link: 'https://www.instagram.com/p/DBjCxUbuKge/'
    },
    {
        id: 2,
        title: 'Local Ride App Launch',
        brand: 'Local Ride',
        category: 'Digital Ads',
        image: 'https://www.instagram.com/p/DSGIHDZgcQm/media/?size=l',
        description: 'Zero commission driver campaign',
        link: 'https://www.instagram.com/p/DSGIHDZgcQm/'
    },
    {
        id: 3,
        title: 'BG Foods Festive Special',
        brand: 'BG Foods',
        category: 'Social Media',
        image: '/Feature_logos/bgfoods.jpeg',
        description: 'Diwali campaign with 50K+ reach'
    },
    {
        id: 4,
        title: 'Promac Luxury Homes',
        brand: 'Promac Advisory',
        category: 'Print',
        image: '/creatives/promaccreatives.png',
        description: 'Premium real estate brochure design'
    },
    {
        id: 5,
        title: 'Astro Nexus Zodiac Series',
        brand: 'Astro Nexus',
        category: 'Branding',
        image: 'https://www.instagram.com/p/DTSxqv6iNh5/media/?size=l',
        description: 'Complete brand identity redesign',
        link: 'https://www.instagram.com/p/DTSxqv6iNh5/'
    },
    {
        id: 6,
        title: 'Dee Cee Jewelry Collection',
        brand: 'Dee Cee Accessories',
        category: 'Social Media',
        image: '/Feature_logos/deecee.jpg',
        description: 'Product photography campaign',
        link: 'https://www.instagram.com/p/DHIHRiZSdrU/'
    },
    {
        id: 7,
        title: 'Biryani Bar Menu Launch',
        brand: 'Biryani Bar',
        category: 'Print',
        image: '/creatives/biryanibar.jpg',
        description: 'Premium menu design and photography'
    },
    {
        id: 8,
        title: 'CabTale Safety Campaign',
        brand: 'CabTale',
        category: 'Digital Ads',
        image: 'https://www.instagram.com/p/DOLPnqODw42/media/?size=l',
        description: 'Safety-first messaging campaign',
        link: 'https://www.instagram.com/p/DOLPnqODw42/'
    },
    {
        id: 9,
        title: 'BG Foundation Charity Drive',
        brand: 'BG Foundation',
        category: 'Events',
        image: 'https://www.instagram.com/p/DRelzQxjF9d/media/?size=l',
        description: 'Community outreach event branding',
        link: 'https://www.instagram.com/p/DRelzQxjF9d/?img_index=1'
    },
    {
        id: 10,
        title: 'Read Abroad Study Guide',
        brand: 'Read Abroad',
        category: 'Branding',
        image: 'https://www.instagram.com/p/DR1YULWEegw/media/?size=l',
        description: 'Educational branding materials',
        link: 'https://www.instagram.com/p/DR1YULWEegw/'
    },
    {
        id: 11,
        title: 'Writing Rodgers Workshop',
        brand: 'Writing Rodgers',
        category: 'Events',
        image: '/creatives/writingrodgerscreative.jpg',
        description: 'Creative writing workshop promotion'
    },
    {
        id: 12,
        title: 'TripTale Travel Stories',
        brand: 'TripTale',
        category: 'Social Media',
        image: 'https://www.instagram.com/p/DOdLasDCRCO/media/?size=l',
        description: 'Engaging travel content series',
        link: 'https://www.instagram.com/p/DOdLasDCRCO/'
    }
];

const FALLBACK = '/logos/MarkTale-logo-transparent-dark-text.png';

function PosterPicture({ poster }: { poster: Poster }) {
  const Icon = poster.link ? ArrowUpRight : Expand;
  return (
    <>
      <span className="media block aspect-[4/5]">
        <FallbackImage
          src={poster.image}
          fallback={FALLBACK}
          alt={poster.title}
          fill
          sizes="(max-width: 640px) 50vw, 25vw"
          className="object-cover"
        />
        <span className="absolute bottom-3 right-3 grid size-10 place-items-center rounded-full bg-sun">
          <Icon size={18} aria-hidden="true" />
        </span>
      </span>
      <span className="mt-3 block font-heading text-lg font-semibold leading-tight">{poster.title}</span>
      <span className="mt-1 block text-[0.9375rem] text-muted">{poster.description}</span>
    </>
  );
}

export default function BestPostersGallery() {
  const [category, setCategory] = useState('All');
  const [open, setOpen] = useState<Poster | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) dialog.current?.showModal();
  }, [open]);

  const visible = category === 'All' ? posters : posters.filter((poster) => poster.category === category);

  return (
    <section className="bg-mist">
      <div className="wrap band">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
          <h2 className="t-title"><SplitText>Posters and posts</SplitText></h2>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter posters">
            {categories.map((name) => (
              <button
                key={name}
                aria-pressed={category === name}
                onClick={() => setCategory(name)}
                className={cn(
                  'cursor-pointer rounded-full border-2 px-4 py-2 font-medium transition-colors',
                  category === name ? 'border-ink bg-ink text-white' : 'border-line bg-white hover:border-ink'
                )}
              >
                {name}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {visible.map((poster) => (
            <li key={poster.id}>
              {poster.link ? (
                <a href={poster.link} target="_blank" rel="noopener noreferrer" className="group block">
                  <PosterPicture poster={poster} />
                  <span className="sr-only">, opens on Instagram</span>
                </a>
              ) : (
                <button onClick={() => setOpen(poster)} className="group block w-full cursor-pointer text-left">
                  <PosterPicture poster={poster} />
                </button>
              )}
            </li>
          ))}
        </ul>
      </div>

      <dialog
        ref={dialog}
        aria-label={open?.title}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto max-h-[92vh] w-[min(92vw,720px)] overflow-visible bg-transparent backdrop:bg-ink/90"
      >
        {open && (
          <div className="relative">
            <div className="relative h-[72vh]">
              <FallbackImage src={open.image} fallback={FALLBACK} alt={open.title} fill sizes="720px" className="object-contain" />
            </div>
            <p className="t-sub mt-4 text-center text-white">{open.title}</p>
            <button
              onClick={() => dialog.current?.close()}
              aria-label="Close"
              className="absolute right-0 top-0 grid size-11 cursor-pointer place-items-center rounded-full bg-sun text-ink"
            >
              <X size={20} />
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
