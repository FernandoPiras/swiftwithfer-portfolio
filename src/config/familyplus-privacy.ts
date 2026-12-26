import type {
  CieloStorieLegalDocument,
  CieloStorieLegalInline,
  CieloStorieLegalLocale,
} from "@/config/cielostorie-legal-types";
import {
  FAMILYPLUS_DELETE_DATA_EN_PATH,
  FAMILYPLUS_DELETE_DATA_PATH,
  FAMILYPLUS_PRIVACY_EN_PATH,
  FAMILYPLUS_PRIVACY_PATH,
  FAMILYPLUS_PRIVACY_UPDATED_ISO,
  FAMILYPLUS_SUPPORT_EN_PATH,
  FAMILYPLUS_SUPPORT_PATH,
  FAMILYPLUS_TERMS_EN_PATH,
  FAMILYPLUS_TERMS_PATH,
} from "@/config/familyplus-legal-paths";

export {
  FAMILYPLUS_PRIVACY_EN_PATH,
  FAMILYPLUS_PRIVACY_PATH,
  FAMILYPLUS_PRIVACY_UPDATED_ISO,
} from "@/config/familyplus-legal-paths";

const GOOGLE_PRIVACY = "https://policies.google.com/privacy";
const GOOGLE_ADS = "https://policies.google.com/technologies/ads";
const GOOGLE_UMP =
  "https://support.google.com/admob/answer/10113915";
const APPLE_PRIVACY = "https://www.apple.com/legal/privacy/";

export function getFamilyPlusPrivacyDocument(
  locale: CieloStorieLegalLocale,
  contactEmail: string,
): CieloStorieLegalDocument {
  return locale === "en"
    ? englishDocument(contactEmail)
    : italianDocument(contactEmail);
}

function link(
  href: string,
  label: string,
  external = true,
): CieloStorieLegalInline {
  return { href, label, external };
}

