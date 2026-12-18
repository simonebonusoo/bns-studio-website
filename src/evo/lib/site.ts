// Configurazione centrale del sito istituzionale BnsStudio.
// Modifica qui contatti, link social e URL dello shop.

export const SHOP_URL = "https://shop.bnsstudio.it"

export const CONTACTS = {
  email: "bnsstudio26@gmail.com",
  phone: "+393913170206",
  whatsapp: "https://wa.me/3913170206",
  instagram: "https://www.instagram.com/bnsstudio.it/?hl=it",
} as const

// Voci di navigazione dell'evoluzione: pagine vere al posto delle sole ancore.
export const NAV_LINKS = [
  { label: "Servizi", href: "/servizi", services: true },
  { label: "Lavori", href: "/lavori" },
  { label: "Studio", href: "/studio" },
  { label: "Contatti", href: "/#contatti" },
] as const
