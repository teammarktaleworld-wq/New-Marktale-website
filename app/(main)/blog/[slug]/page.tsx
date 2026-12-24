import { notFound } from "next/navigation";
import { db } from "@/lib/firebase";
import { collection, getDocs, query, where } from "firebase/firestore";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import TeamCTA from "@/components/TeamCTA";

type Props = { params: Promise<{ slug: string }> };

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  status?: string;
  excerpt?: string;
  content?: string;
  image?: string;
  category?: string;
  author?: string;
  date?: string | number | Date;
  readTime?: string;
}

// ── Constants & Helpers ───────────────────────────────────────────────
function formatDate(dateValue?: string | number | Date | null) {
  if (!dateValue) return null;
  try {
    return new Date(dateValue).toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return String(dateValue);
  }
}

// ── Data Fetching ─────────────────────────────────────────────────────
async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  try {
    const q = query(collection(db, "blogs"), where("slug", "==", slug));
    const snap = await getDocs(q);
    
    if (snap.empty) return null;
    
    const d = snap.docs[0];
    return { id: d.id, ...d.data() } as BlogPost;
  } catch (err) {
    console.error("Error fetching blog:", err);
    return null;
  }
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  
  if (!blog) return { title: "Article Not Found" };
  
  return {
    title: blog.title,
    description: blog.excerpt || "Read this article on our blog.",
    openGraph: {
      title: blog.title,
      description: blog.excerpt || "",
      images: blog.image ? [{ url: blog.image }] : [],
    },
  };
}

export async function generateStaticParams() {
  try {
    const snap = await getDocs(collection(db, "blogs"));
    return snap.docs
      .filter((d) => d.data().status?.toLowerCase() === "published" && d.data().slug)
      .map((d) => ({ slug: d.data().slug as string }));
  } catch {
    return [];
  }
}

// ── Components ────────────────────────────────────────────────────────
/** Many posts open by repeating their own title as a heading; the page already shows it. */
function withoutRepeatedTitle(html: string, title: string) {
  const plain = (text: string) => text.replace(/<[^>]+>/g, "").trim().toLowerCase();
  const first = html.match(/^\s*<h([12])[^>]*>([\s\S]*?)<\/h\1>/i);
  return first && plain(first[2]) === plain(title) ? html.slice(first[0].length) : html;
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog || blog.status?.toLowerCase() !== "published") notFound();

  const meta = [blog.author && `By ${blog.author}`, formatDate(blog.date), blog.readTime].filter(Boolean);

  return (
    <>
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
              <img src={blog.image} alt="" className="max-h-[680px] w-full object-cover" />
            </div>
          </div>
        )}

        <div className="wrap py-16 md:py-24">
          {blog.content ? (
            <div
              className="article mx-auto max-w-[68ch]"
              dangerouslySetInnerHTML={{ __html: withoutRepeatedTitle(blog.content, blog.title) }}
            />
          ) : (
            <p className="text-center text-muted">This article has no text yet.</p>
          )}
        </div>
      </article>
      <TeamCTA />
    </>
  );
}
