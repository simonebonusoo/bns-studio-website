import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion"
import { Container } from "../components/Container"
import { WORKS, to } from "../data"
import type { Work } from "../types"
import { BRANDS } from "../brand"

/**
 * "Per chi lavoriamo": la sezione resta ferma sullo schermo e lo scorrimento la guida,
 * una categoria alla volta, da Bar e locali a Calcio. Per ogni categoria cambiano il nastro
 * di parole giganti, il numero, l'alone e le carte che arrivano a ventaglio.
 * Finita l'ultima, la pagina riprende a scorrere verso "Cosa costruiamo".
 */

const GROUPS = [
  {
    id: "bar",
    label: "Bar e locali",
    word: "bar",
    note: "Caffetterie, cocktail bar, birrerie e lidi.",
    slugs: ["monnalisa-cocktail-bar", "mamo-cafe", "maltos-birreria-artigianale", "bacino-grande"],
  },
  { id: "imprese", label: "Imprese", word: "imprese", note: "Servizi, costruzioni, viaggi, sicurezza, barbieri.", slugs: ["br-service", "zuccala-giacomo", "agm-viaggi", "k9-security", "samurai-barber-shop"] },
  { id: "moda", label: "Moda", word: "moda", note: "Brand di abbigliamento.", slugs: ["omikami"] },
  { id: "comunita", label: "Comunità", word: "comunità", note: "Podcast, festival e spazi culturali.", slugs: ["umani-project", "sora-street-art", "terzo-spazio"] },
  { id: "blog", label: "Blog", word: "blog", note: "Divulgazione online e progetti editoriali.", slugs: ["tiptech", "chemhub", "leggi-oltre"] },
  { id: "calcio", label: "Calcio", word: "calcio", note: "Squadre e i loro stemmi.", slugs: ["racale-calcio", "nardo-calcio", "copertino-calcio"] },
].map((g) => ({ ...g, works: g.slugs.map((s) => WORKS.find((w) => w.slug === s)).filter((w): w is Work => !!w) }))

const LIME = "#e3f503"

/* I loghi delle carte si scaricano e decodificano prima che la sezione arrivi sullo schermo,
   così al primo cambio di categoria le carte non compaiono vuote. Restano in memoria qui. */
const LOGO_SRC = GROUPS.flatMap((g) => g.works.map((w) => `/evo/loghi/${w.slug}-logo.webp`))
const preloaded: HTMLImageElement[] = []
function preloadLogos() {
  if (preloaded.length) return
  for (const src of LOGO_SRC) {
    const im = new Image()
    im.decoding = "async"
    im.src = src
    im.decode?.().catch(() => {})
    preloaded.push(im)
  }
}
/** scorrimento dedicato a ogni categoria, in altezze dello schermo */
const PER = 0.8

