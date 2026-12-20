import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Ciclo90Calculator } from "@/components/tools/Ciclo90Calculator";
import { ServiziBreadcrumb } from "@/components/servizi/ServiziBreadcrumb";
import { ServiziFaq } from "@/components/servizi/ServiziFaq";
import {
  CICLO_90_PATH,
  ciclo90Faq,
  ciclo90Seo,
} from "@/config/ciclo-90-giorni";
import { siteConfig } from "@/config/site";
import { buildCiclo90JsonLd } from "@/lib/json-ld";
import { getSiteUrl } from "@/lib/site-url";

export const metadata: Metadata = (() => {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}${CICLO_90_PATH}`;
  const title = ciclo90Seo.title;
  const description = ciclo90Seo.description;
  const ogTitle = title;

  return {
    title: { absolute: title },
    description,
    keywords: [...ciclo90Seo.keywords],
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

export default function CalcolatoreCiclo90GiorniPage() {
  const jsonLd = buildCiclo90JsonLd();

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
              { label: "AndroMetrics", href: "/apps/andrometrics" },
              { label: "Calcolatore Ciclo 90 Giorni" },
            ]}
          />
          <header className="mb-10 max-w-3xl">
            <p className="text-eyebrow text-accent">Strumento gratuito</p>
            <h1 className="text-section-title mt-3 text-foreground">
              Calcolatore Ciclo 90 Giorni
            </h1>
            <p className="text-lead mt-4">
              Scegli la data di inizio e vedi le 3 fasi del ciclo fisiologico:
              Giorni 1–30, 31–60 e 61–90. Nessun account, nessun backend.
              Strumento informativo di benessere maschile, non diagnostico.
              Per Score 0–100 e tracking quotidiano usa AndroMetrics su App
              Store.
            </p>
          </header>

          <Ciclo90Calculator />

          <div className="mt-16">
            <ServiziFaq
              items={ciclo90Faq}
              title="Domande sul ciclo di 90 giorni"
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
