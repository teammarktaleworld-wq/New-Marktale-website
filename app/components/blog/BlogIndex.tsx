'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

const CATEGORIES = [
  'All',
  'Leadership',
  'Career Growth',
  'Productivity',
  'Mindset',
  'Technology',
  'Business',
  'Wellness',
  'Finance',
];

const LIMIT = 9;

export type BlogCard = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  readTime: string;
  image: string;
};

/** Falls back to a brand colour tile with the title's first letter when there is no picture. */
function Cover({ blog, className }: { blog: BlogCard; className: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={cn('media grid place-items-center bg-sun', className)}>
      {blog.image && !failed ? (
        // eslint-disable-next-line @next/next/no-img-element -- covers come from arbitrary hosts
        <img src={blog.image} alt="" onError={() => setFailed(true)} className="absolute inset-0 size-full object-cover" />
      ) : (
        <span aria-hidden="true" className="t-mega">
          {blog.title.charAt(0)}
        </span>
      )}
    </div>
  );
}

const byline = (blog: BlogCard) => [blog.category, blog.author, blog.readTime].filter(Boolean).join(', ');

interface BlogIndexProps {
  /** First page of posts, rendered on the server so readers and crawlers get it without waiting. */
  initial: BlogCard[];
  initialPages: number;
}

export default function BlogIndex({ initial, initialPages }: BlogIndexProps) {
  const [blogs, setBlogs] = useState(initial);
  const [loading, setLoading] = useState(initial.length === 0);
  const skipFetch = useRef(initial.length > 0);
  const [failed, setFailed] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(initialPages);

  const fetchBlogs = useCallback(async () => {
    setLoading(true);
    setFailed(false);
    try {
      const qs = new URLSearchParams({ status: 'Published', limit: String(LIMIT), page: String(page) });
      if (category !== 'All') qs.set('category', category);
      const res = await fetch(`/api/blogs?${qs}`);
      if (!res.ok) throw new Error(`Blog list failed: ${res.status}`);
      const data = await res.json();
      setBlogs(data.blogs || []);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      console.error(err);
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }, [category, page]);

  useEffect(() => {
    if (skipFetch.current) {
      skipFetch.current = false;
      return;
    }
    void fetchBlogs();
  }, [fetchBlogs]);

  const term = search.trim().toLowerCase();
  const visible = term
    ? blogs.filter((b) => b.title.toLowerCase().includes(term) || (b.excerpt ?? '').toLowerCase().includes(term))
    : blogs;
  const lead = !term && page === 1 ? visible[0] : undefined;
  const rest = lead ? visible.slice(1) : visible;

  const choose = (name: string) => {
    setCategory(name);
    setPage(1);
  };

  return (
    <div className="bg-white">
      <header className="wrap pt-16 md:pt-24">
        <h1 className="t-mega">Blog</h1>
        <p className="t-lead mt-6 max-w-[44ch] text-muted">Plain guides to SEO, websites, ads, branding and growing a business, from people doing the work.</p>
        <div className="mt-12 flex flex-col gap-6 border-b-2 border-ink pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="-mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:flex-wrap lg:px-0" role="group" aria-label="Filter by topic">
            {CATEGORIES.map((name) => (
              <button
                key={name}
                aria-pressed={category === name}
                onClick={() => choose(name)}
                className={cn(
                  'flex-none cursor-pointer rounded-full border-2 px-4 py-2 font-medium transition-colors',
                  category === name ? 'border-ink bg-sun' : 'border-line hover:border-ink'
                )}
              >
                {name}
              </button>
            ))}
          </div>
          <label className="relative block flex-none lg:w-64">
            <span className="sr-only">Search this page of articles</span>
            <Search size={18} className="absolute left-0 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search"
              className="field !py-2 !pl-8"
            />
          </label>
        </div>
      </header>

      <div className="wrap pb-28 pt-14" aria-busy={loading}>
        {loading ? (
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading articles">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i}>
                <div className="aspect-[3/2] rounded-[6px] skeleton" />
                <div className="mt-5 h-6 w-4/5 rounded skeleton" />
                <div className="mt-3 h-4 w-2/5 rounded skeleton" />
              </div>
            ))}
          </div>
        ) : failed ? (
          <div className="py-16">
            <p className="t-title">The articles did not load</p>
            <button onClick={() => void fetchBlogs()} className="tlink mt-6 cursor-pointer">
              Try again
            </button>
          </div>
        ) : visible.length === 0 ? (
          <div className="py-16">
            <p className="t-title">{term ? `Nothing matches “${search}”` : 'Nothing here yet'}</p>
            <button
              onClick={() => {
                setSearch('');
                choose('All');
              }}
              className="tlink mt-6 cursor-pointer"
            >
              Show all articles
            </button>
          </div>
        ) : (
          <>
            {lead && (
              <Link href={`/blog/${lead.slug}`} className="group mb-20 grid items-center gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-14">
                <Cover blog={lead} className="aspect-[3/2]" />
                <div>
                  <h2 className="t-title underline decoration-transparent decoration-4 underline-offset-8 transition-colors group-hover:decoration-sun">
                    {lead.title}
                  </h2>
                  {lead.excerpt && <p className="t-lead mt-5 line-clamp-3 text-muted">{lead.excerpt}</p>}
                  <p className="mt-6 font-medium">{byline(lead)}</p>
                </div>
              </Link>
            )}
            <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((blog) => (
                <li key={blog.id}>
                  <Link href={`/blog/${blog.slug}`} className="group block">
                    <Cover blog={blog} className="aspect-[3/2]" />
                    <h2 className="t-sub mt-5 underline decoration-transparent decoration-[3px] underline-offset-[6px] transition-colors group-hover:decoration-sun">
                      {blog.title}
                    </h2>
                    <p className="mt-3 text-muted">{byline(blog)}</p>
                  </Link>
                </li>
              ))}
            </ul>
            {totalPages > 1 && !term && (
              <nav aria-label="Pages" className="mt-20 flex items-center justify-between border-t-2 border-ink pt-6">
                <button
                  onClick={() => setPage(page - 1)}
                  disabled={page <= 1}
                  className="t-sub inline-flex cursor-pointer items-center gap-2 disabled:cursor-default disabled:opacity-30"
                >
                  <ArrowLeft size={20} aria-hidden="true" /> Newer
                </button>
                <span className="text-muted">
                  Page {page} of {totalPages}
                </span>
                <button
                  onClick={() => setPage(page + 1)}
                  disabled={page >= totalPages}
                  className="t-sub inline-flex cursor-pointer items-center gap-2 disabled:cursor-default disabled:opacity-30"
                >
                  Older <ArrowRight size={20} aria-hidden="true" />
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </div>
  );
}
