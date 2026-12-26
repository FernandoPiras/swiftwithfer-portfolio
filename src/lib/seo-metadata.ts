import type { Metadata } from "next";
import { blogHub } from "@/config/blog";
import {
  CIELOSTORIE_PRIVACY_EN_PATH,
  CIELOSTORIE_PRIVACY_PATH,
  CIELOSTORIE_SUPPORT_EN_PATH,
  CIELOSTORIE_SUPPORT_PATH,
  CIELOSTORIE_TERMS_EN_PATH,
  CIELOSTORIE_TERMS_PATH,
} from "@/config/cielostorie-legal-paths";
import type { CieloStorieLegalDocKind } from "@/config/cielostorie-legal-types";
import {
  FAMILYPLUS_DELETE_DATA_EN_PATH,
  FAMILYPLUS_DELETE_DATA_PATH,
  FAMILYPLUS_PRIVACY_EN_PATH,
  FAMILYPLUS_PRIVACY_PATH,
  FAMILYPLUS_SUPPORT_EN_PATH,
  FAMILYPLUS_SUPPORT_PATH,
  FAMILYPLUS_TERMS_EN_PATH,
  FAMILYPLUS_TERMS_PATH,
} from "@/config/familyplus-legal-paths";
import { LEGAL_HUB_PATH, legalAppPath, legalDocumentPath } from "@/config/legal";
import type { LegalApp, LegalDocument } from "@/config/legal/types";
import { serviziHub } from "@/config/servizi";
import { siteConfig } from "@/config/site";
import { getSiteUrl } from "@/lib/site-url";

function buildOgImage(siteUrl: string) {
  const imagePath = siteConfig.seo.ogImage;
  const absoluteUrl = `${siteUrl}${imagePath}`;
  const alt = `${siteConfig.name} — ${siteConfig.brand} Portfolio`;

  return {
    url: imagePath,
    secureUrl: absoluteUrl,
    width: 1200,
    height: 630,
    alt,
    type: "image/png" as const,
  };
}

function buildTwitterImage(siteUrl: string) {
  const imagePath = siteConfig.seo.ogImage;
  const alt = `${siteConfig.name} — ${siteConfig.brand} Portfolio`;

  return {
    url: imagePath,
    secureUrl: `${siteUrl}${imagePath}`,
    alt,
  };
}

export function createSiteMetadata(overrides?: Metadata): Metadata {
  const siteUrl = getSiteUrl();
  const { seo, name, brand, email, locale } = siteConfig;
  const ogImage = buildOgImage(siteUrl);
  const twitterImage = buildTwitterImage(siteUrl);

  const base: Metadata = {
    metadataBase: new URL(siteUrl),
    title: {
      default: seo.title,
      template: `%s | ${name}`,
    },
    description: seo.description,
    keywords: [...seo.keywords],
    authors: [{ name, url: siteUrl }],
    creator: name,
    publisher: name,
    applicationName: brand,
    referrer: "origin-when-cross-origin",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    alternates: {
      canonical: siteUrl,
      languages: {
        "it-IT": siteUrl,
      },
    },
    openGraph: {
      type: "website",
      locale,
      url: siteUrl,
      siteName: name,
      title: seo.title,
      description: seo.description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [twitterImage],
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "48x48" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      ],
      apple: [
        { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
      ],
      other: [
        {
          rel: "icon",
          url: "/android-chrome-192x192.png",
          sizes: "192x192",
          type: "image/png",
        },
        {
          rel: "icon",
          url: "/android-chrome-512x512.png",
          sizes: "512x512",
          type: "image/png",
        },
      ],
    },
    appleWebApp: {
      capable: true,
      statusBarStyle: "default",
      title: name,
    },
    manifest: "/manifest.webmanifest",
    category: "technology",
    other: {
      "contact:email": email,
    },
  };

  return { ...base, ...overrides };
}

export function createHomeMetadata(): Metadata {
  const siteUrl = getSiteUrl();
  const { seo, name } = siteConfig;
  const title = seo.title;
  const ogImage = buildOgImage(siteUrl);
  const twitterImage = buildTwitterImage(siteUrl);

  return createSiteMetadata({
    title: { absolute: title },
    description: seo.description,
    keywords: [...seo.keywords],
    alternates: {
      canonical: siteUrl,
      languages: { "it-IT": siteUrl },
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url: siteUrl,
      siteName: name,
      title,
      description: seo.description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: seo.description,
      images: [twitterImage],
    },
  });
}

