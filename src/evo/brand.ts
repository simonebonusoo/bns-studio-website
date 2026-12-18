/**
 * Scomposizione dei loghi: tutto ricavato dai file definitivi (public/evo/loghi).
 * Colori campionati dai pixel del logo, payoff letti dal logo stesso.
 * I font non sono indicati finché non vengono confermati.
 */
export type Brand = {
  /** colori in ordine di peso: accenti, poi nero e bianco */
  colors: string[]
  /** pittogramma ritagliato: {slug}-pitto(-chiaro).webp */
  picto?: boolean
  /** parte scritta del logo: {slug}-logotipo(-chiaro).webp */
  logotipo?: boolean
  payoff?: string
  fonts?: { name: string; role: string }[]
  /** versione a un colore dedicata ({slug}-mono.webp), per loghi con scritte dentro un riquadro */
  mono?: boolean
}

export const BRANDS: Record<string, Brand> = {
  "bns-studio-identity": { colors: ["#e3f503", "#000000", "#ffffff"], picto: true, payoff: "Your creative solutions" },
  "k9-security": { colors: ["#f9ca06", "#000000", "#ffffff"], picto: true, logotipo: true, payoff: "Train. Protect. Perform." },
  "br-service": { colors: ["#f39415", "#000000", "#ffffff"], picto: true, logotipo: true, payoff: "Ricambi e assistenza" },
  "chemhub": { colors: ["#02b0b2", "#007b9e", "#0b0b0d", "#ffffff"], mono: true },
  "umani-project": { colors: ["#648dc3", "#000000", "#ffffff"] },
  "agm-viaggi": { colors: ["#3153a0", "#000000"], payoff: "Agenzia viaggi & turismo" },
  "tiptech": { colors: ["#df7e33", "#0e0e10", "#ffffff"], picto: true, logotipo: true, payoff: "La tecnologia, in un tip." },
  "mamo-cafe": { colors: ["#3d678e", "#93badf", "#000000", "#ffffff"], picto: true, logotipo: true, payoff: "Café" },
  "zuccala-giacomo": { colors: ["#227eb5", "#000000", "#ffffff"], picto: true, logotipo: true, payoff: "Costruzioni · Ristrutturazioni · Impianti" },
  "copertino-calcio": { colors: ["#be1724", "#175229", "#000000", "#ffffff"], picto: true, payoff: "ASD · 1962" },
  "sora-street-art": { colors: ["#ff6d01", "#000000", "#ffffff"], payoff: "Festival" },
  "terzo-spazio": { colors: ["#bf2a11", "#000000", "#ffffff"], payoff: "Cultural hub" },
  "samurai-barber-shop": { colors: ["#000000", "#ffffff"], picto: true, logotipo: true, payoff: "Barber shop" },
  "maltos-birreria-artigianale": { colors: ["#000000", "#ffffff"], picto: true, logotipo: true, payoff: "Birreria artigianale" },
  "omikami": { colors: ["#eba54a", "#946a34", "#000000"] },
  "monnalisa-cocktail-bar": { colors: ["#000000", "#ffffff"], picto: true, logotipo: true, payoff: "Lounge & cocktail bar" },
  "racale-calcio": { colors: ["#73cff2", "#000000", "#ffffff"], picto: true, payoff: "ASD Atletico · 2012" },
  "nardo-calcio": { colors: ["#6b1615", "#000000", "#ffffff"], picto: true, payoff: "Tauro non bovi" },
  "bns-shop": { colors: ["#000000", "#ffffff"] },
  "gestionale-bnsstudio": { colors: ["#e3f503", "#000000", "#ffffff"] },
  "gestionale-br-service": { colors: ["#f39120", "#000000", "#ffffff"], payoff: "Ricambi e assistenza" },
  "bacino-grande": { colors: ["#000000", "#ffffff"] },
  "leggi-oltre": { colors: ["#000000", "#ffffff"], picto: true, logotipo: true },
}