/** Una carta col logo del lavoro. */
function Card({ w, className = "" }: { w: Work; className?: string }) {
  const tint = BRANDS[w.slug]?.colors[0]
  return (
    <span
      className={`flex aspect-[4/5] flex-col overflow-hidden rounded-[18px] border border-white/10 bg-[#111113] shadow-[0_30px_60px_-25px_rgba(0,0,0,0.9)] md:rounded-[24px] ${className}`}
      style={{ backgroundImage: tint ? `radial-gradient(120% 70% at 50% 0%, ${tint}40, #111113 70%)` : undefined }}
    >
      <span className="relative flex-1">
        <img src={`/evo/loghi/${w.slug}-logo.webp`} alt={`Logo ${w.title}`} loading="eager" decoding="async" draggable={false} className="absolute inset-[14%] h-[72%] w-[72%] object-contain" />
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
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  // precarica i loghi poco dopo l'apertura della pagina (sono pochi e leggeri, ~0,5 MB):
  // quando arrivi alla sezione sono già pronti
  useEffect(() => {
    const t = window.setTimeout(preloadLogos, 1200)
    return () => window.clearTimeout(t)
  }, [])
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
  const N = GROUPS.length
  useMotionValueEvent(scrollYProgress, "change", (p) => setI(Math.min(N - 1, Math.max(0, Math.floor(p * N)))))
  // i nastri scivolano con lo scorrimento, in direzioni opposte
  const drift1 = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"])
  const drift2 = useTransform(scrollYProgress, [0, 1], ["-30%", "0%"])
  const g = GROUPS[i]
  const tint = BRANDS[g.slugs[0]]?.colors[0] ?? LIME

  /** porta lo scorrimento a metà del tratto della categoria k */
  const goTo = (k: number) => {
    const el = ref.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const run = el.offsetHeight - window.innerHeight
    const y = top + ((k + 0.5) / N) * run
    if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.1 })
    else window.scrollTo({ top: y, behavior: "smooth" })
  }

  return (
    <section ref={ref} id="per-tutti" className="relative scroll-mt-0" style={{ height: `calc(100svh + ${N * PER * 100}svh)` }}>
      <style>{`@keyframes pt-marquee { from { transform: translateX(0) } to { transform: translateX(-100%) } }`}</style>
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden border-t border-white/10 pb-8 pt-[96px] md:pb-10 md:pt-[110px]">
        {/* alone del colore della categoria */}
        <AnimatePresence>
          <motion.div
            key={g.id}
            aria-hidden
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute left-1/2 top-[60%] h-[34rem] w-[56rem] max-w-[150vw] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: `radial-gradient(closest-side, ${tint}2e, transparent)` }}
          />
        </AnimatePresence>

        <Container>
          <div className="relative text-center">
            <p className="text-base text-white/45">Per chi lavoriamo</p>
            <h2 className="mt-2 text-[2.6rem] font-semibold leading-[0.95] tracking-[-0.05em] md:mt-3 md:text-7xl lg:text-8xl">Ce n'è per tutti.</h2>
          </div>

          {/* telefono: categoria corrente con frecce */}
          <div className="relative mt-6 flex items-center justify-between gap-3 md:hidden">
            <button type="button" aria-label="Categoria precedente" disabled={i === 0} onClick={() => goTo(i - 1)} className="flex h-11 w-11 shrink-0 items-center justify-center text-2xl text-white/60 disabled:opacity-20">
              ←
            </button>
            <div className="relative h-8 flex-1 overflow-hidden text-center">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.p
                  key={g.id}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-110%" }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="text-2xl font-semibold tracking-[-0.03em]"
                >
                  {g.label} <span className="text-base font-normal tabular-nums text-white/35">{g.works.length}</span>
                </motion.p>
              </AnimatePresence>
            </div>
            <button type="button" aria-label="Categoria successiva" disabled={i === N - 1} onClick={() => goTo(i + 1)} className="flex h-11 w-11 shrink-0 items-center justify-center text-2xl text-white/60 disabled:opacity-20">
              →
            </button>
          </div>

          {/* computer: pillole */}
          <div className="relative mx-auto mt-8 hidden w-fit gap-1 rounded-full border border-white/10 bg-[#0b0b0c]/60 p-1 backdrop-blur md:flex">
            {GROUPS.map((x, k) => {
              const on = k === i
              return (
                <button
                  key={x.id}
                  type="button"
                  onClick={() => goTo(k)}
                  className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm transition-colors ${on ? "text-black" : "text-white/60 hover:text-white"}`}
                >
                  {on ? <motion.span layoutId="pt-pill" className="absolute inset-0 rounded-full" style={{ backgroundColor: LIME }} transition={{ type: "spring", stiffness: 420, damping: 36 }} /> : null}
                  <span className="relative">
                    {x.label} <span className={on ? "text-black/50" : "text-white/30"}>{x.works.length}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </Container>

        {/* palco: nastri dietro, carte davanti */}
        <div className="relative mt-4 min-h-0 flex-1 md:mt-6">
          <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 space-y-3 opacity-90 md:space-y-6">
            <motion.div style={reduce ? undefined : { x: drift1 }}>
              <Ribbon word={g.word} />
            </motion.div>
            <motion.div style={reduce ? undefined : { x: drift2 }}>
              <Ribbon word={g.word} reverse />
            </motion.div>
          </div>
          <div className="absolute inset-x-0 bottom-[24%] top-[8%] sm:bottom-[6%]">
            <div className="mx-auto h-full max-w-3xl">
              <Fan works={g.works} keyPrefix={g.id} spread={0.8} cardClass={g.works.length > 3 ? "w-[22vw] sm:w-[min(10rem,22svh)] md:w-[min(13rem,27svh)]" : "w-[30vw] sm:w-[min(11rem,26svh)] md:w-[min(14rem,30svh)]"} />
            </div>
          </div>
        </div>

        <Container>
          <div className="relative mt-4 text-center md:mt-6">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p key={g.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-white/55">
                {g.note}
              </motion.p>
            </AnimatePresence>
            {/* avanzamento: un tratto per categoria */}
            <div className="mx-auto mt-5 flex max-w-md items-center gap-1.5">
              {GROUPS.map((x, k) => (
                <span key={x.id} className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/10">
                  <motion.span
                    className="block h-full origin-left rounded-full"
                    style={{ backgroundColor: LIME, scaleX: useTransform(scrollYProgress, [k / N, (k + 1) / N], [0, 1]) }}
                  />
                </span>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </section>
  )
}
