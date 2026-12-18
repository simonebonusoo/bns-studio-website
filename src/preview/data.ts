/**
 * Contenuti del prototipo. Regola: solo fatti verificabili.
 * - Poster e collezioni: presi dallo shop pubblico (shop.bnsstudio.it).
 * - Progetti: solo quelli che esistono nel repository o nello shop.
 * - Nessun cliente, testimonianza o statistica inventati: i numeri in STATS
 *   sono quelli del sito attuale, confermati da Simone.
 */

export const SHOP_URL = "https://shop.bnsstudio.it"
export const BASE = "/preview"
export const p = (path = "") => `${BASE}${path}`

const CDN = "https://cdn.shopify.com/s/files/1/1012/9375/2707/files/"
/** Immagine Shopify ridimensionata dal CDN (niente pesi inutili). */
export const img = (file: string, width = 900) => `${CDN}${file}&width=${width}`

export type Poster = { title: string; collection: string; file: string; handle: string; price: string }

export const POSTERS: Poster[] = [
  { title: "Vita lenta — Pasta", collection: "Vita lenta", file: "16_2ca8053a-67d7-4f3f-a30b-ec27c721e46c.png?v=1790340602", handle: "vita-lenta-pasta", price: "9,99" },
  { title: "Purosangue — Sfera Ebbasta", collection: "Cooper", file: "bns-cooper-06-1.png?v=1796131834", handle: "cooper-purosangue-sfera-ebbasta", price: "9,99" },
  { title: "Walter White — Nel deserto", collection: "505 · Breaking Bad", file: "505-walter-white-deserto-1.png?v=1793576196", handle: "walter-white-nel-deserto", price: "9,99" },
  { title: "KIMI — Kimi Antonelli", collection: "Formula 1", file: "formula-1-kimi-antonelli-in-pista-1.png?v=1793707324", handle: "kimi-antonelli-in-pista", price: "9,99" },
  { title: "Tu non mi basti mai — Lucio Dalla", collection: "Musica", file: "musica-tu-non-mi-basti-mai-1.png?v=1793037925", handle: "tu-non-mi-basti-mai", price: "9,99" },
  { title: "Disincanto — Madame", collection: "Cooper", file: "bns-cooper-03-1.png?v=1796131831", handle: "cooper-disincanto-madame", price: "9,99" },
  { title: "Tutto passa — Mare", collection: "Vita lenta", file: "1_8f94b234-6f9c-4125-a8d8-562ddb3e8637.png?v=1790339974", handle: "tutto-passa-mare", price: "9,99" },
  { title: "Say My Name — Heisenberg", collection: "505 · Breaking Bad", file: "breaking-bad-say-my-name-heisenberg-1.png?v=1792603464", handle: "say-my-name-heisenberg", price: "9,99" },
  { title: "Il principe — Charles Leclerc", collection: "Formula 1", file: "21_7f1b23b4-42e1-4f6c-93c8-537f3063dc3f.png?v=1781800457", handle: "il-principe-charles-leclerc", price: "9,99" },
  { title: "Neve al sole — Pino Daniele", collection: "Musica", file: "musica-neve-al-sole-1.png?v=1793037866", handle: "io-senza-di-te-sono-neve-al-sole", price: "9,99" },
  { title: "Calcinacci — Fulminacci", collection: "Cooper", file: "bns-cooper-02-1.png?v=1796131831", handle: "cooper-calcinacci-fulminacci", price: "9,99" },
  { title: "Vita lenta — Caffè", collection: "Vita lenta", file: "6_fbff1dc9-f13d-41b2-ba29-b9dd97004c33.png?v=1790340402", handle: "vita-lenta-caffe", price: "9,99" },
  { title: "Los Pollos Hermanos", collection: "505 · Breaking Bad", file: "505-los-pollos-hermanos-breaking-bad-1.png?v=1793576343", handle: "los-pollos-hermanos-breaking-bad", price: "9,99" },
  { title: "The world is yours — Lewis Hamilton", collection: "Formula 1", file: "13_8fa3aee0-10f6-49e3-a90f-20c86c20405b.png?v=1781800457", handle: "the-world-is-yours-lewis-hamilton", price: "9,99" },
  { title: "Merry Drunkmas", collection: "Natale", file: "11_d7fc1a26-d69e-425c-99d1-37bee1e73724.png?v=1796507056", handle: "merry-drunkmas", price: "9,99" },
  { title: "Ryan Ted — Tedua", collection: "Cooper", file: "bns-cooper-07-1.png?v=1796131835", handle: "cooper-ryan-ted", price: "9,99" },
]

