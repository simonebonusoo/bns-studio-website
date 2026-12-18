import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion"
import { Container } from "../components/Container"
import { WORKS, to } from "../data"
import type { Work } from "../types"
import { BRANDS } from "../brand"

/**
 * "Ce n'è per tutti": titolo e categorie a pillole al centro; dietro, due nastri di parole giganti
 * che scorrono (la categoria attiva si accende in lime); davanti, i loghi dei lavori a ventaglio.
 * Le categorie cambiano da sole finché non ne scegli una.
 */

const GROUPS = [
  { id: "bar", label: "Bar e locali", word: "bar", note: "Caffetterie, cocktail bar e birrerie.", slugs: ["monnalisa-cocktail-bar", "mamo-cafe", "maltos-birreria-artigianale"] },
  { id: "lidi", label: "Lidi", word: "lidi", note: "Stabilimenti balneari.", slugs: ["bacino-grande"] },
  { id: "imprese", label: "Imprese", word: "imprese", note: "Servizi, costruzioni, viaggi, sicurezza, barbieri.", slugs: ["br-service", "zuccala-giacomo", "agm-viaggi", "k9-security", "samurai-barber-shop"] },
  { id: "moda", label: "Moda", word: "moda", note: "Brand di abbigliamento.", slugs: ["omikami"] },
  { id: "comunita", label: "Comunità", word: "comunità", note: "Podcast, festival e spazi culturali.", slugs: ["umani-project", "sora-street-art", "terzo-spazio"] },
  { id: "blog", label: "Blog", word: "blog", note: "Divulgazione online e progetti editoriali.", slugs: ["tiptech", "chemhub", "leggi-oltre"] },
  { id: "calcio", label: "Calcio", word: "calcio", note: "Squadre e i loro stemmi.", slugs: ["racale-calcio", "nardo-calcio", "copertino-calcio"] },
].map((g) => ({ ...g, works: g.slugs.map((s) => WORKS.find((w) => w.slug === s)).filter((w): w is Work => !!w) }))

const LIME = "#e3f503"
const STEP = 3200

/** Ciclo automatico delle categorie: si ferma al primo clic, si mette in pausa col mouse sopra. */
function useCycle(n: number, ref: React.RefObject<HTMLElement>) {
  const [i, setI] = useState(0)
  const [auto, setAuto] = useState(true)
  const [hover, setHover] = useState(false)
  const inView = useInView(ref, { amount: 0.35 })
  const reduce = useReducedMotion()
  const running = auto && !hover && inView && !reduce
  useEffect(() => {
    if (!running) return
    const t = window.setTimeout(() => setI((v) => (v + 1) % n), STEP)
    return () => window.clearTimeout(t)
  }, [running, i, n])
  return { i, running, pick: (k: number) => (setAuto(false), setI(k)), hoverProps: { onMouseEnter: () => setHover(true), onMouseLeave: () => setHover(false) } }
}

/** Una carta col logo del lavoro. */
function Card({ w, className = "" }: { w: Work; className?: string }) {
  const tint = BRANDS[w.slug]?.colors[0]
  return (
    <span
      className={`flex aspect-[4/5] flex-col overflow-hidden rounded-[18px] border border-white/10 bg-[#111113] shadow-[0_30px_60px_-25px_rgba(0,0,0,0.9)] md:rounded-[24px] ${className}`}
      style={{ backgroundImage: tint ? `radial-gradient(120% 70% at 50% 0%, ${tint}40, #111113 70%)` : undefined }}
    >
      <span className="relative flex-1">
        <img src={`/evo/loghi/${w.slug}-logo.webp`} alt={`Logo ${w.title}`} loading="lazy" decoding="async" draggable={false} className="absolute inset-[14%] h-[72%] w-[72%] object-contain" />
      </span>
      <span className="flex items-center justify-between gap-1 px-3 pb-2.5 text-[11px] text-white/60 sm:text-xs md:px-4 md:pb-3 md:text-sm">
        <span className="truncate">{w.title}</span>
        <span aria-hidden>→</span>
      </span>
    </span>
  )
}

/**
 * Ventaglio di carte centrato: chiuso è un mazzo, aperto si allarga.
 * `spread` è lo spostamento tra due carte, in frazioni della larghezza di una carta.
 */
