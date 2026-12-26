import type {
  CieloStorieLegalDocument,
  CieloStorieLegalLocale,
} from "@/config/cielostorie-legal-types";
import {
  FAMILYPLUS_DELETE_DATA_EN_PATH,
  FAMILYPLUS_DELETE_DATA_PATH,
  FAMILYPLUS_PRIVACY_EN_PATH,
  FAMILYPLUS_PRIVACY_PATH,
  FAMILYPLUS_SUPPORT_EN_PATH,
  FAMILYPLUS_SUPPORT_PATH,
  FAMILYPLUS_SUPPORT_UPDATED_ISO,
  FAMILYPLUS_TERMS_EN_PATH,
  FAMILYPLUS_TERMS_PATH,
} from "@/config/familyplus-legal-paths";

export {
  FAMILYPLUS_SUPPORT_EN_PATH,
  FAMILYPLUS_SUPPORT_PATH,
  FAMILYPLUS_SUPPORT_UPDATED_ISO,
} from "@/config/familyplus-legal-paths";

export function getFamilyPlusSupportDocument(
  locale: CieloStorieLegalLocale,
  contactEmail: string,
): CieloStorieLegalDocument {
  return locale === "en"
    ? englishDocument(contactEmail)
    : italianDocument(contactEmail);
}