export function createCaseStudyMetadata(
  appName: string,
  description: string,
  slug: string,
  tagline?: string,
  keywords?: readonly string[],
  ogImagePath?: string,
): Metadata {
  const siteUrl = getSiteUrl();
  const { name } = siteConfig;
  const url = `${siteUrl}/apps/${slug}`;
  const title = tagline ? `${appName} — ${tagline}` : `${appName} — Case Study`;
  const ogTitle = `${title} | ${name}`;
  const imagePath = ogImagePath ?? siteConfig.seo.ogImage;
  const absoluteImage = `${siteUrl}${imagePath}`;
  const imageAlt = `${appName} — ${tagline ?? "Case Study"}`;
  const ogImage = {
    url: imagePath,
    secureUrl: absoluteImage,
    width: 1200,
    height: 630,
    alt: imageAlt,
    type: imagePath.endsWith(".jpg") || imagePath.endsWith(".jpeg")
      ? ("image/jpeg" as const)
      : ("image/png" as const),
  };
  const twitterImage = {
    url: imagePath,
    secureUrl: absoluteImage,
    alt: imageAlt,
  };

  return {
    title,
    description,
    ...(keywords?.length ? { keywords: [...keywords] } : {}),
    alternates: {
      canonical: url,
      languages: { "it-IT": url },
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "article",
      locale: siteConfig.locale,
      url,
      siteName: name,
      title: ogTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [twitterImage],
    },
  };
}

export function createServiziHubMetadata(): Metadata {
  const siteUrl = getSiteUrl();
  const { name } = siteConfig;
  const url = `${siteUrl}/servizi`;
  const title = serviziHub.metaTitle;
  const description = serviziHub.metaDescription;
  const ogTitle = `${title} | ${name}`;
  const ogImage = buildOgImage(siteUrl);
  const twitterImage = buildTwitterImage(siteUrl);

  return {
    title,
    description,
    keywords: [...serviziHub.keywords],
    alternates: {
      canonical: url,
      languages: { "it-IT": url },
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url,
      siteName: name,
      title: ogTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [twitterImage],
    },
  };
}

export function createServizioMetadata(page: {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  keywords: readonly string[];
}): Metadata {
  const siteUrl = getSiteUrl();
  const { name } = siteConfig;
  const url = `${siteUrl}/servizi/${page.slug}`;
  const title = page.metaTitle;
  const description = page.metaDescription;
  const ogTitle = `${title} | ${name}`;
  const ogImage = buildOgImage(siteUrl);
  const twitterImage = buildTwitterImage(siteUrl);

  return {
    title,
    description,
    keywords: [...page.keywords],
    alternates: {
      canonical: url,
      languages: { "it-IT": url },
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url,
      siteName: name,
      title: ogTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [twitterImage],
    },
  };
}

export function createBlogHubMetadata(): Metadata {
  const siteUrl = getSiteUrl();
  const { name } = siteConfig;
  const url = `${siteUrl}/blog`;
  const title = blogHub.metaTitle;
  const description = blogHub.metaDescription;
  const ogTitle = `${title} | ${name}`;
  const ogImage = buildOgImage(siteUrl);
  const twitterImage = buildTwitterImage(siteUrl);

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { "it-IT": url },
    },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url,
      siteName: name,
      title: ogTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [twitterImage],
    },
  };
}

function cielostorieTitleAbsolute(kind: CieloStorieLegalDocKind): string {
  switch (kind) {
    case "privacy":
      return "Privacy Policy — CieloStorie | Fernando Piras";
    case "terms":
      return "Terms of Use — CieloStorie | Fernando Piras";
    case "support":
      return "Support — CieloStorie | Fernando Piras";
    case "delete-data":
      throw new Error("CieloStorie has no delete-data legal document");
  }
}

