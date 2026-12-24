import type { Metadata } from 'next';
import Link from 'next/link';
import BlogIndex from '@/components/blog/BlogIndex';
import { getPublishedBlogs } from '@/lib/blogs';
import { pageMeta } from '@/lib/seo';

export const revalidate = 3600;

export const metadata: Metadata = pageMeta({
  title: 'Digital Marketing Blog: SEO, Websites & Ads',
  description:
    'Simple guides for business owners on SEO, websites, Google Ads, Meta Ads, social media and branding, written by the MarkTale team in New Delhi.',
  path: '/blog',
});

const PER_PAGE = 9;

export default async function BlogPage() {
  const posts = await getPublishedBlogs();
  const initial = posts
    .slice(0, PER_PAGE)
    .map(({ id, slug, title, excerpt, category, author, readTime, image }) => ({ id, slug, title, excerpt, category, author, readTime, image }));

  return (
    <>
      <BlogIndex initial={initial} initialPages={Math.ceil(posts.length / PER_PAGE) || 1} />
      {posts.length > PER_PAGE && (
        <section className="border-t border-line bg-white">
          <div className="wrap band">
            <h2 className="t-title">Every article</h2>
            <ul className="mt-10 gap-x-12 md:columns-2">
              {posts.map((post) => (
                <li key={post.id} className="break-inside-avoid border-b border-line">
                  <Link href={`/blog/${post.slug}`} className="block py-3.5 font-medium hover:underline">
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
