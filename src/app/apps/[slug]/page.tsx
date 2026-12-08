import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  getAllCaseStudySlugs,
  getCaseStudyBySlug,
} from "@/config/case-studies";
import { siteConfig } from "@/config/site";
import { buildCaseStudyJsonLd } from "@/lib/json-ld";
import { getPetLoversClubSocialProofLabel } from "@/lib/petloversclub-stats";
import { createCaseStudyMetadata } from "@/lib/seo-metadata";

const CaseStudyView = dynamic(() =>
  import("@/components/case-study/CaseStudyView").then((m) => m.CaseStudyView),
);

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return {};

  const app = siteConfig.apps.find((item) => item.id === study.appId);
  if (!app) return {};

  return createCaseStudyMetadata(
    app.name,
    study.seoDescription,
    slug,
    app.tagline,
    undefined,
    study.ogImage,
  );
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const app = siteConfig.apps.find((item) => item.id === study.appId);
  if (!app) notFound();

  const jsonLd = buildCaseStudyJsonLd(app, slug, study.seoDescription);
  const socialProofLabel =
    app.id === "petloversclub"
      ? await getPetLoversClubSocialProofLabel()
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main id="main-content">
        <CaseStudyView
          study={study}
          app={app}
          socialProofLabel={socialProofLabel}
        />
      </main>
      <Footer />
    </>
  );
}
