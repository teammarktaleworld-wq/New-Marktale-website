import { Play } from 'lucide-react';
import FallbackImage from '../ui/FallbackImage';
import SplitText from '@/components/ui/SplitText';

const reels = [
    {
        id: 1,
        title: 'Delhi059 Behind the Scenes',
        brand: 'Delhi059',
        thumbnail: 'https://www.instagram.com/p/DQzEyrTDAXW/media/?size=l',
        instagramUrl: 'https://www.instagram.com/p/DQzEyrTDAXW/',
        views: '125K',
        likes: '8.2K',
        duration: '0:45',
        description: 'A day in the life at Canada\'s favorite restaurant'
    },
    {
        id: 2,
        title: 'Local Ride Driver Stories',
        brand: 'Local Ride',
        thumbnail: 'https://www.instagram.com/p/DSG7FV_jVdI/media/?size=l',
        instagramUrl: 'https://www.instagram.com/p/DSG7FV_jVdI/',
        views: '89K',
        likes: '5.4K',
        duration: '0:32',
        description: 'Real drivers, real stories, zero commission'
    },
    {
        id: 4,
        title: 'Dee Cee Jewelry Showcase',
        brand: 'Dee Cee Accessories',
        thumbnail: '/Feature_logos/deecee.jpg',
        instagramUrl: 'https://www.instagram.com/p/DIYuVCWz2aO/',
        views: '92K',
        likes: '6.8K',
        duration: '0:38',
        description: 'Elegance meets affordability'
    },
    {
        id: 5,
        title: 'Biryani Bar Cooking Magic',
        brand: 'Biryani Bar',
        thumbnail: '/Feature_logos/biryanibar.jpg',
        instagramUrl: undefined,
        views: '178K',
        likes: '14.2K',
        duration: '0:52',
        description: 'The secret to perfect biryani'
    },
    {
        id: 6,
        title: 'CabTale Safety First',
        brand: 'CabTale',
        thumbnail: 'https://www.instagram.com/p/DNH5BkfBSeQ/media/?size=l',
        instagramUrl: 'https://www.instagram.com/p/DNH5BkfBSeQ/',
        views: '45K',
        likes: '3.2K',
        duration: '0:30',
        description: 'Your safety is our priority'
    },
];

const fallbacks: Record<string, string> = {
  Delhi059: '/delhi059-logo.jpg',
  'Local Ride': '/Feature_logos/localride.jpg',
  'Dee Cee Accessories': '/Feature_logos/deecee.jpg',
  CabTale: '/Feature_logos/cabtale.jpg',
};

export default function ReelsShowcase() {
  return (
    <section className="overflow-hidden bg-ink text-white">
      <div className="wrap band">
        <h2 className="t-title max-w-[14ch]"><SplitText>Reels that get watched</SplitText></h2>
        <ul className="-mx-5 mt-14 flex snap-x gap-4 overflow-x-auto px-5 pb-4 lg:mx-0 lg:grid lg:grid-cols-5 lg:gap-5 lg:overflow-visible lg:px-0">
          {reels.map((reel) => {
            const picture = (
              <>
                <span className="media block aspect-[9/16] bg-ink-soft">
                  <FallbackImage
                    src={reel.thumbnail}
                    fallback={fallbacks[reel.brand] ?? '/Feature_logos/biryanibar.jpg'}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 60vw, 20vw"
                    className="object-cover"
                  />
                  {reel.instagramUrl && (
                    <span className="absolute bottom-3 left-3 grid size-12 place-items-center rounded-full bg-sun text-ink">
                      <Play size={18} fill="currentColor" className="ml-0.5" aria-hidden="true" />
                    </span>
                  )}
                </span>
                <span className="t-sub mt-4 block text-[1.25rem]">{reel.title}</span>
                <span className="mt-1 block text-white/70">{reel.views} views</span>
              </>
            );
            return (
              <li key={reel.id} className="w-[62vw] max-w-[280px] flex-none snap-start lg:w-auto lg:max-w-none">
                {reel.instagramUrl ? (
                  <a href={reel.instagramUrl} target="_blank" rel="noopener noreferrer" className="group block">
                    {picture}
                    <span className="sr-only">Watch on Instagram</span>
                  </a>
                ) : (
                  picture
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
