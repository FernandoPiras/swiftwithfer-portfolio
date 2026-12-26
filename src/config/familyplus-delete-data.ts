import type {
  CieloStorieLegalDocument,
  CieloStorieLegalLocale,
} from "@/config/cielostorie-legal-types";
import {
  FAMILYPLUS_DELETE_DATA_EN_PATH,
  FAMILYPLUS_DELETE_DATA_PATH,
  FAMILYPLUS_DELETE_DATA_UPDATED_ISO,
  FAMILYPLUS_PRIVACY_EN_PATH,
  FAMILYPLUS_PRIVACY_PATH,
  FAMILYPLUS_SUPPORT_EN_PATH,
  FAMILYPLUS_SUPPORT_PATH,
  FAMILYPLUS_TERMS_EN_PATH,
  FAMILYPLUS_TERMS_PATH,
} from "@/config/familyplus-legal-paths";

export {
  FAMILYPLUS_DELETE_DATA_EN_PATH,
  FAMILYPLUS_DELETE_DATA_PATH,
  FAMILYPLUS_DELETE_DATA_UPDATED_ISO,
} from "@/config/familyplus-legal-paths";

export function getFamilyPlusDeleteDataDocument(
  locale: CieloStorieLegalLocale,
  contactEmail: string,
): CieloStorieLegalDocument {
  return locale === "en"
    ? englishDocument(contactEmail)
    : italianDocument(contactEmail);
}

