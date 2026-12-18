import type { IconType } from "react-icons"
import { HiOutlineGlobeAlt, HiOutlinePaintBrush, HiOutlineSparkles } from "react-icons/hi2"
import { TbDeviceDesktopCode } from "react-icons/tb"

import { PROJECTS, img } from "../preview/data"
import { PORTFOLIO } from "./portfolio"
import type { ServiceSlug, Work } from "./types"

export type { ServiceSlug, Work } from "./types"

/** Base del sito: le pagine vivono alla radice del dominio. */
export const BASE = ""
/** Link interno: "" → home, "#x" → ancora della home, "/x" → pagina. */
export const to = (path = "") => {
  const p = `${BASE}${path}`
  if (!p) return "/"
  return p.startsWith("#") ? `/${p}` : p
}

/* ------------------------------------------------------------------ */
/* Servizi: gli stessi 8 del sito attuale, con una pagina ciascuno     */
/* ------------------------------------------------------------------ */

export type Service = {
  slug: ServiceSlug
  area: "Creative" | "Digital"
  title: string
  /** frase breve */
  line: string
  desc: string
  icon: IconType
  includes: string[]
  deliverables: string[]
}

// I quattro servizi concordati, divisi in Creative e Digital (testi del prototipo).
export const SERVICES: Service[] = [
  {
    slug: "graphic-design",
    area: "Creative",
    title: "Graphic Design",
    line: "Poster, campagne, editoria e grafiche social.",
    desc: "Poster, campagne, impaginati editoriali e contenuti per i social. È il lavoro da cui BnsStudio è nato: ogni collezione di Bns Poster passa da qui.",
    icon: HiOutlinePaintBrush,
    includes: ["Poster e illustrazioni", "Comunicazione visiva", "Editorial design", "Social media design", "Art direction"],
    deliverables: ["File di stampa pronti (CMYK, abbondanze)", "Kit di formati social", "Layout editoriali", "Linee guida di art direction"],
  },
  {
    slug: "brand-identity",
    area: "Creative",
    title: "Brand Identity",
    line: "Loghi, identità visive e rebranding.",
    desc: "Logo, colori, caratteri e regole d'uso: un'identità completa, pronta per stampa, web e social. Anche come rebranding di un marchio che esiste già.",
    icon: HiOutlineSparkles,
    includes: ["Logo design", "Identità visiva", "Brand guidelines", "Sistemi grafici", "Rebranding"],
    deliverables: ["Logo e varianti", "Palette e tipografia", "Brand book in PDF", "Template di base"],
  },
  {
    slug: "web-design",
    area: "Digital",
    title: "Web Design",
    line: "Siti, e-commerce e landing page.",
    desc: "Siti vetrina, e-commerce e landing page, dal design allo sviluppo fino alla messa online. Anche temi Shopify su misura.",
    icon: HiOutlineGlobeAlt,
    includes: ["Siti web", "E-commerce", "Landing page", "UI/UX design", "Redesign di piattaforme esistenti"],
    deliverables: ["Design system e prototipo", "Sito sviluppato e online", "Tema Shopify su misura", "Ottimizzazione SEO tecnica"],
  },
  {
    slug: "software-development",
    area: "Digital",
    title: "Software Development",
    line: "Gestionali e applicazioni web su misura.",
    desc: "Gestionali e applicazioni web su misura per organizzare clienti, ordini, documenti e pagamenti, come il gestionale che lo studio usa ogni giorno.",
    icon: TbDeviceDesktopCode,
    includes: ["Gestionali su misura", "Applicazioni web", "Automazioni", "Integrazioni digitali", "App desktop"],
    deliverables: ["Analisi e architettura", "Applicazione in produzione", "Pannello di amministrazione", "Documentazione e passaggio di consegne"],
  },
]

export const AREAS = ["Creative", "Digital"] as const
export const servicesIn = (area: Service["area"]) => SERVICES.filter((s) => s.area === area)

export const serviceBySlug = (slug?: string) => SERVICES.find((s) => s.slug === slug)

/* ------------------------------------------------------------------ */
/* Lavori: progetti dello studio + lavori del vecchio portfolio        */
/* ------------------------------------------------------------------ */

