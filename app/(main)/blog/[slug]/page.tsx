import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import TeamCTA from "@/components/TeamCTA";
import { getPublishedBlogs } from "@/lib/blogs";
import { services } from "@/lib/servicesData";
import { JsonLd, absoluteUrl, breadcrumbs, clip, organizationRef, pageMeta } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

/** Edits and new posts from the admin reach the live page within the hour. */
export const revalidate = 3600;

const getBlog = async (slug: string) => (await getPublishedBlogs()).find((post) => post.slug === slug);

const formatDate = (day: string) =>
  day && new Date(day).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

/** First match wins, so the narrower topics come first. */
const TOPICS: [pattern: RegExp, service: string][] = [
  [/social media|festive/i, "social-media-marketing"],
  [/performance marketing|google ads|meta ads/i, "performance-marketing"],
  [/reviews/i, "online-reputation-management"],
  [/seo|google business|content marketing|backlink/i, "seo-analytics"],
  [/website|web development|web design/i, "web-development"],
  [/lead|chatbot/i, "lead-generation"],
  [/brand/i, "branding"],
  [/marketing|growth/i, "marketing-plan-development"],
];

const topicOf = (title: string) => TOPICS.find(([pattern]) => pattern.test(title))?.[1];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlog(slug);
  if (!blog) return { title: "Article not found" };
  return pageMeta({
    title: blog.title,
    description: clip(blog.excerpt || blog.title),
    path: `/blog/${slug}`,
    image: blog.image || undefined,
    type: "article",
  });
}

export async function generateStaticParams() {
  return (await getPublishedBlogs()).map(({ slug }) => ({ slug }));
}

// ── Components ────────────────────────────────────────────────────────
/** Many posts open by repeating their own title as a heading; the page already shows it. */
function withoutRepeatedTitle(html: string, title: string) {
  const plain = (text: string) => text.replace(/<[^>]+>/g, "").trim().toLowerCase();
  const first = html.match(/^\s*<h([12])[^>]*>([\s\S]*?)<\/h\1>/i);
  return first && plain(first[2]) === plain(title) ? html.slice(first[0].length) : html;
}

/**
 * Some posts were pasted in as whole HTML documents. Their own title, meta tags and scripts
 * would compete with this page's, and a pasted h1 steps down because the page already has one.
 */
function cleanBody(html: string, title: string) {
  const body = html
    .replace(/<!--[\s\S]*?-->|<!doctype[^>]*>/gi, "")
    .replace(/<(title|script|style)\b[\s\S]*?<\/\1>/gi, "")
    .replace(/<\/?(html|head|body|meta|link)\b[^>]*>/gi, "")
    // Uploaded pictures have a full web address; a local path is a leftover that only shows as broken.
    .replace(/<img\b(?![^>]*\bsrc=["'](?:https?:|data:))[^>]*>/gi, "");
  return withoutRepeatedTitle(body, title).replace(/<(\/?)h1\b/gi, "<$1h2");
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const posts = await getPublishedBlogs();
  const blog = posts.find((post) => post.slug === slug);
  if (!blog) notFound();

  const meta = [`By ${blog.author}`, formatDate(blog.published), blog.readTime].filter(Boolean);
  const topic = topicOf(blog.title);
  const service = services.find((s) => s.slug === topic);
  const others = posts.filter((post) => post.slug !== slug);
  const related = [
    ...others.filter((post) => topicOf(post.title) === topic),
    ...others.filter((post) => topicOf(post.title) !== topic),
  ].slice(0, 3);

  return (
    <>
      <JsonLd
        data={[
          {
            "@type": "BlogPosting",
            headline: blog.title,
            description: clip(blog.excerpt || blog.title),
            mainEntityOfPage: absoluteUrl(`/blog/${slug}`),
            ...(blog.image && { image: blog.image }),
            ...(blog.published && { datePublished: blog.published }),
            ...((blog.modified || blog.published) && {
              dateModified: blog.modified > blog.published ? blog.modified : blog.published,
            }),
            author: blog.author === "MarkTale" ? organizationRef : { "@type": "Person", name: blog.author, worksFor: organizationRef },
            publisher: organizationRef,
            ...(blog.category && { articleSection: blog.category }),
          },
          breadcrumbs([
            ["Blog", "/blog"],
            [blog.title, `/blog/${slug}`],
          ]),
        ]}
      />
      <article className="bg-white">
        <header className="wrap pb-12 pt-12 md:pt-16">
          <Link href="/blog" className="inline-flex items-center gap-2 font-semibold hover:underline">
            <ArrowLeft size={18} aria-hidden="true" /> All articles
          </Link>
          <h1 className="t-title mt-8 max-w-[22ch] text-[clamp(2.25rem,5vw,4.75rem)]">{blog.title}</h1>
          {blog.excerpt && <p className="t-lead mt-7 max-w-[56ch] text-muted">{blog.excerpt}</p>}
          <p className="mt-7 font-medium">{meta.join(", ")}</p>
        </header>

        {blog.image && (
          <div className="wrap">
            <div className="media">
              {/* Article images come from arbitrary hosts, so next/image is not an option here. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={blog.image} alt={blog.title} className="max-h-[680px] w-full object-cover" />
            </div>
          </div>
        )}

        <div className="wrap py-16 md:py-24">
          {blog.content ? (
            <div
              className="article mx-auto max-w-[68ch]"
              dangerouslySetInnerHTML={{ __html: cleanBody(blog.content, blog.title) }}
            />
          ) : (
            <p className="text-center text-muted">This article has no text yet.</p>
          )}
        </div>
        {service && (
          <aside className="wrap pb-16 md:pb-24">
            <div className="mx-auto max-w-[68ch] border-t-2 border-ink pt-8">
              <h2 className="t-sub">Want help with this?</h2>
              <p className="mt-3 text-[1.0625rem] leading-relaxed text-muted">{service.desc}</p>
              <Link href={`/services/${service.slug}`} className="tlink mt-5 inline-block">
                See {service.title}
              </Link>
            </div>
          </aside>
        )}
      </article>
      {related.length > 0 && (
        <section className="border-t border-line bg-white">
          <div className="wrap band">
            <h2 className="t-title">Read next</h2>
            <ul className="mt-10 border-t-2 border-ink">
              {related.map((post) => (
                <li key={post.slug} className="border-b border-line">
                  <Link href={`/blog/${post.slug}`} className="t-sub block py-5 hover:underline">
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <TeamCTA />
    </>
  );
}