export const COLLECTIONS = [
  { name: "Cooper", note: "Copertine di album italiani reinterpretate come poster.", cover: "bns-cooper-04-1.png?v=1796131832" },
  { name: "505 · Breaking Bad", note: "Una serie, un deserto, una palette.", cover: "505-breaking-bad-set-3-poster-1.png?v=1793576530" },
  { name: "Vita lenta", note: "Mare, pasta, caffè. Il tempo che rallenta.", cover: "21_596beedd-f55c-4caf-8291-b719ed691848.png?v=1790340731" },
  { name: "Formula 1", note: "Piloti, piste, momenti da appendere.", cover: "formula-1-kimi-antonelli-campione-blue-edition-1.png?v=1793621034" },
  { name: "Musica", note: "Canzoni italiane che diventano immagine.", cover: "musica-poi-la-voglia-1.png?v=1793037968" },
] as const

/* ------------------------------------------------------------------ */
/* Servizi                                                             */
/* ------------------------------------------------------------------ */

export type ServiceSlug = "graphic-design" | "brand-identity" | "web-design" | "software-development"

export type Service = {
  slug: ServiceSlug
  n: string
  area: "Creative" | "Digital"
  title: string
  /** parola resa in serif corsivo nel titolo grande */
  accent: string
  line: string
  intro: string
  items: string[]
  deliverables: string[]
  questions: string[]
}

export const SERVICES: Service[] = [
  {
    slug: "graphic-design",
    n: "01",
    area: "Creative",
    title: "Graphic Design",
    accent: "Graphic",
    line: "Immagini che si guardano due volte.",
    intro:
      "Poster, illustrazioni e comunicazione visiva. È il lavoro da cui lo studio è nato: ogni collezione di Bns Poster passa da qui, e lo stesso metodo si applica a campagne, editoria e contenuti social.",
    items: ["Poster e illustrazioni", "Comunicazione visiva", "Editorial design", "Social media design", "Art direction"],
    deliverables: ["File di stampa pronti (CMYK, abbondanze)", "Kit di formati social", "Layout editoriali", "Linee guida di art direction"],
    questions: ["Dove vivrà l'immagine: muro, feed o pagina?", "Che cosa deve ricordare chi la vede?", "Serve una serie o un pezzo unico?"],
  },
  {
    slug: "brand-identity",
    n: "02",
    area: "Creative",
    title: "Brand Identity",
    accent: "Identity",
    line: "Un segno, poi un sistema.",
    intro:
      "Dal logo al sistema completo: tipografia, colore, griglie e regole d'uso. L'obiettivo è un'identità che regga ovunque, dal favicon all'insegna, senza dover essere reinventata ogni volta.",
    items: ["Logo design", "Identità visiva", "Brand guidelines", "Sistemi grafici", "Direzione creativa"],
    deliverables: ["Logo e varianti", "Palette e tipografia", "Brand book in PDF", "Template di base"],
    questions: ["Che cosa vi rende diversi, in una frase?", "Dove appare il brand più spesso?", "Esiste già qualcosa da salvare?"],
  },
  {
    slug: "web-design",
    n: "03",
    area: "Digital",
    title: "Web Design",
    accent: "Web",
    line: "Siti che si muovono con intenzione.",
    intro:
      "Siti, e-commerce e landing page progettati e sviluppati nello stesso studio. Il design non si ferma al mockup: animazioni, performance e accessibilità sono parte del progetto fin dall'inizio.",
    items: ["Siti web", "E-commerce", "Landing page", "UI/UX design", "Redesign di piattaforme esistenti"],
    deliverables: ["Design system e prototipo", "Sito sviluppato e online", "Tema Shopify su misura", "Ottimizzazione SEO tecnica"],
    questions: ["Qual è l'azione che il sito deve far compiere?", "Chi aggiornerà i contenuti?", "Quale piattaforma usate oggi?"],
  },
  {
    slug: "software-development",
    n: "04",
    area: "Digital",
    title: "Software Development",
    accent: "Software",
    line: "Strumenti fatti per il lavoro vero.",
    intro:
      "Gestionali, applicazioni web e automazioni su misura. Lo stesso approccio usato per il gestionale interno dello studio: clienti, progetti, documenti e pagamenti in un unico strumento, pensato per chi lo usa ogni giorno.",
    items: ["Gestionali su misura", "Applicazioni web", "Automazioni", "Integrazioni digitali", "App desktop"],
    deliverables: ["Analisi e architettura", "Applicazione in produzione", "Pannello di amministrazione", "Documentazione e passaggio di consegne"],
    questions: ["Quale processo vi fa perdere più tempo oggi?", "Con quali strumenti deve parlare?", "Chi lo userà, e quante volte al giorno?"],
  },
]

