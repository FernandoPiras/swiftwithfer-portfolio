export type ProjectStatus = "published" | "beta" | "in-development";

export interface SocialLink {
  name: string;
  url: string;
  icon: "instagram" | "appstore" | "email";
}

export interface AppReview {
  author: string;
  rating: number;
  title: string;
  body: string;
  date: string;
}

export interface AppStoreRating {
  average: number;
  count: number;
}

export interface AppProject {
  id: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  /** Optional official product wordmark (PNG) replacing the text title in AppCard */
  wordmark?: string;
  /** Intrinsic pixel size of the wordmark asset (for next/image) */
  wordmarkSize?: { width: number; height: number };
  /**
   * Wordmark ink: "on-light" = dark glyphs (invert in dark mode);
   * "on-dark" = light glyphs (force black in light mode).
   * Prefer `wordmarkLight` + dark `wordmark` (no CSS filters) when both exist.
   */
  wordmarkInk?: "on-light" | "on-dark";
  /** Optional light-appearance wordmark (transparent). Paired with `wordmark` for dark. */
  wordmarkLight?: string;
  screenshots: string[];
  /** Optional accessible alts aligned 1:1 with screenshots */
  screenshotAlts?: string[];
  technologies: string[];
  appStoreUrl?: string;
  githubUrl?: string;
  websiteUrl?: string;
  /** Secondary product surface URL, if any */
  businessUrl?: string;
  /** Optional free web tool linked from product cards and case studies */
  toolHref?: string;
  toolLinkLabel?: string;
  status: ProjectStatus;
  /** Overrides the default status pill (Pubblicata / TestFlight / In sviluppo). */
  statusLabel?: string;
  /** Visible label for `websiteUrl` when the default “Sito web” is too generic. */
  websiteLinkLabel?: string;
  featured?: boolean;
  outcomes?: string[];
  architecture?: string;
  appStoreRating?: AppStoreRating;
  reviews?: AppReview[];
  demoVideo?: {
    src: string;
    poster?: string;
    title: string;
  };
}

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
}

export interface Technology {
  name: string;
  slug: string;
}