function Fan({ works, open = true, spread = 0.62, cardClass, keyPrefix, linkable = true }: { works: Work[]; open?: boolean; spread?: number; cardClass: string; keyPrefix: string; linkable?: boolean }) {
  const reduce = useReducedMotion()
  const n = works.length
  const mid = (n - 1) / 2
  return (
    <div className="relative h-full w-full">
      <AnimatePresence mode="popLayout" initial={false}>
        {works.map((w, k) => {
          const d = k - mid
          const s = n > 3 ? spread * 0.82 : spread
          const target = open
            ? { x: `calc(-50% + ${d * s * 100}%)`, y: Math.abs(d) * 10, rotate: d * (n > 3 ? 5 : 7), opacity: 1 }
            : { x: `calc(-50% + ${d * 12}%)`, y: -Math.abs(d) * 4, rotate: d * 6, opacity: 1 }
          const Tag = linkable ? motion.a : motion.span
          return (
            <Tag
              key={`${keyPrefix}-${w.slug}`}
              {...(linkable ? { href: to(`/lavori/${w.slug}`) } : {})}
              initial={reduce ? { opacity: 0, x: "-50%" } : { opacity: 0, y: 140, rotate: 0, x: "-50%" }}
              animate={target}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 60, transition: { duration: 0.2 } }}
              whileHover={linkable && open && !reduce ? { y: Math.abs(d) * 10 - 22, rotate: 0, scale: 1.04, zIndex: 20 } : undefined}
              transition={{ type: "spring", stiffness: 260, damping: 24, delay: open ? k * 0.05 : 0 }}
              className={`absolute bottom-0 left-1/2 block origin-bottom ${cardClass}`}
              style={{ zIndex: 10 - Math.round(Math.abs(d)) }}
            >
              <Card w={w} />
            </Tag>
          )
        })}
      </AnimatePresence>
    </div>
  )
}

/** Nastro: la parola della categoria attiva ripetuta, gigante, che scorre. Una piena in lime, una a contorno. */
function Ribbon({ word, reverse }: { word: string; reverse?: boolean }) {
  const row = Array.from({ length: 8 }, (_, k) => k)
  const half = (
    <div className={`flex shrink-0 items-center gap-8 pr-8 md:gap-14 md:pr-14 ${reverse ? "animate-[pt-marquee_30s_linear_infinite_reverse]" : "animate-[pt-marquee_24s_linear_infinite]"}`}>
      {row.map((k) => {
        const filled = (k + (reverse ? 1 : 0)) % 2 === 0
        return (
          <span
            key={k}
            className="shrink-0 text-[4.5rem] font-semibold leading-none tracking-[-0.05em] md:text-[9rem]"
            style={filled ? { color: LIME } : { color: "transparent", WebkitTextStroke: "1.5px rgba(255,255,255,0.25)" }}
          >
            {word}
          </span>
        )
      })}
    </div>
  )
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={word} aria-hidden initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }} className="flex overflow-hidden">
        {half}
        {half}
      </motion.div>
    </AnimatePresence>
  )
}

export function ForEveryone() {
  const ref = useRef<HTMLElement>(null)
  const { i, running, pick, hoverProps } = useCycle(GROUPS.length, ref)
  const g = GROUPS[i]
  return (
    <section ref={ref} id="per-tutti" className="relative scroll-mt-24 overflow-hidden border-t border-white/10 py-20 md:py-32">
      <style>{`@keyframes pt-marquee { from { transform: translateX(0) } to { transform: translateX(-100%) } }`}</style>
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[62%] h-[36rem] w-[60rem] max-w-[140vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(227,245,3,0.10),transparent)]" />
      <Container>
        <div className="text-center">
          <p className="text-base text-white/45">Per chi lavoro</p>
          <h2 className="mt-3 text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-8xl">Ce n'è per tutti.</h2>
        </div>
      </Container>

      <div {...hoverProps}>
        <Container>
          <div className="no-scrollbar -mx-5 mt-10 flex gap-1.5 overflow-x-auto px-5 md:mx-auto md:mt-12 md:w-fit md:gap-1 md:rounded-full md:border md:border-white/10 md:bg-white/[0.03] md:p-1">
            {GROUPS.map((x, k) => {
              const on = k === i
              return (
                <button
                  key={x.id}
                  type="button"
                  onClick={() => pick(k)}
                  className={`relative shrink-0 overflow-hidden rounded-full px-4 py-2 text-sm transition-colors md:px-5 md:py-2.5 ${on ? "text-black" : "border border-white/10 text-white/60 hover:text-white md:border-0"}`}
                >
                  {on ? <motion.span layoutId="pt-pill" className="absolute inset-0 rounded-full" style={{ backgroundColor: LIME }} transition={{ type: "spring", stiffness: 420, damping: 36 }} /> : null}
                  {on && running ? (
                    <motion.span key={`p-${i}`} className="absolute inset-y-0 left-0 bg-black/10" initial={{ width: "0%" }} animate={{ width: "100%" }} transition={{ duration: STEP / 1000, ease: "linear" }} />
                  ) : null}
                  <span className="relative">
                    {x.label} <span className={on ? "text-black/50" : "text-white/30"}>{x.works.length}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </Container>

        {/* palco: nastri dietro, carte davanti */}
        <div className="relative mt-10 h-[16rem] sm:h-[20rem] md:mt-14 md:h-[27rem]">
          <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 space-y-3 opacity-90 md:space-y-6">
            <Ribbon word={g.word} />
            <Ribbon word={g.word} reverse />
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-2 top-4">
            <div className="pointer-events-auto mx-auto h-full max-w-3xl">
              <Fan works={g.works} keyPrefix={g.id} spread={0.8} cardClass={g.works.length > 3 ? "w-[5.6rem] sm:w-40 md:w-56" : "w-[7.2rem] sm:w-44 md:w-56"} />
            </div>
          </div>
        </div>

        <Container>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={g.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-10 text-center text-white/55 md:mt-12">
              {g.note}
            </motion.p>
          </AnimatePresence>
        </Container>
      </div>
    </section>
  )
}