function italianDocument(contactEmail: string): CieloStorieLegalDocument {
  return {
    kind: "privacy",
    locale: "it",
    htmlLang: "it",
    product: "Family Plus",
    eyebrow: "Family Plus",
    title: "Informativa sulla privacy",
    lead:
      "Questa informativa descrive come Family Plus tratta le informazioni nell’app per iPhone e iPad: contenuti di famiglia gestiti in locale, sincronizzazione cloud cross-platform opzionale tramite Supabase, preferenze sul dispositivo, notifiche (incluso il programma dei promemoria), la richiesta App Tracking Transparency e l’uso di Google AdMob e Google User Messaging Platform (UMP) per la pubblicità.",
    updatedLabel: "Ultimo aggiornamento",
    updatedDisplay: "26 dicembre 2026",
    updatedISO: FAMILYPLUS_PRIVACY_UPDATED_ISO,
    tocLabel: "Indice",
    languageLabel: "Lingua",
    languageCurrent: "Italiano",
    otherLanguageLabel: "English",
    otherLanguageHref: FAMILYPLUS_PRIVACY_EN_PATH,
    breadcrumbHome: "Home",
    breadcrumbLegal: "Legal",
    breadcrumbCurrent: "Privacy Family Plus",
    metaTitle: "Family Plus — Privacy Policy",
    metaDescription:
      "Informativa privacy di Family Plus: dati locali, sync Supabase opzionale, account Apple/Google/Email, eliminazione account e dati dall’app, Google AdMob, UMP, ATT e scelte pubblicitarie.",
    contactEmail,
    summaryTitle: "In sintesi",
    summaryBody:
      "Family Plus è local-first: i contenuti di famiglia restano sul dispositivo. La condivisione tra iPhone, iPad e, quando disponibile, Android può usare un account opzionale (Apple, Google o Email Magic Link) e un codice invito a 6 caratteri, con sincronizzazione Supabase. L’app integra Google AdMob e UMP e chiede App Tracking Transparency prima di usare l’identificativo pubblicitario. I contenuti di famiglia non vengono inviati a Google per creare annunci. Non c’è una password Family Plus gestita da noi.",
    sections: [
      {
        id: "introduzione",
        heading: "1. Introduzione",
        paragraphs: [
          [
            "Family Plus è un’app per iPhone (iOS, orientamento verticale) per organizzare la vita di famiglia: Casa, Calendario, Spesa, Attività, Tavola, Memoria (documenti e allegati), Bilancio, Compleanni e ricorrenze, promemoria e La Famiglia condivisa.",
          ],
          [
            "Questa pagina spiega pratiche verificabili rispetto al prodotto attuale. Distingue tra (A) contenuti e preferenze legati alle funzioni di organizzazione famigliare e (B) informazioni che tecnologie pubblicitarie di terze parti, in particolare Google Mobile Ads / AdMob e UMP, possono trattare.",
          ],
          [
            "Non dichiariamo “zero dati” né certificazioni GDPR/CCPA. Se il prodotto cambierà, aggiorneremo questa informativa.",
          ],
        ],
      },
      {
        id: "titolare",
        heading: "2. Titolare e contatti",
        paragraphs: [
          [
            "Titolare del trattamento per Family Plus è Fernando Piras, sviluppatore dell’app, con sede operativa in Italia.",
          ],
          [
            "Email: ",
            { href: `mailto:${contactEmail}`, label: contactEmail },
            ".",
          ],
          [
            "Sito: ",
            link("https://fernandopiras.com", "fernandopiras.com"),
            ". Hub legale: ",
            link("https://fernandopiras.com/legal", "fernandopiras.com/legal"),
            ".",
          ],
          [
            "Non è istituito un DPO. Non pubblichiamo qui partita IVA, ragione sociale distinta o indirizzo stradale: non sono dati resi disponibili come identità legale dell’app su questo sito.",
          ],
        ],
      },
      {
        id: "ambito",
        heading: "3. Ambito",
        paragraphs: [
          [
            "Questa informativa riguarda l’app Family Plus per iPhone (iOS) e le pagine legali/supporto pubblicate su fernandopiras.com relative a Family Plus.",
          ],
          [
            "Non regola i trattamenti autonomi di Apple (App Store, notifiche di sistema e, per gli spazi legacy, iCloud/CloudKit), di Supabase (autenticazione, database e storage quando la sincronizzazione è attiva) né di Google (AdMob, UMP e infrastrutture pubblicitarie). Per quei trattamenti valgono le rispettive informative.",
          ],
        ],
      },
      {
        id: "contenuti-utente",
        heading: "4. Informazioni che fornisci a Family Plus",
        paragraphs: [
          [
            "Puoi creare e gestire, a seconda dell’uso, contenuti come: nome della Famiglia, eventi di Calendario, liste e voci della Spesa, Attività, elementi di Tavola, documenti e allegati in Memoria, Compleanni e ricorrenze, note e altri testi inseriti volontariamente.",
          ],
          [
            "In Bilancio puoi inserire, a seconda dell’uso, informazioni finanziarie che digiti tu: conti, entrate e uscite, trasferimenti, budget, categorie, operazioni ricorrenti, obiettivi, allegati/ricevute e report esportati. Non sincronizziamo automaticamente conti bancari esterni e non eseguiamo OCR delle ricevute nella versione attuale.",
          ],
          [
            "Questi contenuti sono generati da te (e dai partecipanti invitati allo spazio famiglia). Family Plus non richiede un account con email/password gestito dall’app.",
          ],
        ],
      },
      {
        id: "locale",
        heading: "5. Memorizzazione locale",
        paragraphs: [
          [
            "Family Plus è progettata local-first: i dati di organizzazione vengono salvati sul dispositivo principalmente con SwiftData. Scrivere in locale ha priorità; la sincronizzazione cloud, quando attiva, è eventuale. Anche i dati di Bilancio vengono salvati in locale sul dispositivo; gli allegati Bilancio possono restare in file locali dell’app.",
          ],
          [
            "Alcune preferenze restano solo sul dispositivo corrente e non sono sincronizzate come contenuti di famiglia: ad esempio lingua dell’app, stato di onboarding, contatori tecnici legati alla frequenza degli annunci a schermo intero, e le preferenze del programma dei promemoria (anticipo per eventi/attività con orario e orari per eventi senza orario, ricorrenze e scadenze documenti). Queste preferenze di notifica non sono condivise con gli altri membri della famiglia.",
          ],
        ],
      },
      {
        id: "icloud",
        heading: "6. Sincronizzazione cloud e account opzionale",
        paragraphs: [
          [
            "Family Plus resta utilizzabile senza account. Se attivi la sincronizzazione famiglia cross-platform, l’app può usare Supabase (autenticazione, database PostgreSQL, Realtime e storage privato degli allegati) dopo un accesso opzionale con Sign in with Apple, Google o Email Magic Link. La sessione resta sul dispositivo nel Keychain.",
          ],
          [
            "Lo spazio famiglia si condivide con un codice invito a 6 caratteri. I ruoli owner, editor e viewer regolano chi può modificare i contenuti condivisi. I record di Bilancio rispettano la visibilità condivisa o privata. Gli allegati di Memoria possono essere caricati su un bucket privato e conservati anche in cache locale.",
          ],
          [
            "Finché uno spazio non è attivato su Supabase, la condivisione Apple può ancora usare iCloud/CloudKit. La sync è eventuale e dipende da rete, account e stato dello spazio.",
          ],
          [
            "Apple tratta i dati secondo la propria informativa: ",
            link(APPLE_PRIVACY, "apple.com/legal/privacy"),
            ". Non affermiamo cifratura end-to-end oltre a quanto garantito dai servizi Apple effettivamente utilizzati.",
          ],
        ],
      },
      {
        id: "ckshare",
        heading: "7. Condivisione famiglia",
        paragraphs: [
          [
            "Puoi creare uno spazio famiglia e invitare partecipanti con un codice invito a 6 caratteri, dopo un accesso opzionale con Apple, Google o Email Magic Link. I ruoli owner, editor e viewer regolano chi può modificare i contenuti condivisi su Supabase.",
          ],
          [
            "Gli spazi Apple creati in precedenza possono ancora usare iCloud/CloudKit e CKShare come compatibilità legacy. Se lasci uno spazio condiviso, revochi un invito o la rete non è disponibile, l’accesso ai contenuti condivisi può cambiare o interrompersi. I dettagli operativi sono descritti anche nella pagina di ",
            { href: FAMILYPLUS_SUPPORT_PATH, label: "Supporto Family Plus" },
            ".",
          ],
        ],
      },
      {
        id: "documenti",
        heading: "8. Documenti e allegati",
        paragraphs: [
          [
            "Puoi archiviare documenti di famiglia e relativi allegati. Gli allegati possono essere conservati in locale e, quando la sincronizzazione è attiva, caricati nel bucket privato Supabase family-attachments. Gli spazi Apple legacy possono ancora usare CloudKit.",
          ],
          [
            "Resta tua responsabilità non caricare contenuti illegali e non condividere documenti sensibili con partecipanti non appropriati. I contenuti dei documenti non vengono usati da Family Plus per profilazione pubblicitaria.",
          ],
        ],
      },
      {
        id: "notifiche",
        heading: "9. Notifiche e promemoria",
        paragraphs: [
          [
            "Family Plus può usare le API di notifica locali di Apple per promemoria legati a eventi, attività, ricorrenze e scadenze documenti, secondo le preferenze che imposti nell’app e i permessi di sistema.",
          ],
          [
            "Le notifiche di promemoria non sono notifiche pubblicitarie. Puoi gestire autorizzazione, categorie e programma dei promemoria da Altro → Centro di controllo (notifiche di questo dispositivo) e dalle Impostazioni iOS. Le preferenze del programma restano locali su questo iPhone: non vengono sincronizzate con Supabase né con CloudKit e non sono condivise con la famiglia.",
          ],
        ],
      },
      {
        id: "pubblicita",
        heading: "10. Pubblicità",
        paragraphs: [
          [
            "Family Plus è gratuita e, nella versione attuale, usa pubblicità come modello di monetizzazione. Non ci sono abbonamenti o acquisti in-app Family Plus descritti in questa informativa.",
          ],
          [
            "Formati attualmente esposti nell’esperienza utente: banner adattivi (Casa, Calendario, Spesa, Attività) e interstitial a frequenza controllata in momenti idonei (ad esempio dopo un’azione di completamento nella Spesa). Non sono previsti App Open Ads. Un’infrastruttura tecnica per rewarded ads può esistere in app, ma non è offerta all’utente come premio o sblocco nella versione attuale.",
          ],
          [
            "Nessun banner su onboarding, La Famiglia, Memoria, Bilancio, Promemoria, impostazioni lingua e area Altro, secondo la policy di placement del prodotto.",
          ],
        ],
      },
      {
        id: "admob",
        heading: "11. Google AdMob / Google Mobile Ads",
        paragraphs: [
          [
            "L’app integra Google Mobile Ads SDK (Google AdMob) per richiedere e mostrare annunci. Google può trattare informazioni sul dispositivo e sull’interazione con gli annunci secondo le proprie regole e la configurazione del messaggio di consenso.",
          ],
          [
            "Family Plus non controlla i sistemi interni di Google. Per dettagli sul trattamento da parte di Google consulta ",
            link(GOOGLE_PRIVACY, "policies.google.com/privacy"),
            " e ",
            link(GOOGLE_ADS, "policies.google.com/technologies/ads"),
            ".",
          ],
          [
            "I contenuti testuali di famiglia e le informazioni finanziarie che inserisci in Bilancio (nomi conti, importi, note, titoli di operazioni, documenti, ecc.) non vengono inviati a AdMob come payload pubblicitario. La pubblicità è infrastruttura di presentazione sul dispositivo, separata dai contenuti di famiglia e dalla sincronizzazione Supabase.",
          ],
        ],
      },
      {
        id: "ump",
        heading: "12. Google User Messaging Platform (UMP) e consenso",
        paragraphs: [
          [
            "Dove richiesto, Family Plus usa Google User Messaging Platform per aggiornare lo stato di consenso e presentare i moduli privacy/consenso di Google. L’applicabilità geografica è determinata dall’infrastruttura UMP/Google, non dalla lingua dell’app o del dispositivo.",
          ],
          [
            "Informazioni su UMP: ",
            link(GOOGLE_UMP, "support.google.com/admob (UMP)"),
            ". Se la richiesta UMP fallisce, l’app continua a funzionare: la pubblicità può non essere disponibile finché non è lecito/consentito richiederla.",
          ],
        ],
      },
      {
        id: "personalizzata",
        heading: "13. Pubblicità personalizzata e non personalizzata",
        paragraphs: [
          [
            "A seconda del consenso e delle regole applicabili, Google può servire annunci personalizzati dove consentito, oppure annunci non personalizzati/limitati. Family Plus chiede il permesso App Tracking Transparency (ATT) di Apple, in coerenza con Google AdMob e UMP, prima di un eventuale uso dell’identificativo pubblicitario.",
          ],
          [
            "Se rifiuti ATT o limiti il tracciamento, gli annunci possono comunque essere mostrati nei limiti tecnici e giuridici previsti da Google e dal consenso UMP. I contenuti di famiglia non entrano nel profilo pubblicitario.",
          ],
        ],
      },
      {
        id: "info-ads",
        heading: "14. Informazioni tipicamente collegate alla pubblicità",
        paragraphs: [
          [
            "Le tecnologie pubblicitarie di Google possono trattare, a titolo esemplificativo e non esaustivo, identificativi tecnici del dispositivo, informazioni grossolane su ambiente/app, segnali di diagnostica e sicurezza, misurazione delle prestazioni degli annunci, prevenzione frodi e controllo frequenza. I dettagli esatti dipendono da Google e dal contesto di consenso.",
          ],
          [
            "Family Plus può conservare in locale contatori/timestamp minimi per applicare limiti di frequenza agli interstitial. Non profiliamo i contenuti di famiglia per pubblicità.",
          ],
        ],
      },
      {
        id: "scelte",
        heading: "15. Scelte privacy e modifica del consenso",
        paragraphs: [
          [
            "Dove UMP indica che è richiesto un punto di ingresso alle privacy options, Family Plus può mostrare in Altro → Centro di controllo → La tua privacy una voce per riaprire il modulo privacy di Google. Se UMP non richiede tale ingresso, la voce può non essere visibile.",
          ],
          [
            "Puoi anche gestire limiti pubblicitari e tracking dalle Impostazioni iOS (Privacy e sicurezza) e, ove disponibile, dalle scelte Google. Per assistenza vedi ",
            { href: FAMILYPLUS_SUPPORT_PATH, label: "Supporto" },
            ".",
          ],
        ],
      },
      {
        id: "terze-parti",
        heading: "16. Servizi di terze parti",
        paragraphs: [
          [
            "Apple: App Store, notifiche di sistema, framework di piattaforma e, per gli spazi Apple precedenti, iCloud/CloudKit. Supabase: autenticazione opzionale, database, Realtime e storage privato degli allegati. Google: Mobile Ads / AdMob e UMP. Non usiamo Firebase Analytics per Family Plus nella configurazione attuale descritta in questa informativa.",
          ],
        ],
      },
      {
        id: "conservazione",
        heading: "17. Conservazione",
        paragraphs: [
          [
            "I contenuti di famiglia restano sul dispositivo e, se sincronizzati, nel progetto Supabase dello spazio famiglia, finché li mantieni o finché elimini l’account e i dati. Gli spazi Apple legacy possono restare anche in iCloud/CloudKit finché la share lo consente.",
          ],
          [
            "I contatori locali legati alla frequenza annunci restano sul dispositivo. I log di diagnostica pubblicitaria in build di sviluppo non sono destinati alle build di produzione rumorose.",
          ],
        ],
      },
      {
        id: "cancellazione",
        heading: "18. Eliminazione account, dati e disinstallazione",
        paragraphs: [
          [
            "In Centro di controllo e nella sezione account di La Famiglia puoi usare «Elimina account e tutti i dati». Senza account, l’azione cancella i dati locali. Con una sessione Supabase, cancella anche l’account e i dati cloud collegati, dopo una doppia conferma. Disinstallare Family Plus rimuove i dati locali di quel dispositivo.",
          ],
          [
            "La stessa eliminazione si può chiedere al supporto. Guida dedicata: ",
            { href: FAMILYPLUS_DELETE_DATA_PATH, label: "Eliminazione dati" },
            ".",
          ],
        ],
      },
      {
        id: "condivisione-dati",
        heading: "19. Considerazioni sui dati in famiglia condivisa",
        paragraphs: [
          [
            "I partecipanti autorizzati possono vedere e, se permesso, modificare contenuti dello spazio condiviso. Prima di condividere, valuta cosa è appropriato rendere visibile agli altri membri.",
          ],
        ],
      },
      {
        id: "sicurezza",
        heading: "20. Sicurezza",
        paragraphs: [
          [
            "Adottiamo misure ragionevoli a livello di prodotto (architettura local-first, separazione dei confini pubblicitari dai contenuti di famiglia, uso di framework Apple e policy RLS su Supabase). Nessun sistema è immune da rischi. Proteggi il dispositivo e gli account usati per l’accesso.",
          ],
        ],
      },
      {
        id: "minori",
        heading: "21. Contesto familiare e minori",
        paragraphs: [
          [
            "Family Plus è un organizer per famiglie in senso generale: non è presentata come app rivolta esclusivamente ai bambini. I genitori/tutori restano responsabili dell’uso del dispositivo, della condivisione e dei contenuti inseriti.",
          ],
        ],
      },
      {
        id: "internazionale",
        heading: "22. Trattamenti internazionali",
        paragraphs: [
          [
            "Apple, Google e Supabase possono trattare informazioni su infrastrutture situate in diversi Paesi. L’uso di AdMob, e di iCloud per gli spazi Apple legacy, implica il ricorso a tali infrastrutture secondo le condizioni dei rispettivi fornitori.",
          ],
        ],
      },
      {
        id: "diritti",
        heading: "23. Diritti dell’interessato",
        paragraphs: [
          [
            "Nei limiti della normativa applicabile puoi chiedere accesso, rettifica, cancellazione, limitazione o opposizione riguardo ai trattamenti di cui Fernando Piras è titolare, scrivendo a ",
            { href: `mailto:${contactEmail}`, label: contactEmail },
            ".",
          ],
          [
            "Per dati trattati autonomamente da Apple, Google o Supabase, rivolgiti ai rispettivi canali. Puoi anche contattare l’autorità di controllo competente (in Italia, Garante per la protezione dei dati personali).",
          ],
        ],
      },
      {
        id: "modifiche",
        heading: "24. Modifiche",
        paragraphs: [
          [
            "Possiamo aggiornare questa pagina se cambia il prodotto o se dobbiamo chiarire una pratica. La data di aggiornamento è in cima. La versione di riferimento è pubblicata su ",
            link(
              `https://fernandopiras.com${FAMILYPLUS_PRIVACY_PATH}`,
              "fernandopiras.com/familyplus/privacy",
            ),
            ".",
          ],
        ],
      },
      {
        id: "contatti",
        heading: "25. Contatti e documenti correlati",
        paragraphs: [
          [
            "Privacy: ",
            { href: `mailto:${contactEmail}`, label: contactEmail },
            ". ",
            { href: FAMILYPLUS_TERMS_PATH, label: "Termini di utilizzo" },
            " · ",
            { href: FAMILYPLUS_SUPPORT_PATH, label: "Supporto" },
            ".",
          ],
        ],
      },
    ],
  };
}