function italianDocument(contactEmail: string): CieloStorieLegalDocument {
  return {
    kind: "support",
    locale: "it",
    htmlLang: "it",
    product: "Family Plus",
    eyebrow: "Family Plus",
    title: "Supporto",
    lead:
      "Aiuto per Family Plus su iPhone (iOS): La Famiglia, codice invito a 6 caratteri, sincronizzazione Supabase, Casa, Spesa, Calendario, Attività, Tavola, Memoria, Bilancio, ricorrenze, promemoria e programma notifiche, lingua e scelte pubblicitarie.",
    updatedLabel: "Ultimo aggiornamento",
    updatedDisplay: "26 dicembre 2026",
    updatedISO: FAMILYPLUS_SUPPORT_UPDATED_ISO,
    tocLabel: "Indice",
    languageLabel: "Lingua",
    languageCurrent: "Italiano",
    otherLanguageLabel: "English",
    otherLanguageHref: FAMILYPLUS_SUPPORT_EN_PATH,
    breadcrumbHome: "Home",
    breadcrumbLegal: "Legal",
    breadcrumbCurrent: "Supporto Family Plus",
    metaTitle: "Family Plus — Support",
    metaDescription:
      "Supporto ufficiale Family Plus: spazio famiglia, codice invito a 6 caratteri, sync Supabase, moduli organizer, promemoria, lingua e privacy pubblicitaria.",
    contactEmail,
    summaryTitle: "Prima di scrivere",
    summaryBody:
      "Indica versione dell’app, modello iPhone, versione iOS e i passaggi per riprodurre il problema. Per privacy e annunci consulta anche l’Informativa sulla privacy.",
    sections: [
      {
        id: "contatti",
        heading: "Contatti",
        paragraphs: [
          [
            "Email: ",
            { href: `mailto:${contactEmail}`, label: contactEmail },
          ],
          [
            "Sito: ",
            {
              href: "https://fernandopiras.com",
              label: "fernandopiras.com",
              external: true,
            },
          ],
          ["Oggetto consigliato: Family Plus — richiesta assistenza"],
          ["Tempo medio di risposta: entro 2 giorni lavorativi."],
          [
            "Pagine legali: ",
            { href: FAMILYPLUS_PRIVACY_PATH, label: "Privacy" },
            " · ",
            { href: FAMILYPLUS_TERMS_PATH, label: "Termini" },
            " · ",
            { href: FAMILYPLUS_DELETE_DATA_PATH, label: "Eliminazione dati" },
            ".",
          ],
        ],
      },
      {
        id: "inizio",
        heading: "Per iniziare",
        paragraphs: [
          [
            "Dopo l’onboarding (se mostrato), usa le schede Casa, Calendario, Spesa, Attività e Altro. In Altro trovi La Famiglia, Io, Centro di controllo, Tavola, Compleanni e ricorrenze, Memoria e Bilancio. Promemoria, lingua e scelte privacy sono in Altro → Centro di controllo.",
          ],
          [
            "Per collaborare con altre persone crea o unisciti a La Famiglia da Altro → La Famiglia, con un accesso opzionale e un codice invito a 6 caratteri. Gli spazi Apple precedenti possono ancora richiedere iCloud. Bilancio lavora nello spazio famiglia attivo: crea un conto per iniziare, poi registra le operazioni.",
          ],
        ],
      },
      {
        id: "famiglia",
        heading: "La Famiglia e inviti",
        paragraphs: [
          [
            "L’owner crea lo spazio e condivide il codice invito a 6 caratteri. I partecipanti si uniscono dopo un accesso opzionale con Apple, Google o Email Magic Link. Gli spazi Apple precedenti possono ancora usare la condivisione iCloud/CKShare.",
          ],
          [
            "I ruoli owner, editor e viewer regolano chi può modificare. Se non puoi modificare, potresti essere viewer, oppure lo spazio potrebbe essere limitato o lasciato.",
          ],
        ],
      },
      {
        id: "icloud",
        heading: "Sincronizzazione",
        paragraphs: [
          [
            "Family Plus è local-first: le modifiche sul dispositivo vengono salvate subito; la sync Supabase è eventuale e richiede rete e un account collegato. Gli spazi Apple precedenti possono ancora usare CloudKit.",
          ],
          [
            "Se la rete o l’account non sono disponibili vedrai messaggi di stato nell’app. L’app resta utilizzabile in locale quanto possibile; la condivisione può restare in attesa.",
          ],
        ],
      },
      {
        id: "moduli",
        heading: "Spesa, Calendario, Attività, Tavola, Memoria, Bilancio, ricorrenze",
        paragraphs: [
          [
            "Spesa: liste e voci, modalità spesa a schermo intero, pulizia delle completate. Calendario e Attività: eventi e attività con dettaglio e creazione. Tavola e Compleanni e ricorrenze: da Altro. Memoria (documenti e allegati di famiglia): da Altro. Bilancio: da Altro — entrate, spese e obiettivi in un unico posto; non sincronizza conti bancari esterni e non esegue OCR delle ricevute. Non è previsto un banner pubblicitario in Memoria o in Bilancio.",
          ],
        ],
      },
      {
        id: "promemoria",
        heading: "Promemoria",
        paragraphs: [
          [
            "In Altro → Centro di controllo apri le notifiche di questo dispositivo per attivare i promemoria, le categorie e il programma (anticipo per eventi/attività con orario; orario per eventi senza orario, ricorrenze e scadenze documenti). Servono i permessi di notifica di sistema. Queste preferenze restano locali su questo iPhone: non sincronizzano con Supabase né con CloudKit e non sono condivise con la famiglia. I promemoria non sono annunci.",
          ],
        ],
      },
      {
        id: "lingua",
        heading: "Lingua",
        paragraphs: [
          [
            "In Altro → Centro di controllo → Family Plus nella tua lingua puoi scegliere Automatico, Italiano o English. La lingua dell’app non determina il consenso pubblicitario geografico (UMP).",
          ],
        ],
      },
      {
        id: "ads",
        heading: "Pubblicità e scelte privacy",
        paragraphs: [
          [
            "Family Plus è gratuita e mostra annunci Google AdMob (banner sulle schede operative principali e, a volte, interstitial a frequenza limitata). Onboarding, La Famiglia, Memoria, Promemoria e Lingua non mostrano banner.",
          ],
          [
            "Se Google UMP richiede un ingresso alle privacy options, compare una voce in Altro → Centro di controllo → La tua privacy per riaprire il modulo Google. Se non è richiesto, la voce può non apparire. Dettagli: ",
            { href: FAMILYPLUS_PRIVACY_PATH, label: "Informativa sulla privacy" },
            ".",
          ],
        ],
      },
      {
        id: "faq-famiglia",
        heading: "FAQ — Perché non vedo la famiglia su un altro dispositivo?",
        paragraphs: [
          [
            "Verifica di essere sullo stesso spazio famiglia, con lo stesso codice invito a 6 caratteri, account collegato, rete disponibile e sync non in errore. Per uno spazio Apple legacy controlla anche iCloud. Dopo un invito appena accettato può servire un breve tempo di sync.",
          ],
        ],
      },
      {
        id: "faq-invito",
        heading: "FAQ — Come invito un familiare?",
        paragraphs: [
          [
            "Da Altro apri La Famiglia, crea lo spazio e condividi il codice invito a 6 caratteri. Il familiare lo inserisce sul proprio dispositivo dopo l’accesso. Per uno spazio Apple legacy resta disponibile il flusso CKShare.",
          ],
        ],
      },
      {
        id: "faq-modifica",
        heading: "FAQ — Perché non posso modificare?",
        paragraphs: [
          [
            "Potresti essere viewer, lo spazio potrebbe essere stato lasciato, oppure rete/account non risultano disponibili. Controlla il ruolo in La Famiglia e i messaggi di stato in alto.",
          ],
        ],
      },
      {
        id: "faq-leave",
        heading: "FAQ — Cosa succede se lascio la famiglia?",
        paragraphs: [
          [
            "Lasciare uno spazio condiviso rimuove la tua partecipazione. I dati sugli altri dispositivi dei partecipanti non vengono cancellati da remoto. Per uno spazio Apple legacy restano valide anche le regole CloudKit. Guida completa: ",
            { href: FAMILYPLUS_DELETE_DATA_PATH, label: "Eliminazione dati" },
            ".",
          ],
        ],
      },
      {
        id: "faq-delete",
        heading: "FAQ — Come elimino i dati di Family Plus?",
        paragraphs: [
          [
            "Non c’è una password Family Plus. In Centro di controllo, «Elimina account e tutti i dati» cancella i dati locali e, se sei connesso, l’account Supabase e i dati cloud collegati. Dettagli: ",
            { href: FAMILYPLUS_DELETE_DATA_PATH, label: "Eliminazione dati" },
            ".",
          ],
        ],
      },
      {
        id: "faq-promemoria",
        heading: "FAQ — Perché non ricevo i promemoria?",
        paragraphs: [
          [
            "Controlla Impostazioni iOS → Notifiche → Family Plus, poi Altro → Centro di controllo → notifiche di questo dispositivo (switch, categorie e programma), e che eventi/attività/ricorrenze abbiano orari coerenti. In Low Power o Focus iOS può ritardare le notifiche.",
          ],
        ],
      },
      {
        id: "faq-ads",
        heading: "FAQ — Perché vedo annunci?",
        paragraphs: [
          [
            "Family Plus è gratuita e usa AdMob. Gli annunci compaiono sulle schede consentite quando il consenso/SDK lo permettono. Non esistono in questa versione sblocchi a pagamento descritti come “Remove Ads”.",
          ],
        ],
      },
      {
        id: "faq-privacy-choices",
        heading: "FAQ — Come cambio le scelte pubblicitarie?",
        paragraphs: [
          [
            "Se presente, usa Altro → Centro di controllo → La tua privacy per riaprire il modulo Google. Altrimenti usa Impostazioni iOS → Privacy e sicurezza e le opzioni Google disponibili. La voce in-app compare solo quando UMP la richiede.",
          ],
        ],
      },
      {
        id: "faq-account",
        heading: "FAQ — Serve un account Family Plus? Serve un codice invito?",
        paragraphs: [
          [
            "Non c’è una password Family Plus. L’app funziona in locale senza account. Per la sincronizzazione cross-platform puoi accedere con Apple, Google o Email Magic Link e usare un codice invito a 6 caratteri. Il ruolo viewer può vedere i contenuti condivisi, incluso Bilancio, senza modificarli.",
          ],
        ],
      },
      {
        id: "faq-documenti",
        heading: "FAQ — Come gestisco gli allegati dei documenti?",
        paragraphs: [
          [
            "Apri Memoria da Altro, aggiungi o apri un documento e gestisci gli allegati dal flusso dell’app. Conserva copie importanti anche fuori dall’app. Memoria non mostra banner pubblicitari.",
          ],
        ],
      },
    ],
  };
}

