import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllDomainSlugs, getDomainBySlug } from "@/data/domains";
import DomainPageClient from "@/components/domain/DomainPageClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllDomainSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const domain = getDomainBySlug(slug);

  if (!domain) {
    return {
      title: "Domain Not Found | TechDenLab",
      description: "The requested curriculum domain could not be found.",
    };
  }

  return {
    title: domain.seo.title,
    description: domain.seo.description,
    keywords: domain.seo.keywords,
    alternates: {
      canonical: `https://techdenlab.com/domains/${domain.slug}`,
    },
    openGraph: {
      title: domain.seo.title,
      description: domain.seo.description,
      url: `https://techdenlab.com/domains/${domain.slug}`,
      siteName: "TechDenLab",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: "/techdenlab-logo.jpeg",
          width: 1200,
          height: 630,
          alt: `${domain.title} Curriculum - TechDenLab`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: domain.seo.title,
      description: domain.seo.description,
      images: ["/techdenlab-logo.jpeg"],
    },
  };
}

export default async function DomainPage({ params }: PageProps) {
  const { slug } = await params;
  const domain = getDomainBySlug(slug);

  if (!domain) {
    notFound();
  }

  // JSON-LD Structured Data for Course
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": domain.title,
    "description": domain.description,
    "provider": {
      "@type": "Organization",
      "name": "TechDenLab",
      "sameAs": "https://techdenlab.com",
    },
    "educationalCredentialAwarded": domain.stats.certification,
    "timeRequired": domain.stats.duration,
    "hasCourseInstance": {
      "@type": "CourseInstance",
      "courseMode": "Online / Live Interactive",
      "courseWorkload": domain.stats.duration,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <DomainPageClient domain={domain} />
    </>
  );
}