function cielostorieLanguagePaths(kind: CieloStorieLegalDocKind): {
  italianUrl: string;
  englishUrl: string;
} {
  const siteUrl = getSiteUrl();
  switch (kind) {
    case "privacy":
      return {
        italianUrl: `${siteUrl}${CIELOSTORIE_PRIVACY_PATH}`,
        englishUrl: `${siteUrl}${CIELOSTORIE_PRIVACY_EN_PATH}`,
      };
    case "terms":
      return {
        italianUrl: `${siteUrl}${CIELOSTORIE_TERMS_PATH}`,
        englishUrl: `${siteUrl}${CIELOSTORIE_TERMS_EN_PATH}`,
      };
    case "support":
      return {
        italianUrl: `${siteUrl}${CIELOSTORIE_SUPPORT_PATH}`,
        englishUrl: `${siteUrl}${CIELOSTORIE_SUPPORT_EN_PATH}`,
      };
    case "delete-data":
      throw new Error("CieloStorie has no delete-data legal document");
  }
}

export function createCieloStorieBilingualMetadata(options: {
  kind: CieloStorieLegalDocKind;
  path: string;
  description: string;
  locale: "it_IT" | "en_US";
}): Metadata {
  const siteUrl = getSiteUrl();
  const { name } = siteConfig;
  const url = `${siteUrl}${options.path}`;
  const { italianUrl, englishUrl } = cielostorieLanguagePaths(options.kind);
  const titleAbsolute = cielostorieTitleAbsolute(options.kind);
  const ogImage = buildOgImage(siteUrl);
  const twitterImage = buildTwitterImage(siteUrl);

  return {
    title: { absolute: titleAbsolute },
    description: options.description,
    alternates: {
      canonical: url,
      languages: {
        "it-IT": italianUrl,
        en: englishUrl,
        "x-default": italianUrl,
      },
    },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: options.locale,
      url,
      siteName: name,
      title: titleAbsolute,
      description: options.description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: titleAbsolute,
      description: options.description,
      images: [twitterImage],
    },
  };
}

export function createCieloStoriePrivacyMetadata(options: {
  path: string;
  description: string;
  locale: "it_IT" | "en_US";
}): Metadata {
  return createCieloStorieBilingualMetadata({
    kind: "privacy",
    ...options,
  });
}

function familyPlusTitleAbsolute(
  kind: CieloStorieLegalDocKind,
  locale: "it_IT" | "en_US",
): string {
  const italian = locale === "it_IT";
  switch (kind) {
    case "privacy":
      return italian
        ? "Family Plus — Informativa sulla privacy | Fernando Piras"
        : "Family Plus — Privacy Policy | Fernando Piras";
    case "terms":
      return italian
        ? "Family Plus — Termini di utilizzo | Fernando Piras"
        : "Family Plus — Terms of Use | Fernando Piras";
    case "support":
      return italian
        ? "Family Plus — Supporto | Fernando Piras"
        : "Family Plus — Support | Fernando Piras";
    case "delete-data":
      return italian
        ? "Family Plus — Eliminazione dati | Fernando Piras"
        : "Family Plus — Data deletion | Fernando Piras";
  }
}

function familyPlusLanguagePaths(kind: CieloStorieLegalDocKind): {
  italianUrl: string;
  englishUrl: string;
} {
  const siteUrl = getSiteUrl();
  switch (kind) {
    case "privacy":
      return {
        italianUrl: `${siteUrl}${FAMILYPLUS_PRIVACY_PATH}`,
        englishUrl: `${siteUrl}${FAMILYPLUS_PRIVACY_EN_PATH}`,
      };
    case "terms":
      return {
        italianUrl: `${siteUrl}${FAMILYPLUS_TERMS_PATH}`,
        englishUrl: `${siteUrl}${FAMILYPLUS_TERMS_EN_PATH}`,
      };
    case "support":
      return {
        italianUrl: `${siteUrl}${FAMILYPLUS_SUPPORT_PATH}`,
        englishUrl: `${siteUrl}${FAMILYPLUS_SUPPORT_EN_PATH}`,
      };
    case "delete-data":
      return {
        italianUrl: `${siteUrl}${FAMILYPLUS_DELETE_DATA_PATH}`,
        englishUrl: `${siteUrl}${FAMILYPLUS_DELETE_DATA_EN_PATH}`,
      };
  }
}

