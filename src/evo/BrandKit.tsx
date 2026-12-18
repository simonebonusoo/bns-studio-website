import { useState, type ReactNode } from "react"
import { motion } from "framer-motion"
import { Container } from "./components/Container"
import { Reveal } from "./components/Reveal"
import { BRANDS } from "./brand"

type Mode = "scuro" | "chiaro"

const src = (slug: string, part: string, mode: Mode) => `/evo/loghi/${slug}${part}${mode === "chiaro" ? "-chiaro" : ""}.webp`

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
const isLight = (hex: string) => {
  const [r, g, b] = rgb(hex)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 150
}

/** Riquadro della scomposizione: segue il fondo scelto (scuro o chiaro). */
function Panel({ mode, label, className = "", children }: { mode: Mode; label: string; className?: string; children: ReactNode }) {
  const light = mode === "chiaro"
  return (
    <div
      className={`group relative overflow-hidden rounded-[22px] border transition-colors duration-500 ${
        light ? "border-black/10 bg-white" : "border-white/10 bg-[#0b0b0d]"
      } ${className}`}
    >
      <span className={`absolute left-5 top-4 z-10 text-sm transition-colors duration-500 ${light ? "text-black/45" : "text-white/40"}`}>{label}</span>
      {children}
    </div>
  )
}

/** Due immagini sovrapposte: cambia solo l'opacità, così il passaggio è morbido. */
function Swap({ slug, part, mode, className, alt }: { slug: string; part: string; mode: Mode; className: string; alt: string }) {
  return (
    <>
      {(["scuro", "chiaro"] as const).map((m) => (
        <img
          key={m}
          src={src(slug, part, m)}
          alt={m === mode ? alt : ""}
          aria-hidden={m !== mode}
          loading="lazy"
          decoding="async"
          draggable={false}
          className={`${className} transition-opacity duration-500 ${m === mode ? "opacity-100" : "opacity-0"}`}
        />
      ))}
    </>
  )
}

/** Colore: click per copiare l'esadecimale. Al passaggio si allarga un poco. */
function Swatch({ hex }: { hex: string }) {
  const [copied, setCopied] = useState(false)
  const dark = !isLight(hex)
  const copy = () => {
    navigator.clipboard?.writeText(hex.toUpperCase()).catch(() => {})
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1400)
  }
  return (
    <button
      type="button"
      onClick={copy}
      title="Copia il colore"
      className={`relative flex min-h-[9rem] min-w-0 flex-1 flex-col justify-end rounded-[18px] p-4 text-left ring-1 ring-inset transition-[flex-grow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:flex-[1.6] md:min-h-[12rem] md:p-5 ${
        dark ? "text-white ring-white/10" : "text-black ring-black/5"
      }`}
      style={{ backgroundColor: hex }}
    >
      <span className="text-base font-semibold tabular-nums">{copied ? "Copiato" : hex.toUpperCase()}</span>
      <span className={`mt-0.5 text-sm tabular-nums ${dark ? "text-white/55" : "text-black/55"}`}>RGB {rgb(hex).join(" ")}</span>
    </button>
  )
}

/**
 * Scomposizione dell'identità di un lavoro: logo su scuro e su chiaro,
 * pittogramma, logotipo, payoff e colori. Compare solo dove c'è il logo definitivo.
 */