export const serviceBySlug = (slug?: string) => SERVICES.find((s) => s.slug === slug)

/* ------------------------------------------------------------------ */
/* Progetti — solo reali. "Studio" = progetto interno dello studio.     */
/* ------------------------------------------------------------------ */

export type Project = {
  slug: string
  title: string
  /** Studio = progetto interno; Cliente = commissionato; Concept = non realizzato */
  kind: "Studio" | "Cliente" | "Concept"
  year?: string
  /** case study ancora da caricare: la card resta, senza dettagli inventati */
  pending?: boolean
  /** copertina disegnata quando non ci sono immagini ("app" = l'interfaccia del gestionale) */
  visual?: "logo" | "dashboard" | "app" | ServiceSlug
  disciplines: ServiceSlug[]
  summary: string
  cover?: string
  /** immagini del carosello: file CDN, oppure percorsi locali "/preview/…" */
  gallery?: string[]
  /** screenshot a pagina intera: scorrono dentro una cornice di browser */
  pages?: { src: string; label: string }[]
  /** link esterno mostrato nella colonna laterale */
  link?: { label: string; href: string }
  facts: { k: string; v: string }[]
  body: string[]
  /** colore di sfondo della card: i progetti portano il colore */
  tone: string
}

export const PROJECTS: Project[] = [
  {
    slug: "cooper",
    title: "Cooper",
    kind: "Studio",
    year: "2026",
    disciplines: ["graphic-design"],
    summary: "Undici copertine di album italiani reinterpretate come poster.",
    cover: "bns-cooper-05-1.png?v=1796131833",
    gallery: ["bns-cooper-01-1.png?v=1796131830", "bns-cooper-06-1.png?v=1796131834", "bns-cooper-08-1.png?v=1796131835", "bns-cooper-10-1.png?v=1796131838"],
    facts: [{ k: "Formato", v: "Collezione di 11 poster" }, { k: "Canale", v: "Bns Poster" }],
    link: { label: "Vedi nello shop", href: SHOP_URL },
    body: [
      "Una collezione che parte dalla musica italiana contemporanea e la traduce in un linguaggio da parete: tipografia espressiva, un colore dominante per ogni disco, il marchio dello studio in calce.",
      "Ogni poster è pensato come pezzo singolo e come parte di una serie: le stesse regole di margine, gerarchia e firma tengono insieme undici immagini molto diverse.",
    ],
    tone: "#7d1d1d",
  },
  {
    slug: "breaking-bad-505",
    title: "505",
    kind: "Studio",
    year: "2026",
    disciplines: ["graphic-design"],
    summary: "Una serie su Breaking Bad costruita attorno al deserto del New Mexico.",
    cover: "505-walter-white-deserto-1.png?v=1793576196",
    gallery: ["505-los-pollos-hermanos-breaking-bad-1.png?v=1793576343", "breaking-bad-say-my-name-heisenberg-1.png?v=1792603464", "505-home-sweet-home-breaking-bad-1.png?v=1793576311"],
    facts: [{ k: "Formato", v: "Poster singoli e set da 3" }, { k: "Canale", v: "Bns Poster" }],
    link: { label: "Vedi nello shop", href: SHOP_URL },
    body: [
      "505 è il prefisso telefonico di Albuquerque, dove la serie è ambientata. La collezione lavora su pochi elementi ricorrenti: cieli piatti, giallo industriale, personaggi spesso di spalle.",
    ],
    tone: "#1f4fa8",
  },
  {
    slug: "vita-lenta",
    title: "Vita lenta",
    kind: "Studio",
    year: "2026",
    disciplines: ["graphic-design"],
    summary: "Mare, pasta e caffè: una collezione sul tempo che rallenta.",
    cover: "16_2ca8053a-67d7-4f3f-a30b-ec27c721e46c.png?v=1790340602",
    gallery: ["1_8f94b234-6f9c-4125-a8d8-562ddb3e8637.png?v=1790339974", "6_fbff1dc9-f13d-41b2-ba29-b9dd97004c33.png?v=1790340402", "26_327d6e09-68b6-4c6d-b3ae-15e589214554.png?v=1790340840"],
    facts: [{ k: "Formato", v: "Collezione di 8 poster" }, { k: "Canale", v: "Bns Poster" }],
    link: { label: "Vedi nello shop", href: SHOP_URL },
    body: ["Fotografia luminosa, titoli in corsivo leggero, molto spazio vuoto. La serie più calma di Bns Poster, pensata per cucine e case al mare."],
    tone: "#2a7fb8",
  },
  {
    slug: "bns-shop",
    title: "Bns Shop",
    kind: "Studio",
    year: "2026",
    disciplines: ["software-development", "web-design"],
    visual: "software-development",
    summary: "Un e-commerce scritto da zero: catalogo, carrello, sconti, ordini e pannello admin.",
    facts: [
      { k: "Stack", v: "React, Node.js, Express, Prisma" },
      { k: "Funzioni", v: "Account, coupon, ordini, admin" },
      { k: "Stato", v: "Migrato su Shopify" },
    ],
    body: [
      "Prima di passare a Shopify, lo shop dello studio è stato sviluppato interamente su misura: storefront con filtri, autenticazione clienti, carrello con prezzi calcolati lato server, motore di sconti e coupon, pagamento via redirect PayPal e una dashboard per gestire prodotti e ordini.",
      "Il progetto è servito a capire che cosa serve davvero a un piccolo e-commerce, e ha guidato la migrazione verso Shopify con un tema dedicato.",
    ],
    tone: "#18181b",
  },
  {
    slug: "shopify-theme",
    title: "Tema Shopify",
    kind: "Studio",
    year: "2026",
    disciplines: ["web-design"],
    cover: "/preview/web-shopify-theme.webp",
    pages: [
      { src: "/preview/work/shop-home.webp", label: "Home" },
      { src: "/preview/work/shop-catalogo.webp", label: "Catalogo" },
      { src: "/preview/work/shop-prodotto.webp", label: "Scheda prodotto" },
    ],
    link: { label: "Visita lo shop", href: SHOP_URL },
    summary: "Un tema Shopify su misura per l'identità di Bns Poster.",
    facts: [{ k: "Piattaforma", v: "Shopify (Liquid)" }, { k: "Ambito", v: "Design e sviluppo del tema" }],
    body: [
      "Il passaggio a Shopify ha mantenuto prodotti, carrello, checkout, account e spedizioni sulla piattaforma più solida, mentre il tema porta l'identità dello studio dentro l'esperienza d'acquisto.",
    ],
    tone: "#1c2a1f",
  },
  {
    slug: "christmas-games",
    title: "Christmas Games 2026",
    kind: "Studio",
    year: "2026",
    disciplines: ["graphic-design"],
    summary: "Un libro-gioco da vivere in due: editoria e prodotto.",
    cover: "01_copertina_fa3dc6e7-4aaf-49e2-a5f5-c87713a97b33.jpg?v=1796738986",
    facts: [{ k: "Formato", v: "Libro-gioco" }, { k: "Canale", v: "Bns Poster" }],
    link: { label: "Vedi nello shop", href: SHOP_URL },
    body: ["Un progetto editoriale nato per Natale: impaginazione, copertina e sistema di gioco pensati come regalo per coppie."],
    tone: "#8a1c24",
  },
  {
    slug: "bns-studio-identity",
    title: "BnsStudio",
    kind: "Studio",
    year: "2026",
    disciplines: ["brand-identity", "web-design"],
    visual: "logo",
    pages: [
      { src: "/preview/work/sito-hero.webp", label: "Sito, home" },
      { src: "/preview/work/sito-studio.webp", label: "Sito, lo studio" },
    ],
    link: { label: "Visita il sito", href: "https://bnsstudio.it" },
    summary: "L'identità dello studio e il sito che stai guardando.",
    facts: [{ k: "Ambito", v: "Logo, sito, motion design" }, { k: "Stack sito", v: "React, Framer Motion, Lenis" }],
    body: [
      "Il marchio unisce una n in lime, chiusa in una forma morbida, a un logotipo bianco su nero. Il sito ne estende il carattere con un motion design costruito su scroll, maschere tipografiche e pannelli che si sovrappongono.",
    ],
    tone: "#0b0b0c",
  },
  {
    slug: "gestionale-bnsstudio",
    title: "Gestionale BnsStudio",
    kind: "Studio",
    year: "2026",
    disciplines: ["software-development"],
    visual: "app",
    summary: "Il gestionale interno dello studio: clienti, progetti, preventivi, fatture e tempi.",
    facts: [
      { k: "Stack", v: "React, Vite, Tauri, Supabase" },
      { k: "Piattaforme", v: "Web e desktop" },
      { k: "Moduli", v: "Clienti, progetti, preventivi, contratti, fatture, time tracking" },
    ],
    body: [
      "Un unico strumento per far girare lo studio: anagrafica clienti, progetti e calendario, time tracking, preventivi, contratti, fatture e pagamenti, con una vista sulle entrate e le uscite.",
      "Gira nel browser e come app desktop. È anche il banco di prova per i gestionali su misura che lo studio sviluppa per altre attività.",
    ],
    tone: "#121417",
  },
  {
    slug: "gestionale-br-service",
    title: "Gestionale BR Service",
    kind: "Cliente",
    pending: true,
    disciplines: ["software-development"],
    visual: "dashboard",
    summary: "Un gestionale su misura. Case study in preparazione.",
    facts: [{ k: "Tipo", v: "Gestionale su misura" }],
    body: ["Il case study è in preparazione: immagini e dettagli arrivano a breve."],
    tone: "#15171a",
  },
]