export function createFamilyPlusBilingualMetadata(options: {
  kind: CieloStorieLegalDocKind;
  path: string;
  description: string;
  locale: "it_IT" | "en_US";
}): Metadata {
  const siteUrl = getSiteUrl();
  const { name } = siteConfig;
  const url = `${siteUrl}${options.path}`;
  const { italianUrl, englishUrl } = familyPlusLanguagePaths(options.kind);
  const titleAbsolute = familyPlusTitleAbsolute(options.kind, options.locale);
  const ogImage = buildOgImage(siteUrl);
  const twitterImage = buildTwitterImage(siteUrl);

  return {
    title: { absolute: titleAbsolute },
    description: options.description,
    alternates: {
      canonical: url,
      languages: {
        "it-IT": italianUrl,
        en: englishUrl,
        "x-default": italianUrl,
      },
    },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: options.locale,
      url,
      siteName: name,
      title: titleAbsolute,
      description: options.description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: titleAbsolute,
      description: options.description,
      images: [twitterImage],
    },
  };
}

export function createBlogArticleMetadata(article: {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  keywords: readonly string[];
  updatedAt: string;
  publishedAt: string;
}): Metadata {
  const siteUrl = getSiteUrl();
  const { name } = siteConfig;
  const url = `${siteUrl}/blog/${article.slug}`;
  const title = article.metaTitle;
  const description = article.metaDescription;
  const ogTitle = `${title} | ${name}`;
  const ogImage = buildOgImage(siteUrl);
  const twitterImage = buildTwitterImage(siteUrl);

  return {
    title,
    description,
    keywords: [...article.keywords],
    authors: [{ name, url: siteUrl }],
    alternates: {
      canonical: url,
      languages: { "it-IT": url },
    },
    robots: { index: true, follow: true },
    openGraph: {
      type: "article",
      locale: siteConfig.locale,
      url,
      siteName: name,
      title: ogTitle,
      description,
      images: [ogImage],
      publishedTime: `${article.publishedAt}T08:00:00+02:00`,
      modifiedTime: `${article.updatedAt}T08:00:00+02:00`,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [twitterImage],
    },
  };
}

export function createLegalHubMetadata(): Metadata {
  const siteUrl = getSiteUrl();
  const { name } = siteConfig;
  const url = `${siteUrl}${LEGAL_HUB_PATH}`;
  const title = "Legal";
  const description =
    "Informazioni legali, privacy e condizioni relative alle applicazioni sviluppate da Fernando Piras.";
  const ogTitle = `${title} | ${name}`;
  const ogImage = buildOgImage(siteUrl);
  const twitterImage = buildTwitterImage(siteUrl);

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { "it-IT": url },
    },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url,
      siteName: name,
      title: ogTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [twitterImage],
    },
  };
}

export function createLegalAppMetadata(app: LegalApp): Metadata {
  const siteUrl = getSiteUrl();
  const { name } = siteConfig;
  const url = `${siteUrl}${legalAppPath(app.id)}`;
  const title = `Legal — ${app.name}`;
  const description = app.blurb;
  const ogTitle = `${title} | ${name}`;
  const ogImage = buildOgImage(siteUrl);
  const twitterImage = buildTwitterImage(siteUrl);

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { "it-IT": url },
    },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: siteConfig.locale,
      url,
      siteName: name,
      title: ogTitle,
      description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [twitterImage],
    },
  };
}

export function createLegalDocumentMetadata(
  app: LegalApp,
  document: LegalDocument,
): Metadata {
  const siteUrl = getSiteUrl();
  const { name } = siteConfig;
  const url = `${siteUrl}${legalDocumentPath(app.id, document.slug)}`;
  const title = document.metaTitle;
  const description = document.metaDescription;
  const ogTitle = `${title} | ${name}`;
  const ogImage = buildOgImage(siteUrl);
  const twitterImage = buildTwitterImage(siteUrl);

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { "it-IT": url },
    },
    robots: { index: true, follow: true },
    openGraph: {
      type: "article",
      locale: siteConfig.locale,
      url,
      siteName: name,
      title: ogTitle,
      description,
      images: [ogImage],
      ...(document.updatedISO
        ? { modifiedTime: `${document.updatedISO}T08:00:00+02:00` }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [twitterImage],
    },
  };
}