// Discipline dei progetti dello studio, ricondotte agli 8 servizi del sito attuale.
const STUDIO_SERVICES: Record<string, ServiceSlug[]> = {
  cooper: ["graphic-design"],
  "breaking-bad-505": ["graphic-design"],
  "vita-lenta": ["graphic-design"],
  "christmas-games": ["graphic-design"],
  "bns-shop": ["web-design", "software-development"],
  "bns-studio-identity": ["brand-identity", "web-design"],
  "gestionale-bnsstudio": ["software-development"],
  "gestionale-br-service": ["software-development"],
}

const STUDIO_TYPE: Record<string, string> = {
  cooper: "Collezione di poster",
  "breaking-bad-505": "Collezione di poster",
  "vita-lenta": "Collezione di poster",
  "christmas-games": "Editoria",
  "bns-shop": "E-commerce e tema Shopify",
  "bns-studio-identity": "Identità e sito",
  "gestionale-bnsstudio": "Gestionale",
  "gestionale-br-service": "Gestionale su misura",
}

const fullSrc = (s: string) => (s.startsWith("/") ? s : img(s, 1400))

// Bns Shop raccoglie anche il tema Shopify: una sola scheda per lo shop dello studio.
const theme = PROJECTS.find((p) => p.slug === "shopify-theme")!
const SHOP_MERGE: Partial<Work> = {
  summary: "Lo shop di Bns Poster: prima sviluppato da zero, oggi su Shopify con un tema disegnato su misura.",
  cover: theme.cover,
  pages: theme.pages,
  link: theme.link,
  facts: [
    { k: "Piattaforma", v: "Shopify, tema su misura (Liquid)" },
    { k: "Prima versione", v: "React, Node.js, Express, Prisma" },
  ],
  body: [
    ...theme.body,
    "La prima versione dello shop era scritta da zero: catalogo con filtri, account clienti, carrello, coupon, pagamento con PayPal e un pannello per gestire prodotti e ordini. È servita a capire cosa serve davvero a un piccolo e-commerce, e ha guidato il passaggio a Shopify.",
  ],
}

const studioWorks: Work[] = PROJECTS.filter((p) => STUDIO_SERVICES[p.slug]).map((p) => ({
  slug: p.slug,
  title: p.title,
  kind: p.kind,
  year: p.year,
  type: STUDIO_TYPE[p.slug],
  services: STUDIO_SERVICES[p.slug],
  summary: p.summary,
  body: p.body,
  facts: p.facts,
  cover: p.cover ? fullSrc(p.cover) : undefined,
  brandMark: p.visual === "logo",
  gallery: p.gallery?.map(fullSrc),
  pages: p.pages,
  link: p.link,
  pending: p.pending,
  ...(p.slug === "bns-shop" ? SHOP_MERGE : {}),
}))

// Vecchie discipline del portfolio ricondotte ai 4 servizi (senza doppioni).
const REMAP: Record<string, ServiceSlug> = {
  "brand-identity": "brand-identity",
  "web-design": "web-design",
  "ui-design": "software-development",
  "graphic-design": "graphic-design",
  "social-content": "graphic-design",
  "creative-direction": "graphic-design",
}
const remap = (xs: string[]) => [...new Set(xs.map((x) => REMAP[x]).filter(Boolean))]

const portfolioWorks: Work[] = PORTFOLIO.map((p) => ({
  slug: p.slug,
  title: p.title,
  kind: p.kind as Work["kind"],
  year: p.year || undefined,
  status: p.status || undefined,
  pending: p.pending,
  type: p.type,
  services: remap(p.services),
  summary: p.summary,
  body: p.body,
  directionsTitle: p.directionsTitle || undefined,
  directions: p.directions.length ? p.directions : undefined,
  deliverables: p.deliverables,
  logo: p.logo,
}))