function italianDocument(contactEmail: string): CieloStorieLegalDocument {
  return {
    kind: "delete-data",
    locale: "it",
    htmlLang: "it",
    product: "Family Plus",
    eyebrow: "Family Plus",
    title: "Eliminazione dati",
    lead:
      "Family Plus non usa una password gestita da noi. Questa pagina spiega «Elimina account e tutti i dati»: dall’app, dopo una doppia conferma, puoi cancellare i dati locali e, se hai un account Supabase, anche l’account e i relativi dati cloud. Puoi anche scrivere al supporto.",
    updatedLabel: "Ultimo aggiornamento",
    updatedDisplay: "26 dicembre 2026",
    updatedISO: FAMILYPLUS_DELETE_DATA_UPDATED_ISO,
    tocLabel: "Indice",
    languageLabel: "Lingua",
    languageCurrent: "Italiano",
    otherLanguageLabel: "English",
    otherLanguageHref: FAMILYPLUS_DELETE_DATA_EN_PATH,
    breadcrumbHome: "Home",
    breadcrumbLegal: "Legal",
    breadcrumbCurrent: "Eliminazione dati Family Plus",
    metaTitle: "Family Plus — Eliminazione dati",
    metaDescription:
      "Come eliminare da Family Plus i dati locali e l’eventuale account Supabase con i relativi dati cloud, direttamente dall’app o tramite il supporto.",
    contactEmail,
    summaryTitle: "In sintesi",
    summaryBody:
      "In Centro di controllo, e nella sezione account di La Famiglia, «Elimina account e tutti i dati» cancella i dati locali e, se sei connesso, l’account Supabase e i dati cloud collegati. La stessa richiesta si può fare al supporto. Se eri l’unico owner, viene rimosso anche lo spazio famiglia condiviso.",
    sections: [
      {
        id: "nessun-account",
        heading: "1. Account opzionale e dati locali",
        paragraphs: [
          [
            "L’uso quotidiano non richiede un account. La sincronizzazione cross-platform, se la attivi, usa un accesso opzionale con Sign in with Apple, Google o Email Magic Link tramite Supabase. Non creiamo una password Family Plus.",
          ],
          [
            "In Altro → Centro di controllo, e nella sezione account di La Famiglia, «Elimina account e tutti i dati» richiede una doppia conferma. Senza account, elimina i dati locali SwiftData di questo dispositivo. Con una sessione attiva, elimina anche l’account Supabase, la partecipazione allo spazio, i record privati di Bilancio e, se eri l’unico owner, lo spazio famiglia e i record condivisi. Puoi chiedere la stessa eliminazione scrivendo a ",
            { href: `mailto:${contactEmail}`, label: contactEmail },
            ".",
          ],
        ],
      },
      {
        id: "cosa-e-locale",
        heading: "2. Cosa resta sul dispositivo",
        paragraphs: [
          [
            "Sul dispositivo Family Plus conserva in locale (SwiftData e file di allegato, più preferenze) contenuti come liste della Spesa, Attività, eventi di Calendario, elementi di Tavola, ricorrenze, documenti in Memoria, dati di Bilancio (conti, operazioni, budget, obiettivi, allegati), membri della Famiglia e cronologia uscite Spesa, oltre a preferenze (lingua, onboarding, limiti di frequenza annunci, e programma dei promemoria su questo dispositivo).",
          ],
          [
            "Disinstallare Family Plus rimuove i dati dell’app da quel dispositivo, inclusi i dati locali di Bilancio. Non cancella automaticamente i contenuti già presenti nello spazio famiglia condiviso di altre persone.",
          ],
        ],
        bullets: [
          ["Disinstallazione = wipe locale su quel dispositivo."],
          [
            "Lo spazio famiglia su Supabase può restare attivo per gli altri owner e partecipanti. Per uno spazio Apple legacy può restare attivo anche iCloud/CloudKit.",
          ],
          [
            "In Bilancio puoi eliminare singoli elementi (conti, budget, obiettivi, allegati) o annullare operazioni; non esiste un pulsante «elimina tutto Bilancio».",
          ],
        ],
      },
      {
        id: "icloud",
        heading: "3. Spazio famiglia, Supabase e CloudKit legacy",
        paragraphs: [
          [
            "Quando attivi la sincronizzazione, i contenuti dello spazio famiglia possono restare nel progetto Supabase, inclusi i record condivisi e i dati di Bilancio con visibilità condivisa. «Elimina account e tutti i dati» cancella l’account collegato e, se eri l’unico owner, lo spazio condiviso. Se restano altri owner, lo spazio e i contenuti degli altri membri possono restare.",
          ],
          [
            "Gli spazi Apple precedenti possono ancora sincronizzarsi nel container iCloud iCloud.app.familyplus.FamilyPlus. Per quei record legacy valgono le regole Apple; non promettiamo una cancellazione remota completa dei dati CloudKit condivisi di altre persone.",
          ],
        ],
      },
      {
        id: "lasciare",
        heading: "4. Lasciare uno spazio famiglia (partecipante)",
        paragraphs: [
          [
            "Se sei un partecipante e non l’unico owner, in Altro → La Famiglia puoi lasciare lo spazio famiglia. L’app rimuove la tua partecipazione su Supabase e, se l’operazione riesce, elimina molti dati di quella famiglia da questo dispositivo. Per uno spazio Apple legacy tenta anche l’uscita dalla share CloudKit.",
          ],
          [
            "Alcuni dati locali di Bilancio possono restare sul dispositivo dopo aver lasciato lo spazio famiglia. Per rimuoverli da questo iPhone puoi eliminarli nell’app oppure disinstallare Family Plus.",
          ],
          [
            "Se l’uscita dallo spazio fallisce, i dati locali restano per evitare di perdere contenuti senza aver completato l’uscita.",
          ],
          [
            "Lasciare lo spazio non elimina lo spazio degli altri owner né i dati sugli altri dispositivi.",
          ],
        ],
      },
      {
        id: "organizzatore",
        heading: "5. Owner dello spazio",
        paragraphs: [
          [
            "L’owner gestisce il codice invito a 6 caratteri e i ruoli. Se sei l’unico owner, «Elimina account e tutti i dati» rimuove anche lo spazio famiglia condiviso. Se restano altri owner, lo spazio continua per loro.",
          ],
          [
            "Per uno spazio Apple legacy puoi usare anche i controlli di condivisione iCloud/CKShare. Per chiudere la collaborazione, fai lasciare lo spazio agli altri partecipanti oppure elimina l’account se sei l’unico owner.",
          ],
        ],
      },
      {
        id: "documenti",
        heading: "6. Documenti e allegati",
        paragraphs: [
          [
            "Gli allegati (Memoria e Bilancio) possono essere salvati in locale e, quando la sincronizzazione è attiva, nel bucket privato Supabase family-attachments. Gli spazi Apple legacy possono ancora usare asset CloudKit. Eliminare un documento o un allegato nell’app rimuove i relativi dati locali e richiede la sync per aggiornare gli altri dispositivi. Lasciare lo spazio o disinstallare elimina gli allegati locali di quel dispositivo, con i limiti descritti sopra per Bilancio dopo l’uscita.",
          ],
        ],
      },
      {
        id: "notifiche",
        heading: "7. Notifiche",
        paragraphs: [
          [
            "I promemoria (incluse le preferenze del programma) e le notifiche di attività collaborativa sono gestiti sul dispositivo. Disinstallare l’app o revocare i permessi di notifica interrompe queste notifiche locali. Le preferenze del programma non sono sincronizzate con Supabase. Per gli spazi Apple legacy, le sottoscrizioni silent possono ancora dipendere da iCloud/Apple.",
          ],
        ],
      },
      {
        id: "pubblicita",
        heading: "8. Pubblicità e scelte privacy",
        paragraphs: [
          [
            "Google AdMob e UMP possono conservare stato di consenso e identificatori tecnici secondo le regole Google. Disinstallare l’app rimuove lo stato locale; non equivale a cancellare tutti i trattamenti Google su altri servizi. Dove UMP lo richiede, in Altro → Centro di controllo → La tua privacy puoi riaprire le privacy options di Google. Vedi anche ",
            { href: FAMILYPLUS_PRIVACY_PATH, label: "Informativa sulla privacy" },
            ".",
          ],
        ],
      },
      {
        id: "passi",
        heading: "9. Passi consigliati",
        bullets: [
          [
            "Tutti: Altro → Centro di controllo → «Elimina account e tutti i dati», con doppia conferma. Lo stesso pulsante è nella sezione account di La Famiglia.",
          ],
          [
            "In alternativa, scrivi al supporto. Se usi ancora uno spazio Apple legacy, gestisci anche la share iCloud con i controlli Apple.",
          ],
          [
            "Tutti: Impostazioni iOS → Family Plus (o Notifiche) per revocare permessi; gestisci limiti pubblicitari in Privacy e sicurezza.",
          ],
        ],
      },
      {
        id: "contatti",
        heading: "10. Contatti",
        paragraphs: [
          [
            "Domande su questa guida: ",
            { href: `mailto:${contactEmail}`, label: contactEmail },
            ". Indica versione app, dispositivo e se sei owner, editor o viewer. Non possiamo cancellare da remoto i dati cloud di altri partecipanti, né i record iCloud di terzi su uno spazio legacy.",
          ],
          [
            "Altri documenti: ",
            { href: FAMILYPLUS_PRIVACY_PATH, label: "Privacy" },
            " · ",
            { href: FAMILYPLUS_TERMS_PATH, label: "Termini" },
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
    kind: "delete-data",
    locale: "en",
    htmlLang: "en",
    product: "Family Plus",
    eyebrow: "Family Plus",
    title: "Data deletion",
    lead:
      "Family Plus does not use a password we manage. This page explains “Delete account and all data”: in the app, after a double confirmation, you can erase local data and, if you have a Supabase account, that account and its cloud data. You can also contact support.",
    updatedLabel: "Last updated",
    updatedDisplay: "December 26, 2026",
    updatedISO: FAMILYPLUS_DELETE_DATA_UPDATED_ISO,
    tocLabel: "Contents",
    languageLabel: "Language",
    languageCurrent: "English",
    otherLanguageLabel: "Italiano",
    otherLanguageHref: FAMILYPLUS_DELETE_DATA_PATH,
    breadcrumbHome: "Home",
    breadcrumbLegal: "Legal",
    breadcrumbCurrent: "Family Plus data deletion",
    metaTitle: "Family Plus — Data deletion",
    metaDescription:
      "How to delete Family Plus local data and any Supabase account with its cloud data, in the app or by contacting support.",
    contactEmail,
    summaryTitle: "At a glance",
    summaryBody:
      "In Control Center, and in the account section of The Family, “Delete account and all data” erases local data and, if you are signed in, the Supabase account and linked cloud data. You can make the same request to support. If you were the only owner, the shared family space is removed too.",
    sections: [
      {
        id: "no-account",
        heading: "1. Optional account and local data",
        paragraphs: [
          [
            "Daily use does not require an account. Cross-platform sync, if you turn it on, uses optional Sign in with Apple, Google, or Email Magic Link through Supabase. We do not create a Family Plus password.",
          ],
          [
            "In More → Control Center, and in the account section of The Family, “Delete account and all data” asks for a double confirmation. Without an account, it deletes this device’s local SwiftData. With an active session, it also deletes the Supabase account, family membership, private Budget records and, if you were the only owner, the family space and shared records. You can request the same deletion by writing to ",
            { href: `mailto:${contactEmail}`, label: contactEmail },
            ".",
          ],
        ],
      },
      {
        id: "local",
        heading: "2. What stays on the device",
        paragraphs: [
          [
            "On device, Family Plus stores family content locally (SwiftData and attachment files, plus preferences): Shopping lists, Tasks, Calendar events, Family Table items, occasions, Family Memory documents, Budget data (accounts, transactions, budgets, goals, attachments), The Family members, shopping-trip history, and preferences such as language, onboarding, ad frequency limits, and the reminder schedule on this device.",
          ],
          [
            "Uninstalling Family Plus removes the app’s data from that device, including local Budget data. It does not automatically erase content already present in other people’s shared family space.",
          ],
        ],
        bullets: [
          ["Uninstall = local wipe on that device."],
          [
            "The Supabase family space may remain for other owners and participants. A legacy Apple space may also remain in iCloud/CloudKit.",
          ],
          [
            "In Budget you can delete individual items (accounts, budgets, goals, attachments) or cancel transactions; there is no “delete all Budget” button.",
          ],
        ],
      },
      {
        id: "icloud",
        heading: "3. Family space, Supabase, and legacy CloudKit",
        paragraphs: [
          [
            "When sync is on, family-space content may remain in the Supabase project, including shared records and Budget data marked shared. “Delete account and all data” deletes the signed-in account and, if you were the only owner, the shared space. If other owners remain, the space and other members’ content may stay.",
          ],
          [
            "Earlier Apple spaces may still sync in the iCloud container iCloud.app.familyplus.FamilyPlus. Those legacy records follow Apple’s rules; we do not promise complete remote erasure of other people’s shared CloudKit data.",
          ],
        ],
      },
      {
        id: "leave",
        heading: "4. Leaving a family space (participant)",
        paragraphs: [
          [
            "If you are a participant and not the only owner, More → The Family lets you leave the family space. The app removes your Supabase membership and, if that succeeds, deletes much of that family’s data from this device. A legacy Apple space also attempts to leave the CloudKit share.",
          ],
          [
            "Some local Budget data may remain on the device after leaving the family space. To remove it from this iPhone, delete it in-app or uninstall Family Plus.",
          ],
          [
            "If leaving the space fails, local data is preserved so you do not lose content without completing the leave.",
          ],
          [
            "Leaving does not delete the other owners’ space or data on other devices.",
          ],
        ],
      },
      {
        id: "organizer",
        heading: "5. Family space owner",
        paragraphs: [
          [
            "The owner manages the 6-character invite code and roles. If you are the only owner, “Delete account and all data” also removes the shared family space. If other owners remain, the space continues for them.",
          ],
          [
            "A legacy Apple space can also use iCloud/CKShare controls. To end collaboration, have other participants leave, or delete the account if you are the only owner.",
          ],
        ],
      },
      {
        id: "documents",
        heading: "6. Documents and attachments",
        paragraphs: [
          [
            "Attachments (Family Memory and Budget) may be stored locally and, when sync is on, in the private Supabase family-attachments bucket. Legacy Apple spaces may still use CloudKit assets. Deleting a document or attachment in-app removes local data and relies on sync to update other devices. Leaving the space or uninstalling removes local attachments on that device, with the Budget leave limits described above.",
          ],
        ],
      },
      {
        id: "notifications",
        heading: "7. Notifications",
        paragraphs: [
          [
            "Reminders (including schedule preferences) and collaborative activity alerts are handled on device. Uninstalling or revoking notification permission stops those local notifications. Schedule preferences are not synced with Supabase. For legacy Apple spaces, silent sync subscriptions may still depend on iCloud/Apple.",
          ],
        ],
      },
      {
        id: "ads",
        heading: "8. Advertising and privacy choices",
        paragraphs: [
          [
            "Google AdMob and UMP may keep consent state and technical identifiers under Google’s rules. Uninstalling clears local state; it is not a full erasure of Google processing elsewhere. Where UMP requires it, More → Control Center → Your privacy may offer Google’s privacy options. See also the ",
            { href: FAMILYPLUS_PRIVACY_EN_PATH, label: "Privacy Policy" },
            ".",
          ],
        ],
      },
      {
        id: "steps",
        heading: "9. Suggested steps",
        bullets: [
          [
            "Everyone: More → Control Center → “Delete account and all data”, with a double confirmation. The same button is in the account section of The Family.",
          ],
          [
            "Alternatively, contact support. If you still use a legacy Apple space, also manage the iCloud share with Apple controls.",
          ],
          [
            "Everyone: iOS Settings → Family Plus (or Notifications) to revoke permissions; manage ad/tracking limits under Privacy & Security.",
          ],
        ],
      },
      {
        id: "contact",
        heading: "10. Contact",
        paragraphs: [
          [
            "Questions about this guide: ",
            { href: `mailto:${contactEmail}`, label: contactEmail },
            ". Include app version, device, and whether you are owner, editor, or viewer. We cannot remotely delete other participants’ cloud data, or third parties’ iCloud records on a legacy space.",
          ],
          [
            "Other documents: ",
            { href: FAMILYPLUS_PRIVACY_EN_PATH, label: "Privacy" },
            " · ",
            { href: FAMILYPLUS_TERMS_EN_PATH, label: "Terms" },
            " · ",
            { href: FAMILYPLUS_SUPPORT_EN_PATH, label: "Support" },
            ".",
          ],
        ],
      },
    ],
  };
}
