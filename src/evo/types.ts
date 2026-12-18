export type ServiceSlug = "graphic-design" | "brand-identity" | "web-design" | "software-development"

/** Voce grezza del vecchio portfolio (simonebonuso.com). */
export type PortfolioItem = {
  slug: string
  title: string
  kind: string
  year: string
  status: string
  type: string
  services: string[]
  summary: string
  body: string[]
  directionsTitle: string
  directions: { t: string; d: string }[]
  deliverables: string[]
  logo?: string
  pending?: boolean
}

export type Work = {
  slug: string
  title: string
  /** Studio = progetto interno; Cliente = commissionato; Concept = non realizzato */
  kind: "Studio" | "Cliente" | "Concept"
  year?: string
  status?: string
  type: string
  services: ServiceSlug[]
  summary: string
  body: string[]
  directionsTitle?: string
  directions?: { t: string; d: string }[]
  deliverables?: string[]
  facts?: { k: string; v: string }[]
  /** immagine di copertina (URL completo) */
  cover?: string
  /** logo del cliente, mostrato su pannello scuro finché mancano le immagini */
  logo?: string
  /** copertina col logo dello studio */
  brandMark?: boolean
  gallery?: string[]
  /** più immagini affiancate in copertina (poster) */
  collage?: string[]
  /** copertina intera, non ritagliata, su questo colore di fondo */
  coverBg?: string
  pages?: { src: string; label: string }[]
  link?: { label: string; href: string }
  /** case study non ancora pronto */
  pending?: boolean
}