export const siteConfig = {
  name: "Fernando Piras",
  brand: "SwiftWithFer",
  logo: {
    full: "/images/brand/logo.webp",
    /** Sole brand wordmark — transparent WebP (optimized for LCP) */
    wordmark: "/images/brand/wordmark.webp",
    alt: "SwiftWithFer — iOS Developer",
    wordmarkAlt: "SwiftWithFer",
  },
  role: "Sviluppatore iOS & Software",
  tagline:
    "Progetto e rilascio app, gestionali e CRM che fanno crescere il business — non prototipi da museo.",
  email: "fernando@fernandopiras.com",
  portfolioUrl: "https://fernandopiras.com",
  locale: "it_IT",
  hero: {
    headline: "Software che genera risultati, non solo codice.",
    subhead:
      "App iOS, gestionali web e CRM end-to-end — dal problema del cliente al prodotto live su App Store e in produzione.",
  },
  photo: {
    hero: "/images/profile/fernando.jpg",
    bio: "/images/profile/fernando-bio.png",
    alt: "Fernando Piras — Sviluppatore iOS e Software",
  },
  bio: {
    short:
      "Aiuto aziende e professionisti a trasformare un'esigenza operativa in un prodotto digitale affidabile, usabile e pronto per il mercato.",
    full: "Lavoro end-to-end: discovery, design, sviluppo, test e rilascio. Ogni decisione serve a ridurre rischi, accelerare il time-to-value e mantenere uno standard di qualità percepibile anche da chi non legge il codice.",
    journey:
      "Dal primo prodotto SwiftUI a piattaforme complete (app + CRM + cloud). Oggi i prodotti live coprono salute, produttività e gestione servizi.",
    philosophy:
      "Il software migliore non si spiega: si usa. Chiarezza, velocità, privacy e cura del dettaglio non sono opzioni — sono il minimo.",
    focus: [
      "Risultati di business",
      "UX chiara",
      "Affidabilità",
      "App Store",
      "CRM & web",
      "Privacy",
    ],
    highlights: [
      { label: "Prodotti", value: "4 live su App Store" },
      { label: "Qualità", value: "5.0 AndroMetrics" },
      { label: "Delivery", value: "Idea → Rilascio" },
    ],
  },
  social: [
    {
      name: "Instagram",
      url: "https://www.instagram.com/swiftwithfer",
      icon: "instagram",
    },
    {
      name: "App Store",
      url: "https://apps.apple.com/it/developer/fernando-piras/id1865514513",
      icon: "appstore",
    },
  ] satisfies SocialLink[],
  services: [
    {
      id: "product-build",
      title: "Prodotto completo",
      description:
        "Dalla discovery al rilascio: un unico partner per progettare, sviluppare e pubblicare il tuo software senza passaggi di mano.",
    },
    {
      id: "ios-development",
      title: "App iOS native",
      description:
        "App su misura per iPhone e iPad, ottimizzate per performance, usabilità e pubblicazione su App Store.",
    },
    {
      id: "crm-platforms",
      title: "CRM & gestionali",
      description:
        "Piattaforme web per operazioni quotidiane: dashboard, analytics, staff, clienti e automazioni — anche integrate con app native.",
    },
    {
      id: "consulting",
      title: "Consulenza & scaling",
      description:
        "Audit del prodotto esistente, roadmap e interventi mirati per qualità, velocità e crescita sostenibile.",
    },
  ],
  metrics: {
    publishedApps: 4,
    technologies: 11,
    appStoreDeveloperUrl:
      "https://apps.apple.com/it/developer/fernando-piras/id1865514513",
  },
  skills: [
    "Swift",
    "SwiftUI",
    "React",
    "TypeScript",
    "Firebase",
    "Firestore",
    "Cloud Functions",
    "StoreKit",
    "Vercel",
    "UI/UX",
    "App Architecture",
  ],
  technologies: [
    { name: "SwiftUI", slug: "apple" },
    { name: "Swift", slug: "swift" },
    { name: "Firebase", slug: "firebase" },
    { name: "Firestore", slug: "firebase" },
    { name: "Cloud Functions", slug: "firebase" },
    { name: "React", slug: "react" },
    { name: "TypeScript", slug: "typescript" },
    { name: "Vercel", slug: "vercel" },
    { name: "StoreKit", slug: "appstore" },
    { name: "Xcode", slug: "xcode" },
    { name: "Analytics", slug: "googleanalytics" },
  ] satisfies Technology[],
  timeline: [
    {
      year: "2024",
      title: "Fondamenta SwiftUI",
      description: "Prime app native e metodo di lavoro end-to-end.",
    },
    {
      year: "2025",
      title: "PreventivoRapido PRO",
      description: "Primo prodotto business live: preventivi professionali in pochi minuti.",
    },
    {
      year: "2026",
      title: "AndroMetrics",
      description:
        "App iOS e iPadOS per il benessere maschile informativo, live su App Store — v1.2.0.",
    },
    {
      year: "2026",
      title: "CieloStorie",
      description:
        "App iOS e iPadOS live su App Store: storie illustrate child-first, catalogo locale e privacy in famiglia.",
    },
    {
      year: "2026",
      title: "Family Plus",
      description:
        "Organizer famiglia pensato per iPhone: Casa, Tavola, Memoria e La Famiglia — local-first via iCloud.",
    },
    {
      year: "2026",
      title: "Pet Lovers Club",
      description:
        "Piattaforma nazionale Made in Italy: passaporto QR, Diario Salute/PDF, mappa aree cani, rifugi e veterinari H24, Club — gratuita, senza pubblicità, dal browser.",
    },
    {
      year: "2026",
      title: "GynoMetrics",
      description:
        "Companion medicale femminile in development: ciclo, gravidanza, postpartum, AI Coach e CoupleSpace privacy-first.",
    },
  ] satisfies TimelineEntry[],
  apps: [
    {
      id: "andrometrics",
      name: "AndroMetrics",
      tagline: "Benessere maschile, chiarezza ogni giorno",
      description:
        "App iOS e iPadOS per il benessere maschile informativo: UI a card chiare, Score Hero 0–100, ciclo 90 giorni, HealthKit, 2 messaggi AI Coach gratuiti e report PDF A4. Local-first e privacy by design — v1.2.0.",
      outcomes: [
        "Score Hero 0–100 su iPhone e iPad",
        "2 messaggi AI Coach gratis + anteprima insight",
        "Report PDF A4, Lifetime e privacy sul dispositivo",
      ],
      architecture:
        "App SwiftUI local-first (App Group + sync opzionale iCloud KVS), layout nativo iPhone e iPad, HealthKit in lettura, Vision OCR on-device, AI Coach via proxy API, WidgetKit e StoreKit 2. Firebase solo per snapshot TTC di coppia opzionali — i dati di tracking restano sul dispositivo.",
      icon: "/images/apps/andrometrics/icon.png",
      wordmark: "/images/apps/andrometrics/wordmark.png",
      wordmarkSize: { width: 1208, height: 230 },
      wordmarkInk: "on-dark",
      screenshots: [
        "/images/apps/andrometrics/screenshot-1-v120.webp",
        "/images/apps/andrometrics/screenshot-2-v120.webp",
        "/images/apps/andrometrics/screenshot-3-v120.webp",
      ],
      screenshotAlts: [
        "AndroMetrics v1.2.0 — Score Hero 0–100 su iPhone",
        "AndroMetrics v1.2.0 — Monitoraggio quotidiano su iPhone",
        "AndroMetrics v1.2.0 — AI Coach su iPhone",
      ],
      technologies: [
        "SwiftUI",
        "HealthKit",
        "StoreKit 2",
        "WidgetKit",
        "Vision",
        "iCloud",
        "Firebase",
      ],
      appStoreUrl:
        "https://apps.apple.com/it/app/andrometrics-fertility/id6758244167",
      websiteUrl: "/legal/andrometrics",
      toolHref: "/strumenti/calcolatore-ciclo-90-giorni",
      toolLinkLabel: "Calcolatore Ciclo 90 Giorni",
      status: "published",
      statusLabel: "Pubblicata · v1.2.0",
      featured: true,
      demoVideo: {
        src: "/videos/andrometrics-demo.mp4",
        poster: "/images/apps/andrometrics/screenshot-1-v120.webp",
        title: "AndroMetrics in uso reale su iPhone",
      },
      appStoreRating: { average: 5, count: 4 },
      reviews: [
        {
          author: "Shehan2002",
          rating: 5,
          title: "Monitoraggio fertilità",
          body: "Ottima app, semplice e funzionale per tenere sotto controllo i dati.",
          date: "2026-04-15",
        },
        {
          author: "Torrmax",
          rating: 5,
          title: "App molto utile",
          body: "Funziona bene semplice e intuitiva utile da tenere sotto controllo gli andamenti",
          date: "2026-03-27",
        },
        {
          author: "Antonio Vacondio",
          rating: 5,
          title: "Molto chiara",
          body: "App intuitiva e ben progettata. I dati sono facili da capire e i grafici aiutano a vedere i progressi nel tempo.",
          date: "2026-03-08",
        },
      ],
    },
    {
      id: "preventivorapido",
      name: "PreventivoRapido PRO",
      tagline: "Preventivi PDF, WhatsApp e firma cliente in pochi minuti",
      description:
        "App iOS per artigiani e freelance: preventivi PDF, invio rapido su WhatsApp, Regime Forfettario e ritenuta d'acconto, listino voci e firma cliente. 2 preventivi completi gratuiti, poi Pro.",
      outcomes: [
        "Invio rapido su WhatsApp",
        "Regime Forfettario e ritenuta d'acconto",
        "Listino voci salvato",
        "2 preventivi completi gratuiti",
      ],
      architecture:
        "App SwiftUI local-first: PDF, WhatsApp, listino, calcoli forfettario/ritenuta/bollo, firma cliente, Sign in with Apple e sync cloud opzionale. 2 preventivi completi gratis; Pro via StoreKit 2.",
      icon: "/images/apps/preventivorapido/icon.png",
      screenshots: [
        "/images/apps/preventivorapido/screenshot-1.webp",
        "/images/apps/preventivorapido/screenshot-2.webp",
        "/images/apps/preventivorapido/screenshot-3.webp",
      ],
      technologies: [
        "SwiftUI",
        "StoreKit 2",
        "PDF",
        "Sign in with Apple",
        "Cloud Sync",
      ],
      appStoreUrl:
        "https://apps.apple.com/it/app/preventivorapido-pro/id6768065146",
      websiteUrl: "/legal/preventivo-rapido",
      toolHref: "/strumenti/generatore-preventivo-pdf",
      toolLinkLabel: "Generatore PDF gratis",
      status: "published",
      featured: true,
      demoVideo: {
        src: "/videos/preventivorapido-demo.mp4",
        poster: "/images/apps/preventivorapido/screenshot-1.webp",
        title: "PreventivoRapido PRO in uso reale su iPhone",
      },
    },
    {
      id: "cielostorie",
      name: "CieloStorie",
      tagline:
        "Storie illustrate per bambini in un mondo magico da esplorare, leggere e vivere insieme.",
      description:
        "App iOS e iPadOS dedicata alla lettura di storie per bambini, progettata per offrire un'esperienza magica, semplice e sicura per tutta la famiglia. Catalogo illustrato offline, profili bambino locali, progresso di lettura, Il Mio Cielo e suoni contestuali — privacy-oriented e local-first.",
      outcomes: [
        "Esperienza child-first su iPhone e iPad",
        "Catalogo illustrato offline e profili locali",
        "100% gratuita, senza pubblicità né acquisti in-app",
      ],
      architecture:
        "App SwiftUI local-first: catalogo e progresso sul dispositivo, profili bambino locali, parental gate aritmetico, suoni contestuali in lettura, IT/EN — senza account, senza sync cloud e senza monetizzazione.",
      icon: "/images/apps/cielostorie/icon.png",
      screenshots: [
        "/images/apps/cielostorie/screenshot-1.webp",
        "/images/apps/cielostorie/screenshot-2.webp",
        "/images/apps/cielostorie/screenshot-3.webp",
      ],
      screenshotAlts: [
        "CieloStorie — Home su iPhone con storie illustrate",
        "CieloStorie — Esplora il catalogo su iPhone",
        "CieloStorie — Reader di una storia su iPhone",
      ],
      technologies: ["SwiftUI", "SwiftData", "AVFoundation"],
      appStoreUrl:
        "https://apps.apple.com/it/app/cielostorie/id6802746906",
      websiteUrl: "/legal/cielostorie",
      status: "published",
      featured: true,
    },
    {
      id: "familyplus",
      name: "Family Plus",
      tagline: "Tutta la famiglia. Tutto in un posto.",
      description:
        "La vita di famiglia, raccolta con calma. Casa, Tavola, Memoria, Bilancio, La Famiglia, Io e Centro di controllo — pensata per iPhone, local-first, condivisa via iCloud. Gratuita. Senza account custom.",
      outcomes: [
        "Live su App Store — v1.1.3",
        "Pensata per iPhone, esperienza portrait",
        "Local-first · CloudKit · gratis",
      ],
      architecture:
        "SwiftUI + SwiftData local-first; CloudKit CKShare per La Famiglia; Bilancio local-first con sync CloudKit quando serve; Notification Schedule locale sul dispositivo; AdMob + UMP — senza ATT, senza abbonamenti, senza backend custom.",
      icon: "/images/apps/familyplus/icon-v113.png",
      wordmark: "/images/apps/familyplus/wordmark-dark.png",
      wordmarkLight: "/images/apps/familyplus/wordmark-light.png",
      wordmarkSize: { width: 1643, height: 288 },
      screenshots: [
        "/images/apps/familyplus/appstore/01-casa.jpg",
        "/images/apps/familyplus/appstore/02-tavola.jpg",
        "/images/apps/familyplus/appstore/03-memoria.jpg",
        "/images/apps/familyplus/appstore/04-me.jpg",
        "/images/apps/familyplus/appstore/05-control-center.jpg",
        "/images/apps/familyplus/appstore/06-notifiche.jpg",
        "/images/apps/familyplus/appstore/07-story.jpg",
      ],
      screenshotAlts: [
        "Family Plus — Casa (Family Home) su iPhone",
        "Family Plus — Tavola (Family Table) su iPhone",
        "Family Plus — Memoria (Family Memory) su iPhone",
        "Family Plus — Io (Me) su iPhone",
        "Family Plus — Centro di controllo (Control Center) su iPhone",
        "Family Plus — Notifiche su iPhone",
        "Family Plus — La Storia (Story) su iPhone",
      ],
      technologies: ["SwiftUI", "SwiftData", "CloudKit", "CKShare"],
      appStoreUrl: "https://apps.apple.com/it/app/family-plus/id6806600854",
      websiteUrl: "/legal/familyplus",
      status: "published",
      featured: true,
    },
    {
      id: "petloversclub",
      name: "Pet Lovers Club",
      tagline: "Web App · PWA · Community & Sicurezza Pet",
      description:
        "Piattaforma nazionale Made in Italy, gratuita e senza pubblicità: passaporto sanitario digitale multi-specie con targhetta QR salvavita da collare (2,8 cm), Diario Salute & Peso con esportazione Scheda PDF Veterinario, mappa con oltre 2.500 aree cani, più di 700 canili/gattili/rifugi e oltre 2.200 ambulatori veterinari e cliniche Pronto Soccorso H24 italiani a 0 ms, pericoli e SOS entro 5 km, e Club con filtro città — dal browser, anche come PWA.",
      outcomes: [
        "Live · Made in Italy · 100% gratuita · Zero pubblicità",
        "Aree cani, rifugi e oltre 2.200 veterinari H24 a 0 ms",
        "Diario Salute & Peso · Scheda PDF Veterinario · GDPR",
      ],
      architecture:
        "PWA Next.js + TypeScript + Tailwind. Supabase (Auth, Postgres, RLS, Realtime) con cache locale della mappa nazionale (aree cani + canili/rifugi + ambulatori veterinari/PS H24). Leaflet / OpenStreetMap. Web Push per SOS entro 5 km. Accesso Apple, Google ed Email. Multilingua IT/EN/ES/FR/DE.",
      icon: "/images/apps/petloversclub/icon.png",
      screenshots: [
        "/images/apps/petloversclub/screenshot-1.png",
        "/images/apps/petloversclub/screenshot-2.png",
        "/images/apps/petloversclub/screenshot-3.png",
      ],
      screenshotAlts: [
        "Pet Lovers Club — Welcome su iPhone: QR gratis e PWA",
        "Pet Lovers Club — Mappa nazionale aree cani, rifugi, veterinari H24 e SOS",
        "Pet Lovers Club — Passaporto digitale con Diario Salute e PDF Veterinario",
      ],
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
        "Leaflet",
        "Web Push API",
        "PWA",
      ],
      websiteUrl: "https://petloversclub.it",
      websiteLinkLabel: "Visita Pet Lovers Club →",
      status: "published",
      statusLabel: "Live · 100% Gratuita · Zero Pubblicità",
      featured: true,
    },
    {
      id: "gynometrics",
      name: "GynoMetrics",
      tagline: "Fertilità femminile, chiarezza ogni giorno",
      description:
        "Companion medicale per benessere e fertilità femminile: ciclo, log, score, AI Coach, OCR e report PDF, gravidanza, postpartum e spazio partner. Local-first, Privacy first, ecosystem medicale coerente con AndroMetrics — in development.",
      outcomes: [
        "Ciclo, gravidanza e postpartum in un’unica esperienza",
        "AI Coach, OCR, PDF e report privacy-first",
        "CoupleSpace partner via CloudKit, senza tracking pubblicitario",
      ],
      architecture:
        "App SwiftUI local-first (MedicalUI light), HealthKit in lettura, Vision OCR on-device, AI Coach via proxy con consenso, report PDF, CoupleSpace CloudKit per Partner Snapshot — nessun Firebase di tracking quotidiano.",
      icon: "/images/apps/gynometrics/app-icon.png",
      screenshots: [],
      technologies: [
        "SwiftUI",
        "HealthKit",
        "CloudKit",
        "Vision",
        "StoreKit 2",
        "WidgetKit",
      ],
      websiteUrl: "/legal/gynometrics",
      status: "in-development",
      featured: true,
    },
  ] satisfies AppProject[],
  seo: {
    title: "Fernando Piras — Sviluppatore iOS & Software | SwiftWithFer",
    description:
      "Portfolio di Fernando Piras (SwiftWithFer). App iOS, gestionali web e CRM in Italia — prodotti reali su App Store con risultati misurabili.",
    keywords: [
      "Fernando Piras",
      "SwiftWithFer",
      "Sviluppatore iOS",
      "Sviluppatore App iOS",
      "SwiftUI",
      "Gestionali Aziendali",
      "CRM",
      "AndroMetrics",
      "GynoMetrics",
      "PreventivoRapido",
      "CieloStorie",
      "Family Plus",
      "Pet Lovers Club",
      "App Store",
      "Software Developer Italia",
    ],
    ogImage: "/og-image.png",
  },
} as const;

export type SiteConfig = typeof siteConfig;