/* Ordine dell'archivio: discipline alternate, studio e clienti mescolati. */
const ORDER = [
  "bns-studio-identity", "br-service", "cooper", "bns-shop", "mamo-cafe", "gestionale-bnsstudio",
  "agm-viaggi", "breaking-bad-505", "zuccala-giacomo", "racale-calcio", "nardo-calcio", "umani-project", "copertino-calcio", "gestionale-br-service",
  "k9-security", "vita-lenta", "terzo-spazio", "chemhub", "christmas-games",
]
const rank = (slug: string) => {
  const i = ORDER.indexOf(slug)
  return i === -1 ? 100 : i
}

/* Loghi definitivi (versione su fondo scuro e su fondo chiaro), in public/evo/loghi. */
const LOGHI = new Set([
  "bns-studio-identity", "k9-security", "br-service", "chemhub", "umani-project", "agm-viaggi", "mamo-cafe",
  "zuccala-giacomo", "copertino-calcio", "sora-street-art", "terzo-spazio", "samurai-barber-shop",
  "maltos-birreria-artigianale", "omikami", "monnalisa-cocktail-bar", "leggi-oltre",
  "racale-calcio", "nardo-calcio", "bns-shop", "gestionale-bnsstudio", "gestionale-br-service", "bacino-grande",
  "tiptech",
])
const withLogo = (w: Work): Work => {
  if (!LOGHI.has(w.slug)) return w
  // le due versioni del logo si vedono nella sezione "Identità" della scheda
  // Bns Shop: nella griglia il logo al posto dello screenshot (gli screenshot restano nella scheda)
  if (w.slug === "bns-shop") return { ...w, cover: `/evo/loghi/${w.slug}.webp` }
  return { ...w, cover: w.cover ?? `/evo/loghi/${w.slug}.webp` }
}

/* Lavori tolti per ora dall'archivio (restano nei dati, pronti da riattivare). */
const HIDDEN = new Set([
  "morto-dentro", "poster-collection", "campagna-elettorale-2024",
  "lavanderia-san-giuseppe-da-copertino", "cristian-franco-barber",
])

/* Poster: in copertina più mockup affiancati, così la cornice non viene mai tagliata. */
const COLLAGE = new Set(["cooper", "breaking-bad-505", "vita-lenta"])
const withCollage = (w: Work): Work =>
  COLLAGE.has(w.slug) && w.cover ? { ...w, collage: [w.cover, ...(w.gallery ?? [])] } : w

/* Copertine da non ritagliare: immagine intera sul suo stesso fondo. */
const CONTAIN: Record<string, string> = { "christmas-games": "#f6f1ed" }
const withContain = (w: Work): Work => (CONTAIN[w.slug] ? { ...w, coverBg: CONTAIN[w.slug] } : w)

export const WORKS: Work[] = [...studioWorks, ...portfolioWorks]
  .filter((w) => !HIDDEN.has(w.slug))
  .map((w) => withContain(withCollage(withLogo(w))))
  .sort((a, b) => rank(a.slug) - rank(b.slug))

/** Lavori in home: un mix di discipline, studio e clienti. */
export const FEATURED = ["tiptech", "br-service", "samurai-barber-shop", "nardo-calcio", "umani-project", "bns-studio-identity"]

export const workBySlug = (slug?: string) => WORKS.find((w) => w.slug === slug)
export const worksFor = (service: ServiceSlug) => WORKS.filter((w) => w.services.includes(service))

/** Loghi della fascia "Trusted by": quelli con un lavoro portano alla scheda. */
export const BRAND_LINKS: Record<number, string> = Object.fromEntries(
  PORTFOLIO.filter((p) => p.logo && !HIDDEN.has(p.slug)).map((p) => [Number(p.logo!.match(/(\d+)\.webp/)![1]), p.slug]),
)

/** Il prossimo lavoro nella stessa disciplina principale; altrimenti il successivo in archivio. */
export function nextWork(w: Work) {
  const same = worksFor(w.services[0])
  if (same.length > 1) {
    const i = same.findIndex((x) => x.slug === w.slug)
    return { work: same[(i + 1) % same.length], service: serviceBySlug(w.services[0]) }
  }
  const i = WORKS.findIndex((x) => x.slug === w.slug)
  return { work: WORKS[(i + 1) % WORKS.length], service: undefined }
}