/** Lavori in home: un mix di discipline, non solo poster. */
export const FEATURED = ["bns-studio-identity", "bns-shop", "cooper", "gestionale-bnsstudio", "shopify-theme", "breaking-bad-505"]

/* Ordine dell'archivio: discipline alternate, così non sembra uno shop. */
const ORDER = [...FEATURED, "gestionale-br-service", "vita-lenta", "christmas-games"]
PROJECTS.sort((x, y) => ORDER.indexOf(x.slug) - ORDER.indexOf(y.slug))

export const projectBySlug = (slug?: string) => PROJECTS.find((x) => x.slug === slug)

/* ------------------------------------------------------------------ */
/* Navigazione (dall'architettura proposta)                            */
/* ------------------------------------------------------------------ */

export type NavGroup = {
  label: string
  /** voci del dropdown */
  children?: { label: string; href: string; note: string; visual?: ServiceSlug }[]
  href?: string
}

export const NAV: NavGroup[] = [
  {
    label: "Creative",
    children: [
      { label: "Graphic Design", href: p("/servizi/graphic-design"), note: "Poster, editoria, social, art direction", visual: "graphic-design" },
      { label: "Brand Identity", href: p("/servizi/brand-identity"), note: "Logo, sistemi visivi, linee guida", visual: "brand-identity" },
    ],
  },
  {
    label: "Digital",
    children: [
      { label: "Web Design", href: p("/servizi/web-design"), note: "Siti, e-commerce, UI/UX", visual: "web-design" },
      { label: "Software Development", href: p("/servizi/software-development"), note: "Gestionali, web app, automazioni", visual: "software-development" },
    ],
  },
  { label: "Lavori", href: p("/lavori") },
  { label: "Studio", href: p("/studio") },
  { label: "Shop", href: p("/shop") },
]

/** I numeri dello studio (dal sito attuale, forniti da Simone). */
export const STATS = [
  { value: 100, suffix: "k+", label: "Visualizzazioni dei progetti" },
  { value: 50, suffix: "+", label: "Progetti portati a termine" },
  { value: 58, suffix: "%", label: "Clienti da referral" },
  { value: 10, suffix: "k+", label: "Ore dedicate ai progetti" },
] as const
