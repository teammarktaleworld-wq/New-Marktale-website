import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getAllServiceSlugs, getServiceBySlug } from '@/lib/servicesData';
import ServiceHero from '@/components/services/detail/ServiceHero';
import ServiceContent from '@/components/services/detail/ServiceContent';
import TeamCTA from '@/components/TeamCTA';
import ServiceFAQ from '@/components/services/detail/ServiceFAQ';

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

    return {
        title: `${service.title}`,
        description: service.metaDescription,
    };
}

export default async function ServicePage({ params }: ServicePageProps) {
    const { slug } = await params;
    const service = getServiceBySlug(slug);

    if (!service) {
        notFound();
    }

    return (
        <>
            <ServiceHero
                title={service.title}
                tagline={service.tagline}
                description={service.heroDescription}
                image={service.image}
            />
            <ServiceContent sections={service.sections} />
            <ServiceFAQ faqs={service.faqs} />
            <TeamCTA />
        </>
    );
}
