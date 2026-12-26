export interface CaseStudyFeatureGroup {
  title: string;
  description?: string;
  items: string[];
}

export interface CaseStudyEcosystemLayer {
  title: string;
  summary: string;
}

export interface TechnicalDecision {
  title: string;
  reason: string;
}

export interface CaseStudyVisualImage {
  src: string;
  alt: string;
  caption?: string;
  /** iphone/ipad → device frame; canvas → full marketing/story slide (no double frame) */
  device?: "iphone" | "ipad" | "canvas";
}

/** Narrative product visuals placed near the matching case-study story. */
export interface CaseStudyVisualSection {
  title: string;
  description?: string;
  layout?: "hero" | "pair" | "row";
  images: CaseStudyVisualImage[];
}

export interface CaseStudyContent {
  slug: string;
  appId:
    | "andrometrics"
    | "gynometrics"
    | "preventivorapido"
    | "cielostorie"
    | "familyplus"
    | "petloversclub";
  /** One-line positioning for the case study hero */
  positioning: string;
  problem: string;
  solution: string;
  /** Short caption under the architecture flow */
  architecture: string;
  /** Visual system architecture (top → bottom / left → right) */
  architectureFlow: string[];
  /** Optional user/business journey flow */
  journeyFlow?: string[];
  features: string[];
  featureGroups?: CaseStudyFeatureGroup[];
  /** High-level product map */
  ecosystem?: CaseStudyEcosystemLayer[];
  /**
   * Optional curated product screenshots told as a visual story.
   * When present, these replace the flat end-of-page gallery dump.
   */
  productVisuals?: CaseStudyVisualSection[];
  /**
   * product → App Store–style product page (visuals first, editorial voice).
   * Default / omitted → engineering case-study narrative.
   */
  presentation?: "product" | "case-study";
  /** Optional Open Graph / Twitter image path (site-relative). */
  ogImage?: string;
  /** 3–6 key technical / product decisions */
  decisions: TechnicalDecision[];
  /** Product lifecycle timeline */
  productTimeline: string[];
  /** Production-quality signals */
  qualitySignals: string[];
  /** Where apt: realtime, cloud, security, etc. */
  capabilities: string[];
  challenges: string[];
  results: string[];
  trustSignals: string[];
  seoDescription: string;
}

const PRODUCT_TIMELINE = [
  "Idea",
  "Progettazione",
  "Sviluppo",
  "Testing",
  "Produzione",
  "Aggiornamenti",
] as const;

