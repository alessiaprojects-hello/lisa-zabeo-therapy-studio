import bambiniImg from "@/assets/percorso-bambini.jpg";
import adolescentiImg from "@/assets/percorso-adolescenti.jpg";
import adultiImg from "@/assets/percorso-adulti.jpg";
import famiglieImg from "@/assets/percorso-famiglie.jpg";
import trevisoImg from "@/assets/studio-treviso.jpg";
import onlineImg from "@/assets/studio-online.jpg";
import heroImg from "@/assets/hero-studio.jpg";

export type SectionKey = "gli-studi" | "percorsi" | "come-lavoro" | "primo-colloquio";

export type ContentBlock = { title: string; text: string };

export type SubPage = {
  slug: string;
  menuLabel: string;
  /** One line shown in the dropdown and in cards. */
  short: string;
  eyebrow: string;
  title: string;
  lead: string;
  seoDescription: string;
  image?: string;
  blocks: ContentBlock[];
  list?: { title: string; items: string[] };
  faq?: { q: string; a: string }[];
};

export type Section = {
  key: SectionKey;
  label: string;
  path: `/${SectionKey}`;
  eyebrow: string;
  title: string;
  lead: string;
  seoDescription: string;
  image?: string;
  pages: SubPage[];
};

export const SECTIONS: Section[] = [
  {
    key: "gli-studi",
    label: "Gli studi",
    path: "/gli-studi",
    eyebrow: "Gli studi",
    title: "Uno spazio raccolto, in presenza o a distanza",
    lead: "Ricevo nello studio di Treviso, in centro, e offro colloqui online per chi vive lontano o preferisce incontrarsi da casa.",
    seoDescription:
      "Lo studio della Dott.ssa Lisa Zabeo a Treviso, in Via Galleria Rialto 13, e i colloqui psicologici online.",
    image: heroImg,
    pages: [
      {
        slug: "treviso",
        menuLabel: "Studio di Treviso",
        short: "Via Galleria Rialto 13, nel centro storico",
        eyebrow: "Gli studi · Treviso",
        title: "Lo studio di Treviso",
        lead: "Uno spazio luminoso e riservato nel cuore della città, pensato perché ci si possa sentire a proprio agio fin dal primo incontro.",
        seoDescription:
          "Studio di psicologia e psicoterapia a Treviso, Via Galleria Rialto 13. Colloqui per bambini, adolescenti, adulti e famiglie.",
        image: trevisoImg,
        blocks: [
          {
            title: "Dove si trova",
            text: "Lo studio è in Via Galleria Rialto 13, nel centro storico di Treviso, facilmente raggiungibile a piedi dalle principali vie del centro.",
          },
          {
            title: "Un ambiente accogliente",
            text: "La stanza è arredata per favorire calma e riservatezza: luce naturale, sedute comode e un angolo dedicato ai più piccoli, con materiali per il gioco e il disegno.",
          },
          {
            title: "Come arrivare",
            text: "Nelle vicinanze si trovano parcheggi pubblici e fermate dei mezzi urbani. Se è la prima volta, al momento della conferma dell'appuntamento riceverai tutte le indicazioni utili.",
          },
        ],
      },
      {
        slug: "online",
        menuLabel: "Colloqui online",
        short: "In videochiamata, da dove ti trovi",
        eyebrow: "Gli studi · Online",
        title: "Colloqui online",
        lead: "La terapia a distanza mantiene la stessa cura e la stessa riservatezza dell'incontro in studio, con la flessibilità di potersi collegare da casa.",
        seoDescription:
          "Colloqui psicologici e psicoterapia online con la Dott.ssa Lisa Zabeo: come funzionano e cosa serve.",
        image: onlineImg,
        blocks: [
          {
            title: "Per chi è indicato",
            text: "È una possibilità utile per chi vive lontano da Treviso, ha orari difficili da conciliare, si trova temporaneamente all'estero o preferisce iniziare da un ambiente familiare.",
          },
          {
            title: "Come funziona",
            text: "Ci si incontra in videochiamata su una piattaforma sicura. Basta un dispositivo con fotocamera, una connessione stabile e uno spazio tranquillo in cui non essere disturbati.",
          },
          {
            title: "Riservatezza",
            text: "Il segreto professionale e la tutela dei dati valgono esattamente come in studio. Insieme si valuta se e quando il colloquio online è la modalità più adatta.",
          },
        ],
        list: {
          title: "Cosa ti serve",
          items: [
            "Computer, tablet o smartphone con fotocamera",
            "Connessione internet stabile",
            "Una stanza tranquilla e riservata",
            "Auricolari, se vuoi più privacy",
          ],
        },
      },
    ],
  },
  {
    key: "percorsi",
    label: "Percorsi",
    path: "/percorsi",
    eyebrow: "Percorsi",
    title: "Un percorso pensato per ogni fase della vita",
    lead: "Ogni età porta con sé domande e fatiche diverse. Il lavoro psicologico si adatta alla persona, al suo momento e alle sue relazioni.",
    seoDescription:
      "Percorsi di sostegno psicologico e psicoterapia per bambini, adolescenti, adulti e famiglie a Treviso e online.",
    pages: [
      {
        slug: "bambini",
        menuLabel: "Bambini",
        short: "Emozioni, comportamento, crescita",
        eyebrow: "Percorsi · Bambini",
        title: "Bambini",
        lead: "I bambini spesso comunicano il loro disagio attraverso il corpo, il gioco o il comportamento. Il percorso aiuta a dare un nome a ciò che stanno vivendo, coinvolgendo sempre i genitori.",
        seoDescription:
          "Sostegno psicologico per bambini a Treviso: emozioni, ansie, difficoltà di comportamento, cambiamenti familiari.",
        image: bambiniImg,
        blocks: [
          {
            title: "Il ruolo dei genitori",
            text: "Il primo incontro avviene con i genitori, per raccogliere la storia del bambino e capire insieme le preoccupazioni. I genitori restano parte attiva del percorso, con momenti di confronto dedicati.",
          },
          {
            title: "Il gioco come linguaggio",
            text: "Con i più piccoli si lavora attraverso il gioco, il disegno e le storie: strumenti che permettono di esprimere emozioni difficili da dire a parole.",
          },
        ],
        list: {
          title: "Di cosa possiamo occuparci",
          items: [
            "Paure, ansie e difficoltà nel sonno",
            "Rabbia, capricci intensi e regole",
            "Difficoltà a scuola o con i compagni",
            "Separazioni, lutti, arrivo di un fratellino",
            "Timidezza e fatica a esprimere le emozioni",
          ],
        },
      },
      {
        slug: "adolescenti",
        menuLabel: "Adolescenti",
        short: "Identità, relazioni, scuola",
        eyebrow: "Percorsi · Adolescenti",
        title: "Adolescenti",
        lead: "L'adolescenza è un tempo di grandi trasformazioni. Avere uno spazio proprio, riservato e non giudicante, può aiutare a orientarsi tra cambiamenti, emozioni e relazioni.",
        seoDescription:
          "Psicologa per adolescenti a Treviso: ansia, autostima, relazioni, scuola, rapporto con il corpo.",
        image: adolescentiImg,
        blocks: [
          {
            title: "Uno spazio tutto suo",
            text: "Il ragazzo o la ragazza viene accolto con i propri tempi. Quanto emerge nei colloqui resta riservato, nel rispetto delle norme deontologiche e del ruolo dei genitori.",
          },
          {
            title: "E i genitori?",
            text: "Per i minorenni è necessario il consenso di entrambi i genitori. Se utile, si prevedono incontri dedicati per sostenere anche loro in questa fase.",
          },
        ],
        list: {
          title: "Di cosa possiamo occuparci",
          items: [
            "Ansia, attacchi di panico, tristezza",
            "Autostima e rapporto con il corpo",
            "Difficoltà scolastiche e di motivazione",
            "Relazioni con amici, partner e famiglia",
            "Uso eccessivo di social e dispositivi",
          ],
        },
      },
      {
        slug: "adulti",
        menuLabel: "Adulti",
        short: "Ansia, cambiamenti, benessere",
        eyebrow: "Percorsi · Adulti",
        title: "Adulti",
        lead: "A volte si attraversa un momento difficile, altre volte si sente il bisogno di capirsi meglio. Il percorso individuale è uno spazio per fermarsi, ascoltarsi e ritrovare direzione.",
        seoDescription:
          "Psicoterapia per adulti a Treviso e online: ansia, stress, umore, relazioni, momenti di cambiamento.",
        image: adultiImg,
        blocks: [
          {
            title: "Sostegno o psicoterapia",
            text: "In base ai bisogni si può costruire un percorso di sostegno più breve, focalizzato su un momento specifico, oppure un lavoro psicoterapeutico più approfondito.",
          },
          {
            title: "Al tuo ritmo",
            text: "Obiettivi, frequenza e durata degli incontri si definiscono insieme e si rivedono nel tempo, così che il percorso resti sempre aderente a ciò di cui hai bisogno.",
          },
        ],
        list: {
          title: "Di cosa possiamo occuparci",
          items: [
            "Ansia, stress e attacchi di panico",
            "Umore basso e perdita di motivazione",
            "Difficoltà relazionali e di coppia",
            "Lutti, separazioni, cambiamenti di vita",
            "Genitorialità e conciliazione",
          ],
        },
      },
      {
        slug: "famiglie",
        menuLabel: "Famiglie",
        short: "Genitorialità e relazioni familiari",
        eyebrow: "Percorsi · Famiglie",
        title: "Famiglie",
        lead: "Quando in famiglia qualcosa si incrina, ne risentono tutti. Gli incontri familiari aiutano a ritrovare un modo di comunicare in cui ciascuno si senta ascoltato.",
        seoDescription:
          "Sostegno alla genitorialità e alle famiglie a Treviso: comunicazione, conflitti, separazioni, fasi di passaggio.",
        image: famiglieImg,
        blocks: [
          {
            title: "Sostegno alla genitorialità",
            text: "Uno spazio per i genitori, insieme o singolarmente, per riflettere sul proprio ruolo, sulle difficoltà educative e sulle emozioni che crescere un figlio comporta.",
          },
          {
            title: "Incontri con la famiglia",
            text: "Quando è utile, si incontrano più membri della famiglia insieme, per osservare le dinamiche e costruire modalità di relazione più serene.",
          },
        ],
        list: {
          title: "Di cosa possiamo occuparci",
          items: [
            "Conflitti e difficoltà di comunicazione",
            "Separazione e riorganizzazione familiare",
            "Fasi di passaggio: nascite, adolescenza, uscita di casa",
            "Malattia o lutto in famiglia",
          ],
        },
      },
    ],
  },
  {
    key: "come-lavoro",
    label: "Come lavoro",
    path: "/come-lavoro",
    eyebrow: "Come lavoro",
    title: "Ascolto, rispetto e un metodo chiaro",
    lead: "Ogni percorso nasce da un incontro tra due persone. Credo in una relazione terapeutica autentica, in obiettivi condivisi e in tempi rispettosi di chi ho davanti.",
    seoDescription:
      "Come lavora la Dott.ssa Lisa Zabeo, psicologa e psicoterapeuta a Treviso: chi è, approccio e fasi del percorso.",
    pages: [
      {
        slug: "chi-sono",
        menuLabel: "Chi sono",
        short: "Formazione e percorso professionale",
        eyebrow: "Come lavoro · Chi sono",
        title: "Chi sono",
        lead: "Sono Lisa Zabeo, psicologa e psicoterapeuta, iscritta all'Ordine degli Psicologi del Veneto. Accompagno bambini, ragazzi, adulti e famiglie nei momenti di difficoltà e di cambiamento.",
        seoDescription:
          "Dott.ssa Lisa Zabeo, psicologa e psicoterapeuta a Treviso, iscritta all'Ordine degli Psicologi del Veneto n. 12137.",
        blocks: [
          {
            title: "La mia formazione",
            text: "Dopo la laurea in Psicologia ho conseguito la specializzazione in psicoterapia, continuando nel tempo ad aggiornarmi attraverso corsi, supervisioni e formazione continua.",
          },
          {
            title: "Perché faccio questo lavoro",
            text: "Credo che ognuno abbia dentro di sé le risorse per stare meglio, e che a volte serva solo uno spazio sicuro per ritrovarle. Il mio compito è offrire quello spazio, con competenza e calore.",
          },
        ],
      },
      {
        slug: "approccio",
        menuLabel: "Il mio approccio",
        short: "Relazione, ascolto, obiettivi condivisi",
        eyebrow: "Come lavoro · Approccio",
        title: "Il mio approccio",
        lead: "Al centro c'è la persona, con la sua storia e le sue relazioni. Il lavoro si costruisce insieme, passo dopo passo, adattando strumenti e tempi a ciò che emerge.",
        seoDescription:
          "L'approccio terapeutico della Dott.ssa Lisa Zabeo: relazione, ascolto, obiettivi condivisi e riservatezza.",
        blocks: [
          {
            title: "La relazione prima di tutto",
            text: "Un clima di fiducia e di non giudizio è la base di ogni cambiamento. Per questo dedico tempo a conoscerti e a capire cosa ti ha portato qui.",
          },
          {
            title: "Obiettivi chiari",
            text: "Fin dai primi incontri definiamo insieme cosa desideri cambiare, e verifichiamo periodicamente come sta andando il percorso.",
          },
          {
            title: "Riservatezza",
            text: "Tutto ciò che viene condiviso è protetto dal segreto professionale, secondo il Codice Deontologico degli Psicologi italiani.",
          },
        ],
      },
      {
        slug: "fasi",
        menuLabel: "Le fasi del percorso",
        short: "Dal primo incontro alla conclusione",
        eyebrow: "Come lavoro · Le fasi",
        title: "Le fasi del percorso",
        lead: "Sapere come si svolge un percorso psicologico aiuta a viverlo con più serenità. Ecco, in breve, come si articola.",
        seoDescription:
          "Le fasi di un percorso psicologico: primo colloquio, valutazione, percorso condiviso e conclusione.",
        blocks: [
          {
            title: "1 · Primo colloquio",
            text: "Un incontro per conoscerci, raccontare cosa ti porta e capire insieme se e come posso esserti d'aiuto.",
          },
          {
            title: "2 · Valutazione",
            text: "Nei primi incontri approfondiamo la situazione e definiamo obiettivi, frequenza e modalità del lavoro.",
          },
          {
            title: "3 · Il percorso",
            text: "Gli incontri, di solito settimanali o quindicinali, sono lo spazio in cui si lavora sugli obiettivi concordati.",
          },
          {
            title: "4 · Conclusione",
            text: "Il termine del percorso si concorda insieme, quando gli obiettivi sono raggiunti. Restano possibili incontri di follow-up.",
          },
        ],
      },
    ],
  },
  {
    key: "primo-colloquio",
    label: "Primo colloquio",
    path: "/primo-colloquio",
    eyebrow: "Primo colloquio",
    title: "Fare il primo passo",
    lead: "Chiedere aiuto è già un gesto di cura verso di sé. Il primo colloquio è un incontro conoscitivo, senza impegno a proseguire.",
    seoDescription:
      "Come richiedere un primo colloquio con la Dott.ssa Lisa Zabeo a Treviso o online: cosa aspettarsi e domande frequenti.",
    pages: [
      {
        slug: "cosa-aspettarsi",
        menuLabel: "Cosa aspettarsi",
        short: "Come si svolge il primo incontro",
        eyebrow: "Primo colloquio · Cosa aspettarsi",
        title: "Cosa aspettarsi dal primo colloquio",
        lead: "È normale sentirsi un po' in ansia prima del primo incontro. Sapere come si svolge può aiutare ad arrivare più tranquilli.",
        seoDescription:
          "Come si svolge il primo colloquio psicologico: durata, contenuti, consenso informato e privacy.",
        blocks: [
          {
            title: "Uno spazio per raccontarsi",
            text: "Potrai parlare liberamente di ciò che ti ha portato a chiedere aiuto, con i tuoi tempi. Non ci sono risposte giuste o sbagliate.",
          },
          {
            title: "Conoscersi",
            text: "Ti spiegherò come lavoro e potrai farmi tutte le domande che desideri. È importante che anche tu possa valutare se ti senti a tuo agio.",
          },
          {
            title: "Consenso e privacy",
            text: "Prima di iniziare firmerai il consenso informato e l'informativa sul trattamento dei dati personali, come previsto dalla normativa.",
          },
        ],
      },
      {
        slug: "domande-frequenti",
        menuLabel: "Domande frequenti",
        short: "Durata, costi, privacy e altro",
        eyebrow: "Primo colloquio · FAQ",
        title: "Domande frequenti",
        lead: "Alcune risposte alle domande che vengono poste più spesso. Per qualsiasi altro dubbio, puoi scrivermi.",
        seoDescription:
          "Domande frequenti sul primo colloquio psicologico: durata, costi, minori, colloqui online e detrazioni.",
        blocks: [],
        faq: [
          {
            q: "Quanto dura un colloquio?",
            a: "Un colloquio individuale dura in genere 50 minuti. Gli incontri di coppia o familiari possono richiedere un tempo leggermente più lungo.",
          },
          {
            q: "Ogni quanto ci si incontra?",
            a: "Di solito una volta alla settimana o ogni due settimane. La frequenza si concorda insieme in base agli obiettivi e alle esigenze.",
          },
          {
            q: "Serve la prescrizione del medico?",
            a: "No, non è necessaria alcuna prescrizione: puoi contattarmi direttamente.",
          },
          {
            q: "Come funziona per un figlio minorenne?",
            a: "Per i minorenni serve il consenso informato firmato da entrambi i genitori o da chi esercita la responsabilità genitoriale.",
          },
          {
            q: "Le spese sono detraibili?",
            a: "Sì, le prestazioni psicologiche sono spese sanitarie detraibili nella dichiarazione dei redditi. Riceverai regolare fattura per ogni incontro.",
          },
          {
            q: "Posso fare i colloqui online?",
            a: "Sì, è possibile svolgere i colloqui in videochiamata. Insieme valutiamo se è la modalità più adatta alla tua situazione.",
          },
        ],
      },
    ],
  },
];

export function getSection(key: SectionKey): Section {
  const section = SECTIONS.find((s) => s.key === key);
  if (!section) throw new Error(`Unknown section ${key}`);
  return section;
}

export function getSubPage(key: SectionKey, slug: string): SubPage | undefined {
  return getSection(key).pages.find((p) => p.slug === slug);
}

/** Extra dropdown link per section that is a dedicated route, not a SubPage. */
export const EXTRA_LINKS: Partial<Record<SectionKey, { label: string; short: string; href: "/primo-colloquio/richiedi" }>> = {
  "primo-colloquio": {
    label: "Richiedi un colloquio",
    short: "Scrivimi su WhatsApp in un minuto",
    href: "/primo-colloquio/richiedi",
  },
};
