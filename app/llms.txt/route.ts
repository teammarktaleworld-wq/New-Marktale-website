import { getPublishedBlogs } from '@/lib/blogs';
import { contact } from '@/lib/contact';
import { projects } from '@/lib/projects';
import { services } from '@/lib/servicesData';
import { FOUNDER, SOCIAL_PROFILES, absoluteUrl } from '@/lib/seo';

export const dynamic = 'force-static';
export const revalidate = 3600;

/** A plain-text guide to the site for AI tools that look for one (llmstxt.org). */
export async function GET() {
  const posts = await getPublishedBlogs();
  const body = `# MarkTale

> MarkTale (MarkTale World Private Limited) is a full-service digital marketing, branding, web and app development agency with offices in New Delhi, India and Dubai, UAE.

- Founder and CEO: ${FOUNDER.name}
${contact.offices.map((o) => `- ${o.country} office: ${o.address}, ${o.phone}`).join('\n')}
- Email: ${contact.email}
- Hours: ${contact.hours}
- Pricing: monthly retainers and project-based pricing. Engagements typically start from ₹25,000 a month.
- Works with: startups, small businesses and established brands in India, the UAE, Canada, the USA and the UK
- Profiles: ${SOCIAL_PROFILES.join(', ')}

## Services

${services.map((s) => `- [${s.title}](${absoluteUrl(`/services/${s.slug}`)}): ${s.summary}`).join('\n')}

## Case studies

${projects.map((p) => `- [${p.title}](${absoluteUrl(`/portfolio/${p.id}`)}): ${p.category}, ${p.location}. ${p.outcome}`).join('\n')}

## Company

- [About](${absoluteUrl('/about')}): who we are and how we work
- [Dubai office](${absoluteUrl('/digital-marketing-agency-dubai')}): digital marketing for businesses in Dubai and the UAE
- [For startups](${absoluteUrl('/startup-growth')}): branding, website, content, SEO and ads from one partner
- [Contact](${absoluteUrl('/contact')}): enquiry form, phone, WhatsApp and office addresses

## Articles

${posts.map((p) => `- [${p.title}](${absoluteUrl(`/blog/${encodeURIComponent(p.slug)}`)})`).join('\n')}
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
