import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { services, getServiceBySlug } from "@/data/services";
import { projects } from "@/data/projects";
import ServicePageHero from "@/components/service-page/ServicePageHero";
import ServiceContent from "@/components/service-page/ServiceContent";
import ServiceFeatures from "@/components/service-page/ServiceFeatures";
import ServiceGallery from "@/components/service-page/ServiceGallery";
import ServiceRelatedProjects from "@/components/service-page/ServiceRelatedProjects";
import ServiceCTA from "@/components/service-page/ServiceCTA";

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) return {};
  return {
    title: `${service.title} | Ács és Alpin Kft. – Gánt, Fejér megye`,
    description: service.metaDescription,
    openGraph: {
      title: `${service.title} | Ács és Alpin Kft.`,
      description: service.metaDescription,
      type: "website",
      locale: "hu_HU",
      siteName: "Ács és Alpin Kft.",
    },
  };
}

export default function ServicePage({ params }: PageProps) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  const relatedProjects = projects.filter((p) =>
    service.relatedProjectSlugs.includes(p.slug)
  );

  return (
    <main>
      <ServicePageHero title={service.title} tag={service.tag} />
      <ServiceContent
        paragraphs={service.longDescription}
        title={service.title}
      />
      <ServiceFeatures features={service.features} />
      <ServiceGallery />
      <ServiceRelatedProjects projects={relatedProjects} />
      <ServiceCTA />
    </main>
  );
}