export const caseStudies: CaseStudyContent[] = [
  {
    slug: "andrometrics",
    appId: "andrometrics",
    positioning:
      "Un'app iOS e iPadOS per il benessere maschile informativo: traduce tracking, abitudini e ciclo 90 giorni in uno Score Hero 0–100 chiaro, protetto e usabile ogni giorno.",
    problem:
      "Seguire fertilità e benessere maschile richiede continuità. Fogli, app generiche e referti sparsi non costruiscono un quadro nel tempo: i dati restano frammentati, difficili da leggere e poco utili per abitudini consapevoli.",
    solution:
      "AndroMetrics v1.2.0 centralizza tracking, abitudini, farmaci e referti in un'esperienza nativa su iPhone e iPad. La nuova UI a card chiare mette lo Score Hero 0–100 in primo piano. Il piano base include 2 messaggi AI Coach e l'anteprima dell'insight giornaliero. Report PDF A4 ridisegnato, piani mensile e annuale e Accesso a Vita. Local-first, HealthKit in lettura e privacy by design — strumento informativo, non diagnostico.",
    architecture:
      "Local-first su App Group, layout nativo iPhone e iPad, sync opzionale via iCloud KVS; Firebase solo per snapshot TTC di coppia. OCR on-device, AI Coach via proxy.",
    architectureFlow: [
      "Utente",
      "App iOS / iPadOS",
      "Tracking locale",
      "iCloud KVS",
      "Score Hero & Grafici",
      "Report PDF A4",
    ],
    features: [
      "UI clinica a card chiare con Score Hero 0–100 in primo piano",
      "Esperienza nativa su iPhone e iPad",
      "Tracking quotidiano di parametri e abitudini",
      "Ciclo fisiologico di 90 giorni in 3 fasi leggibili",
      "Grafici, trend e statistiche nel tempo",
      "Import HealthKit (passi, sonno e metriche correlate)",
      "2 messaggi AI Coach gratuiti nel piano base",
      "Anteprima gratuita dell'insight giornaliero",
      "Report PDF A4 ridisegnato ed esportabile",
      "OCR Vision per digitalizzare i referti",
      "Registro farmaci e aderenza",
      "Modalità TTC di coppia (share locale + snapshot cloud opzionale)",
      "Widget iOS con score a portata",
      "Privacy by design: dati di tracking sul dispositivo",
      "Premium mensile, annuale o Accesso a Vita con StoreKit 2",
    ],
    productVisuals: [
      {
        title: "Score Hero",
        description:
          "Punteggio benessere 0–100 in cima alla home: il numero, lo stato e il giorno del ciclo 90.",
        layout: "hero",
        images: [
          {
            src: "/images/apps/andrometrics/screenshot-1-v120.webp",
            alt: "AndroMetrics v1.2.0 — Score Hero 0–100 su iPhone",
            caption: "Score Hero 0–100",
            device: "iphone",
          },
        ],
      },
      {
        title: "Monitoraggio e Coach",
        description:
          "Tracking quotidiano a card chiare e AI Coach: 2 messaggi gratuiti nel piano base, poi Premium.",
        layout: "pair",
        images: [
          {
            src: "/images/apps/andrometrics/screenshot-2-v120.webp",
            alt: "AndroMetrics v1.2.0 — Monitoraggio quotidiano su iPhone",
            caption: "Monitoraggio",
            device: "iphone",
          },
          {
            src: "/images/apps/andrometrics/screenshot-3-v120.webp",
            alt: "AndroMetrics v1.2.0 — AI Coach su iPhone",
            caption: "AI Coach",
            device: "iphone",
          },
        ],
      },
      {
        title: "Andamento dello score",
        description:
          "Dettaglio 0–100 nel tempo, allineato al trend del ciclo e ai valori del giorno.",
        layout: "hero",
        images: [
          {
            src: "/images/apps/andrometrics/screenshot-score-v120.webp",
            alt: "AndroMetrics v1.2.0 — Dettaglio score su iPhone",
            caption: "Dettaglio score",
            device: "iphone",
          },
        ],
      },
      {
        title: "iPad nativo",
        description:
          "La stessa Score Hero e le card principali, con layout pensato per iPad.",
        layout: "hero",
        images: [
          {
            src: "/images/apps/andrometrics/screenshot-ipad-v120.webp",
            alt: "AndroMetrics v1.2.0 — Score Hero 0–100 su iPad",
            caption: "Pannello su iPad",
            device: "ipad",
          },
        ],
      },
    ],
    decisions: [
      {
        title: "SwiftUI per UI a card chiare",
        reason: "Chiarezza e fiducia in un contesto di benessere personale, su iPhone e iPad.",
      },
      {
        title: "Score Hero 0–100 in primo piano",
        reason: "Il numero del giorno deve essere il primo segnale, non un dettaglio in fondo alla home.",
      },
      {
        title: "Local-first + iCloud KVS",
        reason: "Continuità tra dispositivi Apple senza caricare il tracking su un backend generico.",
      },
      {
        title: "AI Coach con 2 messaggi gratuiti",
        reason: "Far provare il Coach e l'anteprima insight senza forzare subito il Premium.",
      },
      {
        title: "StoreKit 2: mensile, annuale, Lifetime",
        reason: "Monetizzazione nativa, con Accesso a Vita oltre agli abbonamenti.",
      },
      {
        title: "Privacy by design",
        reason: "Sicurezza e discrezione come requisito di prodotto, non add-on. Linguaggio informativo, non diagnostico.",
      },
    ],
    productTimeline: [...PRODUCT_TIMELINE],
    qualitySignals: [
      "Live su App Store",
      "v1.2.0",
      "iPhone e iPad",
      "Privacy first",
      "Local-first",
      "Prodotto in produzione",
    ],
    capabilities: ["Sicurezza", "Performance", "Accessibilità", "HealthKit", "iPadOS"],
    challenges: [
      "Comunicare dati sensibili con linguaggio chiaro, informativo e non diagnostico",
      "Portare Score Hero e card su iPhone e iPad senza perdere gerarchia",
      "Restare local-first senza sacrificare continuità multi-dispositivo",
      "Bilanciare 2 messaggi AI Coach gratuiti, anteprima insight e piano Premium",
    ],
    results: [
      "Valutazione 5.0 su App Store",
      "v1.2.0 con UI a card, Score Hero 0–100 e supporto iPhone e iPad",
      "Piano base con 2 messaggi AI Coach e anteprima dell'insight giornaliero",
      "Report PDF A4, Lifetime e privacy sul dispositivo",
    ],
    trustSignals: [
      "App Store 5.0",
      "v1.2.0",
      "iPhone + iPad",
      "Privacy first",
      "Local-first",
      "Informativo, non diagnostico",
    ],
    seoDescription:
      "Case study AndroMetrics v1.2.0: app iOS e iPadOS per benessere maschile informativo, Score Hero 0–100, ciclo 90 giorni, AI Coach, report PDF A4 e privacy local-first.",
  },
  {
    slug: "preventivorapido",
    appId: "preventivorapido",
    positioning:
      "Uno strumento professionale che riduce il tempo tra richiesta del cliente e preventivo firmato — con WhatsApp, calcoli fiscali e listino, senza sacrificare la qualità del documento.",
    problem:
      "Artigiani e professionisti perdono ore in preventivi manuali: layout non uniformi, firme mancanti, rubriche disordinate, calcoli di forfettario e ritenuta rifatti a mano e nessun backup affidabile. Ogni ritardo è un lavoro che rischia di sfumare.",
    solution:
      "PreventivoRapido PRO digitalizza il flusso commerciale: preventivi PDF curati in pochi minuti, invio rapido su WhatsApp, Regime Forfettario e ritenuta d'acconto, listino voci, firma cliente e 2 preventivi completi gratuiti. Rapidità sul campo; affidabilità da studio.",
    architecture:
      "Dal cantiere al documento firmato — un flusso corto, affidabile e sincronizzato sul cloud.",
    architectureFlow: [
      "Cliente",
      "App iOS",
      "Preventivo PDF",
      "Firma",
      "Sync Cloud",
      "Archivio",
    ],
    features: [
      "Preventivi PDF professionali in pochi minuti",
      "Invio rapido su WhatsApp",
      "Regime Forfettario, marca da bollo e ritenuta d'acconto",
      "Listino voci salvato sul dispositivo",
      "Firma cliente integrata nel documento",
      "2 preventivi completi gratuiti",
      "Rubrica clienti con storico",
      "Gestione fatture e collegamento e-fattura",
      "Backup e sync cloud opzionale",
      "Piano Pro o Accesso a Vita per chi lavora ogni giorno",
    ],
    decisions: [
      {
        title: "SwiftUI per velocità sul campo",
        reason: "Interfaccia nativa, leggera e usabile tra un lavoro e l'altro.",
      },
      {
        title: "PDF come deliverable",
        reason: "Documento professionale che il cliente riconosce e conserva.",
      },
      {
        title: "Firma nel documento",
        reason: "Chiude il ciclo commerciale senza tool esterni.",
      },
      {
        title: "Sync cloud",
        reason: "Backup e continuità tra dispositivi per dati business critici.",
      },
      {
        title: "Sign in with Apple",
        reason: "Accesso sicuro e senza friction per professionisti.",
      },
    ],
    productTimeline: [...PRODUCT_TIMELINE],
    qualitySignals: [
      "Live su App Store",
      "Mantenuto",
      "Sync cloud",
      "Pronto per produzione",
    ],
    capabilities: ["Cloud", "Sicurezza", "Performance", "Responsive"],
    challenges: [
      "PDF con layout professionale e consistente su ogni dispositivo",
      "Firma cliente affidabile e leggibile nel documento finale",
      "Sync cloud robusta per dati business critici",
      "Equilibrio chiaro tra funzioni base e piano Pro",
    ],
    results: [
      "App live su App Store",
      "Tempo di preventivazione drasticamente ridotto",
      "Invio WhatsApp e documenti firmati dal cliente",
      "2 preventivi completi gratuiti per iniziare",
    ],
    trustSignals: [
      "App Store",
      "WhatsApp",
      "Forfettario",
      "Listino voci",
      "Firma cliente",
    ],
    seoDescription:
      "Case study PreventivoRapido PRO v1.2: app iOS per preventivi PDF, invio WhatsApp, Regime Forfettario, ritenuta d'acconto, listino voci e 2 preventivi completi gratuiti.",
  },
  {
    slug: "cielostorie",
    appId: "cielostorie",
    positioning:
      "Un'app iOS e iPadOS che rende la lettura illustrata per bambini semplice, magica e sicura — pensata per tutta la famiglia.",
    problem:
      "Trovare un'esperienza di lettura per bambini che sia davvero child-first è difficile: troppe app sono rumorose, account-centric o poco adatte a un uso sereno in famiglia, con privacy fragile e senza una chiara Area Genitori protetta.",
    solution:
      "CieloStorie offre storie illustrate in un mondo da esplorare insieme: catalogo offline, profili bambino locali, preferiti, progresso di lettura, Il Mio Cielo e suoni contestuali durante la lettura. Interfaccia child-first, IT/EN, parental gate — local-first e privacy-oriented, gratuita al 100% e senza pubblicità, senza account.",
    architecture:
      "SwiftUI local-first: catalogo e progresso sul dispositivo, profili locali, parental gate.",
    architectureFlow: [
      "Famiglia",
      "App iOS / iPadOS",
      "Catalogo locale",
      "Profili bambino",
      "Reader + suoni",
      "Il Mio Cielo",
    ],
    features: [
      "Esperienza child-first su iPhone e iPad",
      "Storie illustrate da esplorare e leggere",
      "Catalogo offline sul dispositivo",
      "Profili bambino locali",
      "Preferiti e progresso di lettura",
      "Il Mio Cielo",
      "Suoni contestuali durante la lettura",
      "Interfaccia in italiano e inglese",
      "Parental gate per l'Area Genitori",
      "100% gratuita, senza pubblicità",
      "Approccio privacy-oriented e local-first",
    ],
    decisions: [
      {
        title: "Child-first su iPhone e iPad",
        reason: "Un'interfaccia pensata per i bambini, con layout e gerarchia chiari su ogni dispositivo.",
      },
      {
        title: "Catalogo e dati locali",
        reason: "Lettura e progresso restano sul dispositivo, senza account o sync cloud.",
      },
      {
        title: "Profili bambino locali",
        reason: "Ogni bambino ha il proprio spazio in famiglia, senza login.",
      },
      {
        title: "Suoni contestuali in lettura",
        reason: "Atmosfera immersiva legata alla storia, senza TTS o narratore vocale.",
      },
      {
        title: "Parental gate per l'Area Genitori",
        reason: "Verifica aritmetica per l'accesso all'Area Genitori, distinta dai Parental Controls e dall'Age Assurance del questionario Age Rating di Apple.",
      },
      {
        title: "Privacy by design",
        reason: "Local-first come requisito di prodotto per un'app usata dai bambini.",
      },
    ],
    productTimeline: [...PRODUCT_TIMELINE],
    qualitySignals: [
      "iPhone e iPad",
      "Child-first",
      "Local-first",
      "Privacy oriented",
      "IT / EN",
    ],
    capabilities: ["Accessibilità", "Performance", "Privacy", "iPadOS"],
    challenges: [
      "Un'esperienza child-first chiara con Area Genitori protetta da parental gate",
      "Catalogo illustrato e Reader fluidi offline sul dispositivo",
      "Profili e progresso locali coerenti in famiglia",
      "Esperienza child-first serena senza pubblicità in un prodotto per bambini",
    ],
    results: [
      "App live su App Store (iOS e iPadOS)",
      "Flussi famiglia: profili locali, preferiti, progresso e Il Mio Cielo",
      "Documentazione legale pubblica su Privacy, Termini e Supporto",
      "Esperienza di lettura illustrata end-to-end, gratuita e senza pubblicità",
    ],
    trustSignals: [
      "App Store",
      "Local-first",
      "Privacy oriented",
      "Parental gate",
      "iPhone + iPad",
      "IT / EN",
    ],
    seoDescription:
      "Case study CieloStorie: app iOS e iPadOS gratuita su App Store per storie illustrate per bambini, catalogo offline, profili locali, Il Mio Cielo e privacy local-first.",
  },
  {
    slug: "familyplus",
    appId: "familyplus",
    presentation: "product",
    ogImage: "/images/apps/familyplus/brand-poster.jpg",
    positioning:
      "La vita di famiglia merita un posto solo. Non un’altra app di produttività — uno spazio caldo dove Casa, Tavola, Memoria, Bilancio e La Famiglia vivono insieme.",
    problem:
      "Chat, note e liste sparse. L’impegno di oggi, la Spesa, la Tavola, un documento, le spese di casa — tutto importante, niente di quieto. La famiglia finisce dispersa in troppi posti.",
    solution:
      "Family Plus è local-first e pronta per la sync cross-platform su iOS e Android, anche su iPad. Scrivi subito. Invita La Famiglia con un codice. Organizza anche Bilancio. Account opzionale. Niente abbonamenti. Solo la casa digitale della famiglia.",
    architecture:
      "SwiftData local-first · Supabase per La Famiglia e Bilancio condiviso · codice invito a 6 caratteri · Notification Schedule sul dispositivo · AdMob + UMP con ATT · iPhone e iPad.",
    architectureFlow: [
      "Casa",
      "SwiftData locale",
      "La Famiglia",
      "Supabase sync",
      "Bilancio",
      "Centro di controllo",
      "Notification Schedule",
    ],
    ecosystem: [
      {
        title: "Il ritmo",
        summary:
          "Casa apre la giornata. Tavola, Calendario, Spesa e Attività la accompagnano — senza ricostruire tutto ogni volta.",
      },
      {
        title: "Bilancio",
        summary:
          "Entrate, spese e obiettivi in un unico posto — semplice, in famiglia, senza sembrare una banca.",
      },
      {
        title: "Ciò che resta",
        summary:
          "Memoria e La Famiglia: documenti e persone nello stesso spazio, con la calma di casa.",
      },
      {
        title: "Il controllo quieto",
        summary:
          "Io, Centro di controllo e La Storia. Preferenze sul dispositivo, Notification Schedule locale, privacy come prodotto.",
      },
    ],
    features: [
      "Casa — la giornata, a colpo d’occhio",
      "Tavola — la settimana a tavola",
      "Memoria — documenti di famiglia",
      "Bilancio — entrate, spese e obiettivi in un unico posto",
      "La Famiglia — persone e condivisione iCloud",
      "Spesa, Calendario, Attività — il ritmo quotidiano",
      "Io e Centro di controllo — preferenze e Notification Schedule",
      "La Storia — perché esiste Family Plus",
    ],
    featureGroups: [
      {
        title: "Un posto solo",
        description:
          "Non una checklist infinita. Un tono di casa: sapere cosa conta, senza rumore. Spesa, impegni, Tavola e Bilancio nello stesso respiro — meno app aperte, più tempo insieme.",
        items: [],
      },
      {
        title: "Persone prima degli strumenti",
        description:
          "La Famiglia e Io tengono le persone al centro. Centro di controllo resta discreto: lingua, privacy e Notification Schedule sul dispositivo — non un altro servizio da gestire.",
        items: [],
      },
      {
        title: "Privacy come prodotto",
        description:
          "I contenuti di famiglia restano tuoi. Local-first su SwiftData. Supabase per la sync cross-platform opzionale di La Famiglia e del Bilancio condiviso. Pubblicità separata, con richiesta ATT. Legal aggiornato: Privacy, Termini, Supporto, Eliminazione dati.",
        items: [],
      },
    ],
    productVisuals: [
      {
        title: "Casa",
        description:
          "Family Home: la giornata della famiglia, a colpo d’occhio.",
        layout: "hero",
        images: [
          {
            src: "/images/apps/familyplus/appstore/01-casa.jpg",
            alt: "Family Plus — Casa (Family Home) su iPhone",
            caption: "Casa",
            device: "canvas",
          },
        ],
      },
      {
        title: "Tavola",
        description:
          "Family Table: cosa mangiamo questa settimana — pianificato in pochi secondi, condiviso con chi serve.",
        layout: "hero",
        images: [
          {
            src: "/images/apps/familyplus/appstore/02-tavola.jpg",
            alt: "Family Plus — Tavola (Family Table) su iPhone",
            caption: "Tavola",
            device: "canvas",
          },
        ],
      },
      {
        title: "Memoria",
        description:
          "Family Memory: i documenti e le carte che contano — sempre con voi, nello stesso posto.",
        layout: "hero",
        images: [
          {
            src: "/images/apps/familyplus/appstore/03-memoria.jpg",
            alt: "Family Plus — Memoria (Family Memory) su iPhone",
            caption: "Memoria",
            device: "canvas",
          },
        ],
      },
      {
        title: "Io",
        description:
          "Me: il tuo posto in famiglia — nome, ritratto, la tua presenza nella casa digitale.",
        layout: "hero",
        images: [
          {
            src: "/images/apps/familyplus/appstore/04-me.jpg",
            alt: "Family Plus — Io (Me) su iPhone",
            caption: "Io",
            device: "canvas",
          },
        ],
      },
      {
        title: "Centro di controllo",
        description:
          "Control Center: preferenze quiete sul dispositivo — privacy, lingua, promemoria.",
        layout: "hero",
        images: [
          {
            src: "/images/apps/familyplus/appstore/05-control-center.jpg",
            alt: "Family Plus — Centro di controllo (Control Center) su iPhone",
            caption: "Centro di controllo",
            device: "canvas",
          },
        ],
      },
      {
        title: "Notifiche",
        description:
          "Cosa ricorda questo dispositivo — orari e categorie locali, non in CloudKit.",
        layout: "hero",
        images: [
          {
            src: "/images/apps/familyplus/appstore/06-notifiche.jpg",
            alt: "Family Plus — Notifiche su iPhone",
            caption: "Notifiche",
            device: "canvas",
          },
        ],
      },
      {
        title: "La Storia",
        description:
          "Story: il perché di Family Plus — caldo, essenziale, senza rumore.",
        layout: "hero",
        images: [
          {
            src: "/images/apps/familyplus/appstore/07-story.jpg",
            alt: "Family Plus — La Storia (Story) su iPhone",
            caption: "La Storia",
            device: "canvas",
          },
        ],
      },
    ],
    decisions: [
      {
        title: "Local-first con SwiftData",
        reason:
          "La rete non decide se la famiglia può organizzarsi. Scrivere funziona subito.",
      },
      {
        title: "Sync cross-platform per La Famiglia",
        reason:
          "Account opzionale e codice invito a 6 caratteri. SwiftData resta la copia locale.",
      },
      {
        title: "iPhone e iPad, portrait",
        reason:
          "Esperienza verticale su iPhone e iPad. Il listing resta Universal. La sync è pronta anche per Android.",
      },
      {
        title: "Centro di controllo e Notification Schedule",
        reason:
          "Preferenze quiete sul dispositivo: orari e anticipi locali, non in CloudKit.",
      },
      {
        title: "Gratis con AdMob + UMP",
        reason:
          "Niente abbonamenti. Consenso chiaro. Contenuti di famiglia separati dagli annunci.",
      },
      {
        title: "ATT con AdMob e UMP",
        reason:
          "La richiesta di tracciamento è allineata al consenso pubblicitario. I contenuti di famiglia restano fuori dal profilo ads.",
      },
    ],
    productTimeline: [...PRODUCT_TIMELINE],
    qualitySignals: [
      "Live su App Store",
      "v1.2.0",
      "iPhone e iPad",
      "Local-first",
      "Supabase",
      "IT / EN",
      "Gratuita",
    ],
    capabilities: ["Supabase", "Privacy", "Performance", "Accessibilità", "iPad"],
    challenges: [
      "Collaborazione famiglia cross-platform con sync locale-first",
      "Coerenza local-first quando la rete o l’account non sono disponibili",
      "Un tono famigliare su più superfici, senza dashboard rumorose",
      "Promemoria locali utili, con Notification Schedule sul dispositivo",
    ],
    results: [
      "v1.2.0: sync cross-platform pronta per iOS e Android, esperienza iPad, account opzionale e codice invito",
      "Galleria prodotto ufficiale: Casa, Tavola, Memoria, Io, Centro di controllo, Notifiche, La Storia",
      "Legal pubblico allineato: Privacy, Termini, Supporto, Eliminazione dati",
      "Prodotto gratuito local-first — account opzionale, senza analytics SDK di profilazione famiglia",
    ],
    trustSignals: [
      "App Store",
      "v1.2.0",
      "Local-first",
      "iPhone e iPad",
      "Supabase",
      "IT / EN",
      "Gratis",
    ],
    seoDescription:
      "Family Plus v1.2.0: organizer famiglia local-first, sync cross-platform pronta per iOS e Android, esperienza iPad. Casa, Tavola, Memoria, Bilancio, La Famiglia — gratis, privacy-first.",
  },
  {
    slug: "petloversclub",
    appId: "petloversclub",
    ogImage: "/images/apps/petloversclub/og.png",
    presentation: "product",
    positioning:
      "Piattaforma nazionale Made in Italy, aperta dal browser: passaporto sanitario digitale con Diario Salute & Peso e Scheda PDF Veterinario, targhetta QR salvavita e mappa di sicurezza — gratuita, senza pubblicità e senza download obbligatorio.",
    problem:
      "Chi vive con un cane, un gatto o un altro animale ha bisogno di strumenti di sicurezza immediati: una scheda sanitaria sempre con sé (anche da portare dal veterinario), una medaglietta che funzioni anche se chi trova l’animale non ha la stessa app, e una mappa nazionale di aree cani, canili/rifugi, ambulatori veterinari, Pronto Soccorso H24, pericoli e SOS — senza abbonamenti né pubblicità.",
    solution:
      "Pet Lovers Club riunisce passaporto (con Diario Salute & Peso ed esportazione Scheda PDF Veterinario), mappa e Club in un’unica PWA su petloversclub.it. Si apre subito dal browser, si installa sulla Home e resta gratuita, GDPR compliant e multilingua (IT, EN, ES, FR, DE).",
    architecture:
      "Next.js e TypeScript, UI Tailwind, dati su Supabase (Auth, Postgres, RLS, Realtime) con dump nazionale di aree cani, canili/gattili/rifugi e ambulatori veterinari/cliniche Pronto Soccorso H24 in cache locale a 0 ms, mappa Leaflet su OpenStreetMap, Web Push per gli allarmi entro 5 km, accesso Apple / Google / Email, installabile come PWA.",
    architectureFlow: [
      "Browser / PWA",
      "Next.js",
      "Supabase + cache",
      "Mappa & QR",
      "Web Push",
      "Club nazionale",
    ],
    features: [
      "Passaporto sanitario digitale multi-specie, offline-ready",
      "Diario Salute & Peso con esportazione Scheda PDF Veterinario",
      "Targhetta QR salvavita da collare (2,8 cm) ad alta risoluzione",
      "Posizione GPS immediata su WhatsApp alla scansione",
      "Promemoria vaccini esportabili su calendario (.ics)",
      "Oltre 2.500 aree cani, 700+ rifugi e 2.200+ veterinari H24 a 0 ms",
      "Pericoli, check-in al parco e SOS entro 5 km con Web Push",
      "Club con filtro città/comune e accesso Apple, Google ed Email",
      "PWA installabile · GDPR · IT EN ES FR DE",
    ],
    featureGroups: [
      {
        title: "Passaporto Sanitario Digitale & Targhetta QR Salvavita",
        description:
          "Scheda pubblica offline-ready, Diario Salute & Peso con esportazione Scheda PDF Veterinario, posizione GPS immediata su WhatsApp alla scansione, medaglietta rotonda da collare (2,8 cm) scaricabile ad alta risoluzione e promemoria vaccini esportabili su calendario (.ics).",
        items: [],
      },
      {
        title: "Mappa Nazionale & Sicurezza sul Territorio",
        description:
          "Oltre 2.500 aree cani, più di 700 canili, gattili e rifugi e oltre 2.200 ambulatori veterinari e cliniche Pronto Soccorso H24 italiani caricati istantaneamente a 0 ms (Supabase + caching locale), più parchi esplorabili città per città. Segnalazioni di pericoli in zona, check-in al parco e allarmi SOS entro 5 km con notifiche Web Push.",
        items: [],
      },
      {
        title: "Club & Community Nazionale",
        description:
          "Bacheca riservata agli iscritti con filtro per città/comune, accesso rapido con Apple, Google ed Email, architettura PWA installabile, GDPR compliant e multilingua (IT, EN, ES, FR, DE).",
        items: [],
      },
    ],
    productVisuals: [
      {
        title: "Welcome",
        description:
          "L’ingresso del prodotto: QR gratis, zero pubblicità, installabile come PWA.",
        layout: "hero",
        images: [
          {
            src: "/images/apps/petloversclub/screenshot-1.png",
            alt: "Pet Lovers Club — Welcome su iPhone",
            caption: "Welcome",
            device: "iphone",
          },
        ],
      },
      {
        title: "Mappa nazionale",
        description:
          "Aree cani, canili/rifugi, veterinari e PS H24, parchi, pericoli, check-in e SOS — Leaflet su OpenStreetMap.",
        layout: "hero",
        images: [
          {
            src: "/images/apps/petloversclub/screenshot-2.png",
            alt: "Pet Lovers Club — Mappa nazionale: aree cani, rifugi, veterinari H24 e SOS",
            caption: "Mappa",
            device: "iphone",
          },
        ],
      },
      {
        title: "Passaporto digitale",
        description:
          "Passaporto multi-specie con Diario Salute & Peso e Scheda PDF Veterinario.",
        layout: "hero",
        images: [
          {
            src: "/images/apps/petloversclub/screenshot-3.png",
            alt: "Pet Lovers Club — Passaporto digitale con Diario Salute e PDF Veterinario",
            caption: "Animali",
            device: "iphone",
          },
        ],
      },
    ],
    decisions: [
      {
        title: "PWA nazionale, non un altro download",
        reason:
          "Chi trova l’animale deve aprire il QR dal browser, senza cercare un’app sullo store.",
      },
      {
        title: "Dump nazionale + cache locale a 0 ms",
        reason:
          "Aree cani, canili/gattili/rifugi e ambulatori veterinari/PS H24 italiani devono apparire subito, anche prima della rete, con Supabase e cache sul dispositivo.",
      },
      {
        title: "Supabase con RLS",
        reason:
          "Auth, Postgres e Realtime con regole chiare per account, Club e dati di sicurezza.",
      },
      {
        title: "Targhetta 2,8 cm, .ics e Scheda PDF Veterinario",
        reason:
          "La medaglietta deve essere stampabile, i vaccini finire nel calendario e la storia clinica esportabile per il veterinario.",
      },
      {
        title: "Gratis, GDPR e multilingua",
        reason:
          "Made in Italy, senza pubblicità, con accesso Apple / Google / Email e lingue IT EN ES FR DE.",
      },
    ],
    productTimeline: [...PRODUCT_TIMELINE],
    qualitySignals: [
      "Live su petloversclub.it",
      "Made in Italy",
      "100% gratuita",
      "Zero pubblicità",
      "PWA",
      "GDPR",
      "IT · EN · ES · FR · DE",
    ],
    capabilities: ["PWA", "Realtime", "Web Push", "Offline", "Privacy", "i18n"],
    challenges: [
      "Rendere il passaporto utile offline, con Diario Salute e Scheda PDF Veterinario",
      "Servire una mappa nazionale di aree cani, rifugi e veterinari H24 senza latenza percepita",
      "Limitare SOS e Club al raggio e alla città che contano, senza spam nazionale",
      "Tenere Apple, Google ed Email coerenti con GDPR e multilanguage",
    ],
    results: [
      "Prodotto live nazionale su petloversclub.it, senza download obbligatorio",
      "Passaporto multi-specie, Diario Salute & Peso, Scheda PDF Veterinario, QR 2,8 cm e .ics",
      "Oltre 2.500 aree cani, più di 700 canili/rifugi e oltre 2.200 veterinari/PS H24 in cache locale a 0 ms, con pericoli e SOS entro 5 km",
      "Club con filtro città/comune, PWA, GDPR e cinque lingue",
    ],
    trustSignals: [
      "Live",
      "Made in Italy",
      "100% gratuita",
      "Zero pubblicità",
      "PWA",
      "GDPR",
      "QR 2,8 cm",
    ],
    seoDescription:
      "Pet Lovers Club — case study: PWA nazionale Made in Italy, gratuita e senza pubblicità. Passaporto con Diario Salute & Peso e Scheda PDF Veterinario, QR 2,8 cm, oltre 2.500 aree cani, più di 700 canili/rifugi e oltre 2.200 ambulatori veterinari e cliniche Pronto Soccorso H24 a 0 ms, SOS entro 5 km e Club su petloversclub.it.",
  },
  {
    slug: "gynometrics",
    appId: "gynometrics",
    positioning:
      "Un companion medicale premium che traduce ciclo, fertilità, gravidanza e postpartum in insight chiari, protetti e utilizzabili ogni giorno — sibling femminile di AndroMetrics.",
    problem:
      "Il percorso riproduttivo femminile frammenta dati tra ciclo, referti, gravidanza, postpartum e comunicazione di coppia. App generiche e fogli sparsi non costruiscono un quadro continuo, privacy-first e clinicamente leggibile.",
    solution:
      "GynoMetrics centralizza ciclo, log, score, AI Coach, OCR/PDF, gravidanza, postpartum e Partner Snapshot in un’unica esperienza iOS MedicalUI. Local-first, HealthKit in lettura, CoupleSpace via CloudKit e privacy by design — ecosystem medicale coerente, senza complessità da laboratorio.",
    architecture:
      "Local-first su dispositivo; CoupleSpace CloudKit per snapshot partner; OCR on-device; AI Coach via proxy con consenso; nessun Firebase di tracking quotidiano.",
    architectureFlow: [
      "Utente",
      "App iOS",
      "Tracking locale",
      "CloudKit CoupleSpace",
      "Score & Report",
      "PDF / OCR",
    ],
    features: [
      "Tracking ciclo e log quotidiano",
      "Score e insight riproduttivi leggibili",
      "AI Coach con consenso esplicito",
      "OCR Vision per digitalizzare i referti",
      "Report e export PDF",
      "Moduli gravidanza e postpartum",
      "Partner Snapshot / CoupleSpace (CloudKit)",
      "Privacy first: dati di tracking sul dispositivo",
      "Ecosystem medicale allineato ad AndroMetrics",
      "HealthKit in sola lettura (opzionale)",
    ],
    decisions: [
      {
        title: "SwiftUI + MedicalUI light",
        reason: "Chiarezza e fiducia in un contesto di salute sensibile, coerente con AndroMetrics.",
      },
      {
        title: "Local-first + CloudKit CoupleSpace",
        reason: "Continuità di coppia senza caricare il tracking grezzo su un backend generico.",
      },
      {
        title: "Vision per i referti",
        reason: "OCR on-device: da documento a dati strutturati, senza frizione.",
      },
      {
        title: "AI Coach via proxy API",
        reason: "Insight con consenso esplicito; lab images e dati partner privati esclusi di default.",
      },
      {
        title: "Privacy by design",
        reason: "Sicurezza e discrezione come requisito di prodotto, non add-on.",
      },
    ],
    productTimeline: [...PRODUCT_TIMELINE],
    qualitySignals: [
      "In development",
      "Privacy first",
      "Local-first",
      "Medical ecosystem",
      "CoupleSpace CloudKit",
    ],
    capabilities: ["Sicurezza", "Privacy", "HealthKit", "CloudKit", "Accessibilità"],
    challenges: [
      "Comunicare dati riproduttivi con linguaggio chiaro e non alarmista",
      "Restare local-first con condivisione partner affidabile",
      "Unificare ciclo, gravidanza e postpartum senza sovraccaricare l’UX",
      "Allineare OCR, AI Coach e report a standard medicali di chiarezza",
    ],
    results: [
      "Case study e documentazione legale pubblici sul sito ufficiale",
      "Architettura privacy-first allineata all’ecosystem AndroMetrics",
      "CoupleSpace CloudKit per Partner Snapshot senza Firebase di tracking",
      "Prodotto in development con roadmap ciclo → gravidanza → postpartum",
    ],
    trustSignals: [
      "In development",
      "Privacy first",
      "Local-first",
      "Medical disclaimer",
      "Nessun tracking ads",
    ],
    seoDescription:
      "Case study GynoMetrics: app iOS medicale per fertilità femminile, ciclo, gravidanza, postpartum, AI Coach, OCR, PDF e CoupleSpace privacy-first.",
  },
];

export function getCaseStudyBySlug(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}

export function getAllCaseStudySlugs() {
  return caseStudies.map((study) => study.slug);
}
