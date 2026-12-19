export const PREVENTIVO_GENERATOR_PATH =
  "/strumenti/generatore-preventivo-pdf" as const;

export const PREVENTIVO_GENERATOR_ALIAS_PATH =
  "/apps/preventivorapido/generatore" as const;

export const preventivoGeneratorSeo = {
  title:
    "Generatore Preventivo PDF Gratis & Calcolo Forfettario | PreventivoRapido",
  description:
    "Crea un preventivo PDF gratis, senza registrazione. Calcola Regime Forfettario, marca da bollo da 2,00 € oltre 77,47 € e ritenuta d'acconto 20%. Poi passa a PreventivoRapido PRO su iOS.",
  keywords: [
    "generatore preventivo PDF gratis",
    "preventivo PDF",
    "calcolo regime forfettario",
    "marca da bollo 2 euro",
    "imposta di bollo 77,47",
    "ritenuta d'acconto 20%",
    "PreventivoRapido PRO",
    "preventivo artigiani",
  ],
} as const;

export const preventivoGeneratorFaq = [
  {
    question: "Il generatore di preventivi PDF è davvero gratis?",
    answer:
      "Sì. Puoi compilare mittente, cliente e righe, vedere i totali e scaricare il PDF dal browser, senza account e senza inviare i dati a un server. PreventivoRapido PRO per iOS resta l'app per lavorare ogni giorno: 2 preventivi completi gratis, poi piano Pro.",
  },
  {
    question: "Come funziona il calcolo in Regime Forfettario?",
    answer:
      "Con il toggle Regime Forfettario l'IVA delle righe va a 0%. Il documento mostra la dicitura dell'art. 1, commi da 54 a 89, della Legge n. 190/2014. Il calcolo è un supporto operativo: verifica aliquote, regime e diciture con il commercialista prima di inviare il preventivo al cliente.",
  },
  {
    question: "Quando si applica la marca da bollo da 2,00 €?",
    answer:
      "In questo strumento, se attivi il Regime Forfettario e l'imponibile supera 77,47 €, viene aggiunta automaticamente l'imposta di bollo virtuale di 2,00 €. La soglia e l'importo seguono la prassi più comune sui documenti forfettari; conferma sempre l'obbligo sul tuo caso.",
  },
  {
    question: "Come si calcola la ritenuta d'acconto del 20%?",
    answer:
      "Con il toggle Ritenuta d'acconto 20%, lo strumento calcola il 20% dell'imponibile e mostra il netto a pagare (totale documento meno ritenuta). In Regime Forfettario la ritenuta resta disattivata, perché in quel regime di regola non si applica. Non sostituisce il parere del consulente fiscale.",
  },
  {
    question: "Il PDF generato vale come fattura elettronica o invio SDI?",
    answer:
      "No. Il file è un preventivo PDF di lavoro, creato sul tuo dispositivo. Non è una fattura elettronica e non viene inviato al Sistema di Interscambio. Per il flusso quotidiano su iPhone — WhatsApp, firma cliente, listino e e-fattura — usa PreventivoRapido PRO.",
  },
  {
    question: "I dati del preventivo vengono salvati online?",
    answer:
      "No. Il generatore è solo lato client: i dati restano nel browser finché usi la pagina e non vengono caricati su fernandopiras.com. Per rubrica, listino e archivio sul dispositivo c'è l'app iOS PreventivoRapido PRO.",
  },
] as const;
