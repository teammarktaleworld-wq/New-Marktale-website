import { cache } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from './firebase';
import { clip } from './seo';

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  author: string;
  readTime: string;
  /** Publish day as YYYY-MM-DD, or an empty string when the post has no usable date. */
  published: string;
  modified: string;
}

const entities: Record<string, string> = { '&amp;': '&', '&nbsp;': ' ', '&quot;': '"', '&#39;': "'", '&lt;': '<', '&gt;': '>' };

const plainText = (html = '') =>
  html
    .replace(/<(title|script|style)\b[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(?:amp|nbsp|quot|#39|lt|gt);/g, (e) => entities[e])
    .replace(/\s+/g, ' ')
    .trim();

/** The editor saves days as text ("Dec 23, 2026"); reading them as UTC keeps the day from shifting. */
function isoDay(value: unknown) {
  if (typeof value !== 'string' || !value) return '';
  const time = Date.parse(/^\d{4}-/.test(value) ? value : `${value} UTC`);
  return Number.isNaN(time) ? '' : new Date(time).toISOString().slice(0, 10);
}

const stampDay = (value: unknown) => {
  const date = (value as { toDate?: () => Date } | undefined)?.toDate?.();
  return date ? date.toISOString().slice(0, 10) : '';
};

const authorName = (raw = '') => {
  const name = raw.trim().toLowerCase();
  return !name || name === 'host' ? 'MarkTale' : name.replace(/(^|\s)\S/g, (c) => c.toUpperCase());
};

/** Every published post, newest first. One read per request, shared by everything on the page. */
export const getPublishedBlogs = cache(async (): Promise<BlogPost[]> => {
  const snap = await getDocs(collection(db, 'blogs')).catch((error) => {
    // An unreachable database must not stop a deploy. Later on, throwing keeps the last good page up.
    if (process.env.NEXT_PHASE !== 'phase-production-build') throw error;
    console.error('Blog posts skipped in this build:', error);
    return { docs: [] };
  });
  return snap.docs
    .map((doc) => ({ id: doc.id, data: doc.data() }))
    .filter(({ data }) => data.status?.toLowerCase() === 'published' && data.slug)
    .map(({ id, data }) => {
      const title = plainText(data.title);
      const body = plainText(data.content);
      const opening = body.toLowerCase().startsWith(title.toLowerCase()) ? body.slice(title.length) : body;
      return {
        id,
        slug: data.slug,
        title,
        excerpt: clip(plainText(data.excerpt) || opening, 220),
        content: data.content ?? '',
        image: data.image ?? '',
        category: data.category ?? '',
        author: authorName(data.author),
        readTime: data.readTime ?? '',
        published: isoDay(data.date) || stampDay(data.createdAt),
        modified: stampDay(data.updatedAt),
        created: data.createdAt?.toMillis?.() ?? 0,
      };
    })
    .sort((a, b) => b.published.localeCompare(a.published) || b.created - a.created);
});