function englishDocument(contactEmail: string): CieloStorieLegalDocument {
  return {
    kind: "privacy",
    locale: "en",
    htmlLang: "en",
    product: "Family Plus",
    eyebrow: "Family Plus",
    title: "Privacy Policy",
    lead:
      "This policy describes how Family Plus handles information in the iPhone and iPad app: family content managed locally, optional cross-platform cloud sync through Supabase, on-device preferences, notifications (including the reminder schedule), the App Tracking Transparency prompt, and Google AdMob plus Google User Messaging Platform (UMP) for advertising.",
    updatedLabel: "Last updated",
    updatedDisplay: "December 26, 2026",
    updatedISO: FAMILYPLUS_PRIVACY_UPDATED_ISO,
    tocLabel: "Contents",
    languageLabel: "Language",
    languageCurrent: "English",
    otherLanguageLabel: "Italiano",
    otherLanguageHref: FAMILYPLUS_PRIVACY_PATH,
    breadcrumbHome: "Home",
    breadcrumbLegal: "Legal",
    breadcrumbCurrent: "Family Plus Privacy",
    metaTitle: "Family Plus — Privacy Policy",
    metaDescription:
      "Family Plus Privacy Policy: local data, optional Supabase sync, Apple/Google/Email account, in-app account and data deletion, Google AdMob, UMP, ATT, and advertising choices.",
    contactEmail,
    summaryTitle: "In short",
    summaryBody:
      "Family Plus is local-first: family content stays on device. Family sharing across iPhone, iPad, and later Android can use an optional account (Apple, Google, or Email Magic Link) and a 6-character invite code, with Supabase sync. The app integrates Google AdMob and UMP and asks for App Tracking Transparency before using the advertising identifier. Family content is not sent to Google as ad creative payload. We do not operate a Family Plus password.",
    sections: [
      {
        id: "introduction",
        heading: "1. Introduction",
        paragraphs: [
          [
            "Family Plus is an iPhone app (iOS, portrait orientation) for organizing family life: Family Home, Calendar, Shopping, Tasks, Family Table, Family Memory (documents and attachments), Budget, Birthdays & occasions, reminders, and The Family shared space.",
          ],
          [
            "This page describes practices that match the current product. It separates (A) content and preferences tied to family-organizer features from (B) information that third-party advertising technologies—especially Google Mobile Ads / AdMob and UMP—may process.",
          ],
          [
            "We do not claim “zero data” or GDPR/CCPA certification. If the product changes, we will update this policy.",
          ],
        ],
      },
      {
        id: "controller",
        heading: "2. Controller and contact",
        paragraphs: [
          [
            "The controller for Family Plus is Fernando Piras, the app developer, operating from Italy.",
          ],
          [
            "Email: ",
            { href: `mailto:${contactEmail}`, label: contactEmail },
            ".",
          ],
          [
            "Website: ",
            link("https://fernandopiras.com", "fernandopiras.com"),
            ". Legal hub: ",
            link("https://fernandopiras.com/legal", "fernandopiras.com/legal"),
            ".",
          ],
          [
            "No DPO is appointed. We do not publish a VAT number, separate company name, or street address here—those details are not provided as the app’s legal identity on this site.",
          ],
        ],
      },
      {
        id: "scope",
        heading: "3. Scope",
        paragraphs: [
          [
            "This policy covers the Family Plus iPhone (iOS) app and Family Plus legal/support pages on fernandopiras.com.",
          ],
          [
            "It does not govern Apple’s own processing (App Store, system notifications, and iCloud/CloudKit for legacy spaces), Supabase’s own processing (authentication, database, and storage when sync is on), or Google’s own processing (AdMob, UMP, advertising infrastructure). Those providers apply their own policies.",
          ],
        ],
      },
      {
        id: "user-content",
        heading: "4. Information you provide in Family Plus",
        paragraphs: [
          [
            "Depending on use, you may create content such as: The Family name, Calendar events, Shopping lists and items, Tasks, Family Table items, Family Memory documents and attachments, Birthdays & occasions, notes, and other text you enter.",
          ],
          [
            "In Budget, depending on use, you may enter financial information you type yourself: accounts, income and expenses, transfers, budgets, categories, recurring transactions, goals, attachments/receipts, and exported reports. We do not automatically sync external bank accounts, and receipt OCR is not available in the current version.",
          ],
          [
            "This content is created by you (and invited family participants). Family Plus does not require an app-operated email/password account.",
          ],
        ],
      },
      {
        id: "local-storage",
        heading: "5. Local storage",
        paragraphs: [
          [
            "Family Plus is local-first: organizer data is stored on device primarily with SwiftData. Local writes succeed first; cloud sync, when enabled, is eventual. Budget data is also stored locally on device; Budget attachments may remain as local app files.",
          ],
          [
            "Some preferences remain only on the current device and are not synced as family content: for example app language, onboarding completion, minimal counters for interstitial frequency, and reminder-schedule preferences (lead time for timed events/tasks and clock times for untimed events, occasions, and document expiry). Those notification preferences are not shared with other family members.",
          ],
        ],
      },
      {
        id: "icloud",
        heading: "6. Cloud sync and optional account",
        paragraphs: [
          [
            "Family Plus remains usable without an account. If you turn on cross-platform family sync, the app may use Supabase (authentication, PostgreSQL, Realtime, and private attachment storage) after optional Sign in with Apple, Google, or Email Magic Link. The session stays on device in the Keychain.",
          ],
          [
            "A family space is shared with a 6-character invite code. Owner, editor, and viewer roles control who can edit shared content. Budget records keep shared or private visibility. Memory attachments may upload to a private bucket and stay in a local cache.",
          ],
          [
            "Until a space is activated on Supabase, Apple sharing may still use iCloud/CloudKit. Sync is eventual and depends on network, account, and space state.",
          ],
          [
            "Apple processes data under its own policy: ",
            link(APPLE_PRIVACY, "apple.com/legal/privacy"),
            ". We do not claim end-to-end encryption beyond what the Apple services actually used provide.",
          ],
        ],
      },
      {
        id: "ckshare",
        heading: "7. Family sharing",
        paragraphs: [
          [
            "You can create a family space and invite participants with a 6-character invite code, after optional sign-in with Apple, Google, or Email Magic Link. Owner, editor, and viewer roles control who can edit content shared through Supabase.",
          ],
          [
            "Earlier Apple spaces may still use iCloud/CloudKit and CKShare as legacy compatibility. If you leave a shared space, revoke an invite, or the network is unavailable, access to shared content may change or stop. See also ",
            { href: FAMILYPLUS_SUPPORT_EN_PATH, label: "Family Plus Support" },
            ".",
          ],
        ],
      },
      {
        id: "documents",
        heading: "8. Documents and attachments",
        paragraphs: [
          [
            "You may store family documents and attachments. Attachments may be kept locally and, when sync is on, uploaded to the private Supabase family-attachments bucket. Legacy Apple spaces may still use CloudKit.",
          ],
          [
            "You remain responsible for not uploading unlawful content and for sharing sensitive documents only with appropriate participants. Document contents are not used by Family Plus for ad profiling.",
          ],
        ],
      },
      {
        id: "notifications",
        heading: "9. Notifications and reminders",
        paragraphs: [
          [
            "Family Plus may use Apple local notification APIs for reminders related to events, tasks, occasions, and document expiry, according to in-app preferences and system permission.",
          ],
          [
            "Reminder notifications are not advertising notifications. You can manage authorization, categories, and the reminder schedule from More → Control Center (what this device remembers) and in iOS Settings. Schedule preferences stay local on this iPhone: they are not synced with Supabase or CloudKit and are not shared with the family.",
          ],
        ],
      },
      {
        id: "advertising",
        heading: "10. Advertising",
        paragraphs: [
          [
            "Family Plus is free and, in the current version, uses advertising as its monetization model. This policy does not describe Family Plus subscriptions or in-app purchases.",
          ],
          [
            "Formats currently shown in the product: adaptive banners (Family Home, Calendar, Shopping, Tasks) and frequency-capped interstitials at eligible moments (for example after a Shopping completion action). There are no App Open ads. Rewarded-ad infrastructure may exist technically, but it is not offered to users as a reward or unlock in the current version.",
          ],
          [
            "No banners on onboarding, The Family, Family Memory, Budget, Reminders, language settings, or More, per product placement policy.",
          ],
        ],
      },
      {
        id: "admob",
        heading: "11. Google AdMob / Google Mobile Ads",
        paragraphs: [
          [
            "The app integrates the Google Mobile Ads SDK (Google AdMob) to request and display ads. Google may process device and ad-interaction information under its rules and the consent message configuration.",
          ],
          [
            "Family Plus does not control Google’s internal systems. For Google’s processing, see ",
            link(GOOGLE_PRIVACY, "policies.google.com/privacy"),
            " and ",
            link(GOOGLE_ADS, "policies.google.com/technologies/ads"),
            ".",
          ],
          [
            "Family content text and financial information you enter in Budget (account names, amounts, notes, transaction titles, documents, and similar) is not sent to AdMob as advertising payload. Ads are on-device presentation infrastructure, separate from family content and Supabase sync.",
          ],
        ],
      },
      {
        id: "ump",
        heading: "12. Google User Messaging Platform (UMP) and consent",
        paragraphs: [
          [
            "Where required, Family Plus uses Google User Messaging Platform to update consent status and present Google’s privacy/consent forms. Geographic applicability is determined by UMP/Google infrastructure—not by the app or device language.",
          ],
          [
            "UMP information: ",
            link(GOOGLE_UMP, "support.google.com/admob (UMP)"),
            ". If a UMP request fails, the app keeps working; ads may stay unavailable until requesting them is allowed.",
          ],
        ],
      },
      {
        id: "personalized",
        heading: "13. Personalized and non-personalized ads",
        paragraphs: [
          [
            "Depending on consent and applicable rules, Google may serve personalized ads where permitted, or non-personalized/limited ads. Family Plus asks for Apple’s App Tracking Transparency (ATT) permission, aligned with Google AdMob and UMP, before any use of the advertising identifier.",
          ],
          [
            "If you decline ATT or limit tracking, ads may still appear within Google’s and UMP consent constraints. Family content is not used for ad profiling.",
          ],
        ],
      },
      {
        id: "ad-info",
        heading: "14. Advertising-related information",
        paragraphs: [
          [
            "Google advertising technologies may process, without limitation, technical device identifiers, coarse app/environment signals, diagnostics and security signals, ad performance measurement, fraud prevention, and frequency control. Exact details depend on Google and the consent context.",
          ],
          [
            "Family Plus may store minimal local counters/timestamps to enforce interstitial frequency caps. We do not profile family content for advertising.",
          ],
        ],
      },
      {
        id: "choices",
        heading: "15. Privacy choices and changing consent",
        paragraphs: [
          [
            "When UMP reports that a privacy-options entry point is required, Family Plus may show a row under More → Control Center → Your privacy to reopen Google’s privacy form. If UMP does not require that entry point, the row may not appear.",
          ],
          [
            "You can also manage advertising and tracking limits in iOS Settings (Privacy & Security) and, where available, through Google choices. See ",
            { href: FAMILYPLUS_SUPPORT_EN_PATH, label: "Support" },
            " for help.",
          ],
        ],
      },
      {
        id: "third-parties",
        heading: "16. Third-party services",
        paragraphs: [
          [
            "Apple: App Store, system notifications, platform frameworks and, for earlier Apple spaces, iCloud/CloudKit. Supabase: optional authentication, database, Realtime, and private attachment storage. Google: Mobile Ads / AdMob and UMP. We do not use Firebase Analytics for Family Plus in the configuration described here.",
          ],
        ],
      },
      {
        id: "retention",
        heading: "17. Retention",
        paragraphs: [
          [
            "Family content remains on device and, if synced, in the Supabase project for the family space, for as long as you keep it or until you delete the account and data. Legacy Apple spaces may also remain in iCloud/CloudKit for as long as the share allows.",
          ],
          [
            "Local ad-frequency counters remain on device. Noisy advertising diagnostics are for development builds, not production logging.",
          ],
        ],
      },
      {
        id: "deletion",
        heading: "18. Deleting the account, data, and uninstalling",
        paragraphs: [
          [
            "In Control Center and in the account section of The Family you can use “Delete account and all data”. Without an account, the action deletes local data. With a Supabase session, it also deletes the account and linked cloud data, after a double confirmation. Uninstalling Family Plus removes that device’s local data.",
          ],
          [
            "You can request the same deletion from support. Dedicated guide: ",
            { href: FAMILYPLUS_DELETE_DATA_EN_PATH, label: "Data deletion" },
            ".",
          ],
        ],
      },
      {
        id: "shared-data",
        heading: "19. Shared-family data considerations",
        paragraphs: [
          [
            "Authorized participants may view and, if permitted, edit shared-space content. Before sharing, consider what is appropriate for other members to see.",
          ],
        ],
      },
      {
        id: "security",
        heading: "20. Security",
        paragraphs: [
          [
            "We apply reasonable product measures (local-first design, separation of advertising boundaries from family content, Apple frameworks, and Supabase RLS policies). No system is risk-free. Protect the device and the accounts used to sign in.",
          ],
        ],
      },
      {
        id: "children",
        heading: "21. Family context and children",
        paragraphs: [
          [
            "Family Plus is a general family organizer; it is not presented as an app directed only at children. Parents/guardians remain responsible for device use, sharing, and entered content.",
          ],
        ],
      },
      {
        id: "international",
        heading: "22. International processing",
        paragraphs: [
          [
            "Apple, Google, and Supabase may process information on infrastructure in multiple countries. Using AdMob, and iCloud for legacy Apple spaces, involves those infrastructures under each provider’s terms.",
          ],
        ],
      },
      {
        id: "rights",
        heading: "23. Your rights",
        paragraphs: [
          [
            "Where applicable law allows, you may request access, rectification, erasure, restriction, or objection regarding processing for which Fernando Piras is controller by emailing ",
            { href: `mailto:${contactEmail}`, label: contactEmail },
            ".",
          ],
          [
            "For data processed independently by Apple, Google, or Supabase, use their channels. You may also contact your supervisory authority (in Italy, the Garante).",
          ],
        ],
      },
      {
        id: "changes",
        heading: "24. Changes",
        paragraphs: [
          [
            "We may update this page if the product changes or we need to clarify a practice. The update date is at the top. The reference version is published at ",
            link(
              `https://fernandopiras.com${FAMILYPLUS_PRIVACY_PATH}`,
              "fernandopiras.com/familyplus/privacy",
            ),
            ".",
          ],
        ],
      },
      {
        id: "contact",
        heading: "25. Contact and related documents",
        paragraphs: [
          [
            "Privacy: ",
            { href: `mailto:${contactEmail}`, label: contactEmail },
            ". ",
            { href: FAMILYPLUS_TERMS_EN_PATH, label: "Terms of Use" },
            " · ",
            { href: FAMILYPLUS_SUPPORT_EN_PATH, label: "Support" },
            ".",
          ],
        ],
      },
    ],
  };
}
