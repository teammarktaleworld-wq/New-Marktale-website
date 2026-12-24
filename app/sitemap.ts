import type { MetadataRoute } from 'next';
import { getPublishedBlogs } from '@/lib/blogs';
import { projects } from '@/lib/projects';
import { services } from '@/lib/servicesData';
import { absoluteUrl } from '@/lib/seo';

export const revalidate = 3600;

const PAGES = [
  '/',
  '/services',
  '/portfolio',
  '/about',
  '/contact',
  '/digital-marketing-agency-dubai',
  '/startup-growth',
  '/grow',
  '/landing-page',
  '/awards',
  '/careers',
  '/blog',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPublishedBlogs();
  const paths = [...PAGES, ...services.map((s) => `/services/${s.slug}`), ...projects.map((p) => `/portfolio/${p.id}`)];
  return [
    // No lastModified here: a made-up date teaches Google to ignore the real ones below.
    ...paths.map((path) => ({ url: absoluteUrl(path) })),
    ...posts.map((post) => {
      const changed = post.modified > post.published ? post.modified : post.published;
      return { url: absoluteUrl(`/blog/${encodeURIComponent(post.slug)}`), ...(changed && { lastModified: changed }) };
    }),
  ];
}