export function BrandKit({ slug, title }: { slug: string; title: string }) {
  const brand = BRANDS[slug]
  const [mode, setMode] = useState<Mode>("scuro")
  if (!brand) return null
  const light = mode === "chiaro"
  const hasType = Boolean(brand.fonts?.length || brand.payoff)
  // trattino sopra il payoff: il colore del brand, se non si confonde col fondo
  const accent = brand.colors[0]
  const lineColor = (light ? isLight(accent) : rgb(accent).every((v) => v < 40)) ? (light ? "#000" : "#fff") : accent

  return (
    <section id="identita" className="scroll-mt-24 border-t border-white/10 py-16 md:py-24" aria-label={`Identità di ${title}`}>
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <h2 className="text-4xl font-semibold tracking-[-0.045em] md:text-6xl">Identità.</h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/55">Il logo di {title} scomposto nei suoi elementi.</p>
          </Reveal>
          <div className="flex gap-1 rounded-lg border border-white/10 p-1" role="group" aria-label="Fondo">
            {(["scuro", "chiaro"] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                aria-pressed={mode === m}
                className={`relative rounded-md px-3 py-1 text-sm transition-colors ${mode === m ? "text-black" : "text-white/55 hover:text-white"}`}
              >
                {mode === m ? <motion.span layoutId="evo-brand-mode" className="absolute inset-0 rounded-md bg-white" transition={{ type: "spring", stiffness: 420, damping: 36 }} /> : null}
                <span className="relative">Su {m}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3">
          {/* Logo completo */}
          <Reveal className={brand.picto ? "md:col-span-2" : "md:col-span-3"}>
            <Panel mode={mode} label="Logo" className={brand.picto ? "aspect-[4/3] md:aspect-auto md:h-full md:min-h-[26rem]" : "aspect-[4/3] md:aspect-[16/7]"}>
              <div className="absolute inset-x-[16%] inset-y-[22%]">
                <Swap slug={slug} part="-logo" mode={mode} alt={`Logo ${title}`} className="absolute inset-0 h-full w-full object-contain" />
              </div>
            </Panel>
          </Reveal>

          {/* Pittogramma, con le guide di costruzione al passaggio */}
          {brand.picto ? (
            <Reveal delay={0.05}>
              <Panel mode={mode} label="Pittogramma" className="aspect-square">
                <div aria-hidden className={`pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${light ? "text-black/15" : "text-white/15"}`}>
                  <span className="absolute inset-x-0 top-1/2 h-px bg-current" />
                  <span className="absolute inset-y-0 left-1/2 w-px bg-current" />
                  <span className="absolute left-1/2 top-1/2 aspect-square w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-current" />
                  <span className="absolute inset-[19%] border border-dashed border-current" />
                </div>
                <div className="absolute inset-[22%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
                  <Swap slug={slug} part="-pitto" mode={mode} alt={`Pittogramma ${title}`} className="absolute inset-0 h-full w-full object-contain" />
                </div>
              </Panel>
            </Reveal>
          ) : null}

          {/* Logotipo */}
          {brand.logotipo ? (
            <Reveal className={hasType ? "md:col-span-2" : "md:col-span-3"}>
              <Panel mode={mode} label="Logotipo" className="aspect-[16/9] md:aspect-auto md:h-64">
                <div className="absolute inset-x-[24%] inset-y-[34%]">
                  <Swap slug={slug} part="-logotipo" mode={mode} alt={`Logotipo ${title}`} className="absolute inset-0 h-full w-full object-contain" />
                </div>
              </Panel>
            </Reveal>
          ) : null}

          {/* Testi e tipografia */}
          {hasType ? (
            <Reveal delay={0.05} className={brand.logotipo ? "" : "md:col-span-3"}>
              <Panel mode={mode} label={brand.fonts?.length ? "Tipografia" : "Payoff"} className={brand.logotipo ? "min-h-[14rem] md:h-64" : "min-h-[12rem] md:h-52"}>
                <div className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center">
                  {brand.fonts?.length ? (
                    <ul className="mb-6 space-y-2">
                      {brand.fonts.map((f) => (
                        <li key={f.name}>
                          <div className={`text-2xl font-semibold tracking-[-0.03em] ${light ? "text-black" : "text-white"}`}>{f.name}</div>
                          <div className={`text-sm ${light ? "text-black/50" : "text-white/45"}`}>{f.role}</div>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {brand.payoff ? (
                    <>
                      <span aria-hidden className="h-[3px] w-8 rounded-full" style={{ backgroundColor: lineColor }} />
                      <p className={`mt-5 max-w-[16ch] text-balance text-[1.6rem] font-medium leading-[1.12] tracking-[-0.035em] transition-colors duration-500 md:text-[1.9rem] ${light ? "text-black" : "text-white"}`}>
                        {brand.payoff}
                      </p>
                    </>
                  ) : null}
                </div>
              </Panel>
            </Reveal>
          ) : null}
        </div>

        {/* Colori */}
        <Reveal>
          <div className="mt-14 flex items-baseline justify-between gap-4">
            <h3 className="text-2xl font-semibold tracking-[-0.03em]">Colori</h3>
            <p className="text-sm text-white/40">Clicca per copiare</p>
          </div>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            {brand.colors.map((c) => (
              <Swatch key={c} hex={c} />
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  )
}

/* ------------------------------------------------------------------ */
/* Copertina: moodboard composta con gli elementi reali del brand      */
/* ------------------------------------------------------------------ */

const nearBlack = (hex: string) => rgb(hex).every((v) => v < 40)
/** Filtro per rendere un'immagine monocromatica nera o bianca. */
const mono = (white: boolean) => (white ? "brightness(0) invert(1)" : "brightness(0)")

function Tile({ className = "", label, labelDark, delay = 0, children, style }: { className?: string; label?: string; labelDark?: boolean; delay?: number; children: ReactNode; style?: React.CSSProperties }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative overflow-hidden rounded-[18px] md:rounded-[22px] ${className}`}
      style={style}
    >
      {children}
      {label ? <span className={`absolute bottom-4 left-5 text-sm ${labelDark ? "text-black/45" : "text-white/40"}`}>{label}</span> : null}
    </motion.div>
  )
}

/** Guide di costruzione: griglia, cerchi e diagonali, sotto il segno. */
function Guides() {
  return (
    <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 h-full w-full text-white/[0.14]" fill="none" stroke="currentColor" strokeWidth="0.25" vectorEffect="non-scaling-stroke">
      {[20, 35, 50, 65, 80].map((v) => (
        <g key={v}>
          <line x1={v} y1="0" x2={v} y2="100" strokeDasharray={v === 50 ? undefined : "0.8 0.8"} />
          <line x1="0" y1={v} x2="100" y2={v} strokeDasharray={v === 50 ? undefined : "0.8 0.8"} />
        </g>
      ))}
      <circle cx="50" cy="50" r="30" />
      <circle cx="50" cy="50" r="18.5" />
      <line x1="20" y1="20" x2="80" y2="80" />
      <line x1="80" y1="20" x2="20" y2="80" />
      <rect x="20" y="20" width="60" height="60" />
    </svg>
  )
}

/**
 * Copertina della scheda per i lavori di identità: logo, segno su colore,
 * costruzione, versione su bianco e palette. Tutto preso dai file del logo.
 */
export function BrandCover({ slug, title }: { slug: string; title: string }) {
  const brand = BRANDS[slug]
  if (!brand) return null
  const mark = brand.picto ? "-pitto" : "-logo"
  // versione a un colore: quella dedicata se c'è, altrimenti il segno su fondo chiaro
  const monoSrc = brand.mono ? `/evo/loghi/${slug}-mono.webp` : `/evo/loghi/${slug}${mark}-chiaro.webp`
  const accent = brand.colors[0]
  const accentBg = nearBlack(accent) ? "#ecebe7" : accent
  const onAccentWhite = !isLight(accentBg)
  const img = (part: string, light: boolean) => `/evo/loghi/${slug}${part}${light ? "-chiaro" : ""}.webp`
  const zoom = "transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"

  return (
    <div className="grid grid-cols-2 gap-2 md:aspect-[16/8] md:grid-cols-12 md:grid-rows-2 md:gap-3">
      {/* Logo principale su fondo scuro, con griglia leggera */}
      <Tile className="col-span-2 aspect-[4/3] border border-white/10 bg-[#0b0b0d] md:col-span-6 md:row-span-2 md:aspect-auto" label={title}>
        <div
          aria-hidden
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            backgroundPosition: "center",
          }}
        />
        <img src={img("-logo", false)} alt={`Logo ${title}`} draggable={false} className={`absolute inset-x-[18%] inset-y-[24%] h-[52%] w-[64%] object-contain ${zoom}`} />
      </Tile>

      {/* Segno sul colore principale */}
      <Tile className="aspect-square md:col-span-3 md:aspect-auto" style={{ backgroundColor: accentBg }} delay={0.08} label={accent.toUpperCase()} labelDark={!onAccentWhite}>
        <img src={monoSrc} alt="" draggable={false} className={`absolute inset-[24%] h-[52%] w-[52%] object-contain ${zoom}`} style={{ filter: mono(onAccentWhite) }} />
      </Tile>

      {/* Costruzione */}
      <Tile className="aspect-square border border-white/10 bg-[#141416] md:col-span-3 md:aspect-auto" delay={0.14} label="Costruzione">
        <Guides />
        <img src={monoSrc} alt="" draggable={false} className={`absolute inset-[26%] h-[48%] w-[48%] object-contain opacity-90 ${zoom}`} style={{ filter: mono(true) }} />
      </Tile>

      {/* Versione su bianco */}
      <Tile className="aspect-square bg-white md:col-span-3 md:aspect-auto" delay={0.2} label={brand.logotipo ? "Logotipo" : "Logo"} labelDark>
        <img src={img(brand.logotipo ? "-logotipo" : "-logo", true)} alt="" draggable={false} className={`absolute inset-x-[16%] inset-y-[30%] h-[40%] w-[68%] object-contain ${zoom}`} />
      </Tile>

      {/* Palette */}
      <Tile className="flex aspect-square border border-white/10 md:col-span-3 md:aspect-auto" delay={0.26}>
        {brand.colors.map((c) => (
          <div key={c} className="relative flex-1 transition-[flex-grow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:flex-[1.8]" style={{ backgroundColor: c }}>
            <span className={`absolute bottom-4 left-3 origin-bottom-left -rotate-90 translate-x-4 whitespace-nowrap text-xs tabular-nums ${isLight(c) ? "text-black/55" : "text-white/55"}`}>{c.toUpperCase()}</span>
          </div>
        ))}
      </Tile>
    </div>
  )
}
