import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PreventivoGenerator } from "@/components/tools/PreventivoGenerator";
import { ServiziBreadcrumb } from "@/components/servizi/ServiziBreadcrumb";
import { ServiziFaq } from "@/components/servizi/ServiziFaq";
import {
  PREVENTIVO_GENERATOR_PATH,
  preventivoGeneratorFaq,
  preventivoGeneratorSeo,
} from "@/config/preventivo-generator";
import { siteConfig } from "@/config/site";
import { buildPreventivoGeneratorJsonLd } from "@/lib/json-ld";
import { getSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = (() => {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}${PREVENTIVO_GENERATOR_PATH}`;
  const title = preventivoGeneratorSeo.title;
  const description = preventivoGeneratorSeo.description;
  const ogTitle = `${title} | ${siteConfig.name}`;

  return {
    title: { absolute: title },
    description,
    keywords: [...preventivoGeneratorSeo.keywords],
    alternates: {
      canonical: url,
      languages: { "it-IT": url },
    },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url,
      siteName: siteConfig.name,
      title: ogTitle,
      description,
      images: [
        {
          url: siteConfig.seo.ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [siteConfig.seo.ogImage],
    },
  };
})();

export default function GeneratorePreventivoPdfPage() {
  const jsonLd = buildPreventivoGeneratorJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main id="main-content" className="pb-20 pt-28 sm:pb-28 sm:pt-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ServiziBreadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "PreventivoRapido PRO", href: "/apps/preventivorapido" },
              { label: "Generatore preventivo PDF" },
            ]}
          />
          <header className="mb-10 max-w-3xl">
            <p className="text-eyebrow text-accent">Strumento gratuito</p>
            <h1 className="text-section-title mt-3 text-foreground">
              Generatore preventivo PDF gratis
            </h1>
            <p className="text-lead mt-4">
              Compila mittente, cliente e righe, attiva Regime Forfettario o
              ritenuta d&apos;acconto e scarica il PDF dal browser. Nessun
              account, nessun backend. Per WhatsApp, firma cliente e listino
              usa PreventivoRapido PRO su iOS.
            </p>
          </header>

          <PreventivoGenerator />

          <div className="mt-16">
            <ServiziFaq
              items={preventivoGeneratorFaq}
              title="Domande su forfettario, bollo e ritenuta"
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