function englishDocument(contactEmail: string): CieloStorieLegalDocument {
  return {
    kind: "support",
    locale: "en",
    htmlLang: "en",
    product: "Family Plus",
    eyebrow: "Family Plus",
    title: "Support",
    lead:
      "Help for Family Plus on iPhone (iOS): The Family, 6-character invite code, Supabase sync, Family Home, Shopping, Calendar, Tasks, Family Table, Family Memory, Budget, occasions, reminders and notification schedule, language, and advertising privacy choices.",
    updatedLabel: "Last updated",
    updatedDisplay: "December 26, 2026",
    updatedISO: FAMILYPLUS_SUPPORT_UPDATED_ISO,
    tocLabel: "Contents",
    languageLabel: "Language",
    languageCurrent: "English",
    otherLanguageLabel: "Italiano",
    otherLanguageHref: FAMILYPLUS_SUPPORT_PATH,
    breadcrumbHome: "Home",
    breadcrumbLegal: "Legal",
    breadcrumbCurrent: "Family Plus Support",
    metaTitle: "Family Plus — Support",
    metaDescription:
      "Official Family Plus support: family spaces, 6-character invite code, Supabase sync, organizer modules, reminders, language, and advertising privacy.",
    contactEmail,
    summaryTitle: "Before you write",
    summaryBody:
      "Include app version, iPhone model, iOS version, and steps to reproduce. For privacy and ads, also see the Privacy Policy.",
    sections: [
      {
        id: "contact",
        heading: "Contact",
        paragraphs: [
          [
            "Email: ",
            { href: `mailto:${contactEmail}`, label: contactEmail },
          ],
          [
            "Website: ",
            {
              href: "https://fernandopiras.com",
              label: "fernandopiras.com",
              external: true,
            },
          ],
          ["Suggested subject: Family Plus — support request"],
          ["Typical reply time: within 2 business days."],
          [
            "Legal pages: ",
            { href: FAMILYPLUS_PRIVACY_EN_PATH, label: "Privacy" },
            " · ",
            { href: FAMILYPLUS_TERMS_EN_PATH, label: "Terms" },
            " · ",
            {
              href: FAMILYPLUS_DELETE_DATA_EN_PATH,
              label: "Delete data",
            },
            ".",
          ],
        ],
      },
      {
        id: "getting-started",
        heading: "Getting started",
        paragraphs: [
          [
            "After onboarding (when shown), use Family Home, Calendar, Shopping, Tasks, and More. Under More you will find The Family, Me, Control Center, Family Table, Birthdays & occasions, Family Memory, and Budget. Reminders, language, and privacy choices are under More → Control Center.",
          ],
          [
            "To collaborate, create or join The Family from More → The Family with optional sign-in and a 6-character invite code. Earlier Apple spaces may still require iCloud. Budget works in the active family space: create an account to start, then log transactions.",
          ],
        ],
      },
      {
        id: "family",
        heading: "The Family and invites",
        paragraphs: [
          [
            "The owner creates the space and shares the 6-character invite code. Participants join after optional sign-in with Apple, Google, or Email Magic Link. Earlier Apple spaces may still use iCloud/CKShare.",
          ],
          [
            "Owner, editor, and viewer roles control who can edit. If you cannot edit, you may be a viewer, or the space may be limited or left.",
          ],
        ],
      },
      {
        id: "icloud",
        heading: "Synchronization",
        paragraphs: [
          [
            "Family Plus is local-first: on-device changes save immediately; Supabase sync is eventual and needs network plus a signed-in account. Earlier Apple spaces may still use CloudKit.",
          ],
          [
            "If the network or account is unavailable you will see status messages. The app remains usable locally where possible; sharing may wait.",
          ],
        ],
      },
      {
        id: "modules",
        heading: "Shopping, Calendar, Tasks, Family Table, Family Memory, Budget, occasions",
        paragraphs: [
          [
            "Shopping: lists and items, full-screen shopping mode, clear completed. Calendar and Tasks: events/tasks with detail and create flows. Family Table and Birthdays & occasions: under More. Family Memory: family documents and attachments under More. Budget: under More — income, spending, and goals in one place; it does not sync external bank accounts and does not run receipt OCR. Family Memory and Budget do not show an ad banner.",
          ],
        ],
      },
      {
        id: "reminders",
        heading: "Reminders",
        paragraphs: [
          [
            "Under More → Control Center, open what this device remembers to enable reminders, categories, and the schedule (lead time for timed events/tasks; clock times for untimed events, occasions, and document expiry). System notification permission is required. These preferences stay local on this iPhone: they do not sync with Supabase or CloudKit and are not shared with the family. Reminders are not ads.",
          ],
        ],
      },
      {
        id: "language",
        heading: "Language",
        paragraphs: [
          [
            "Under More → Control Center → Family Plus in your language you can choose Automatic, Italian, or English. App language does not determine advertising consent geography (UMP).",
          ],
        ],
      },
      {
        id: "ads",
        heading: "Advertising and privacy choices",
        paragraphs: [
          [
            "Family Plus is free and shows Google AdMob ads (banners on main operational tabs and, sometimes, frequency-capped interstitials). Onboarding, The Family, Family Memory, Reminders, and Language do not show banners.",
          ],
          [
            "If Google UMP requires a privacy-options entry point, a row appears under More → Control Center → Your privacy to reopen Google’s form. If not required, the row may be hidden. Details: ",
            { href: FAMILYPLUS_PRIVACY_EN_PATH, label: "Privacy Policy" },
            ".",
          ],
        ],
      },
      {
        id: "faq-family",
        heading: "FAQ — Why isn’t my family on another device?",
        paragraphs: [
          [
            "Confirm you are in the same family space, with the same 6-character invite code, a signed-in account, network available, and no sync fault. For a legacy Apple space, also check iCloud. After joining, sync can take a short time.",
          ],
        ],
      },
      {
        id: "faq-invite",
        heading: "FAQ — How do I invite someone?",
        paragraphs: [
          [
            "From More open The Family, create the space, and share the 6-character invite code. The other person enters it on their device after signing in. A legacy Apple space can still use the CKShare flow.",
          ],
        ],
      },
      {
        id: "faq-edit",
        heading: "FAQ — Why can’t I edit a shared family?",
        paragraphs: [
          [
            "You may be a viewer, the space may have been left, or network/account may be unavailable. Check your role in The Family and any status banners.",
          ],
        ],
      },
      {
        id: "faq-leave",
        heading: "FAQ — What happens if I leave a shared family?",
        paragraphs: [
          [
            "Leaving a shared space removes your membership. Data on other participants’ devices is not wiped remotely. A legacy Apple space still follows CloudKit share rules. Full guide: ",
            { href: FAMILYPLUS_DELETE_DATA_EN_PATH, label: "Data deletion" },
            ".",
          ],
        ],
      },
      {
        id: "faq-delete",
        heading: "FAQ — How do I delete Family Plus data?",
        paragraphs: [
          [
            "There is no Family Plus password. In Control Center, “Delete account and all data” erases local data and, if you are signed in, the Supabase account and linked cloud data. Details: ",
            { href: FAMILYPLUS_DELETE_DATA_EN_PATH, label: "Data deletion" },
            ".",
          ],
        ],
      },
      {
        id: "faq-reminders",
        heading: "FAQ — Why aren’t reminders appearing?",
        paragraphs: [
          [
            "Check iOS Settings → Notifications → Family Plus, then More → Control Center → what this device remembers (master switch, categories, and schedule), and that events/tasks/occasions have coherent times. Low Power Mode or Focus may delay notifications.",
          ],
        ],
      },
      {
        id: "faq-ads",
        heading: "FAQ — Why do I see advertisements?",
        paragraphs: [
          [
            "Family Plus is free and uses AdMob. Ads appear on allowed surfaces when consent/SDK allow. This version does not describe a paid “Remove Ads” unlock.",
          ],
        ],
      },
      {
        id: "faq-privacy-choices",
        heading: "FAQ — How do I change advertising privacy choices?",
        paragraphs: [
          [
            "If shown, use More → Control Center → Your privacy to reopen Google’s form. Otherwise use iOS Settings → Privacy & Security and available Google options. The in-app row appears only when UMP requires it.",
          ],
        ],
      },
      {
        id: "faq-account",
        heading: "FAQ — Do I need a Family Plus account? Do I need an invite code?",
        paragraphs: [
          [
            "There is no Family Plus password. The app works locally without an account. Cross-platform sync can use Apple, Google, or Email Magic Link and a 6-character invite code. A viewer can read shared content, including Budget, without editing it.",
          ],
        ],
      },
      {
        id: "faq-documents",
        heading: "FAQ — How do I manage document attachments?",
        paragraphs: [
          [
            "Open Family Memory from More, add or open a document, and manage attachments in the app flow. Keep important copies outside the app. Family Memory does not show ad banners.",
          ],
        ],
      },
    ],
  };
}
