import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getAllServiceSlugs, getServiceBySlug } from '@/lib/servicesData';
import ServiceHero from '@/components/services/detail/ServiceHero';
import ServiceContent from '@/components/services/detail/ServiceContent';
import TeamCTA from '@/components/TeamCTA';
import ServiceFAQ from '@/components/services/detail/ServiceFAQ';
import ServiceProof from '@/components/services/detail/ServiceProof';
import { JsonLd, breadcrumbs, organizationRef, pageMeta, absoluteUrl } from '@/lib/seo';

interface ServicePageProps {
    params: Promise<{
        slug: string;
    }>;
}

export async function generateStaticParams() {
    const slugs = getAllServiceSlugs();
    return slugs.map((slug) => ({
        slug: slug,
    }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
    const { slug } = await params;
    const service = getServiceBySlug(slug);

    if (!service) {
        return {
            title: 'Service Not Found',
        };
    }

    return pageMeta({
        title: service.seoTitle,
        description: service.metaDescription,
        path: `/services/${slug}`,
    });
}

export default async function ServicePage({ params }: ServicePageProps) {
    const { slug } = await params;
    const service = getServiceBySlug(slug);

    if (!service) {
        notFound();
    }

    return (
        <>
            <JsonLd
                data={[
                    {
                        '@type': 'Service',
                        name: service.title,
                        serviceType: service.title,
                        description: service.summary,
                        url: absoluteUrl(`/services/${slug}`),
                        provider: organizationRef,
                        areaServed: ['Delhi NCR', 'India', 'Dubai', 'United Arab Emirates'],
                    },
                    breadcrumbs([
                        ['Services', '/services'],
                        [service.title, `/services/${slug}`],
                    ]),
                ]}
            />
            <ServiceHero
                title={service.h1}
                tagline={service.tagline}
                description={service.heroDescription}
                image={service.image}
            />
            <ServiceProof service={service} />
            <ServiceContent sections={service.sections} />
            <ServiceFAQ faqs={service.faqs} />
            <TeamCTA />
        </>
    );
}
