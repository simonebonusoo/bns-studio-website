import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion"
import { Container } from "../components/Container"
import { WORKS, to } from "../data"
import { BRANDS } from "../brand"

/**
 * "Ce n'è per tutti": una frase gigante dove ogni tipo di cliente è una parola cliccabile.
 * La parola attiva si accende e sotto vengono "distribuiti" come carte i loghi dei lavori.
 * Da sola la frase scorre le categorie; al primo clic si ferma su quella scelta.
 */
const GROUPS = [
  { id: "bar", word: "bar", note: "Caffetterie, cocktail bar e birrerie.", slugs: ["monnalisa-cocktail-bar", "mamo-cafe", "maltos-birreria-artigianale"] },
  { id: "lidi", word: "lidi", note: "Stabilimenti balneari.", slugs: ["bacino-grande"] },
  { id: "imprese", word: "imprese", note: "Servizi, costruzioni, viaggi, sicurezza, barbieri.", slugs: ["br-service", "zuccala-giacomo", "agm-viaggi", "k9-security", "samurai-barber-shop"] },
  { id: "moda", word: "moda", note: "Brand di abbigliamento.", slugs: ["omikami"] },
  { id: "comunita", word: "comunità", note: "Podcast, festival e spazi culturali.", slugs: ["umani-project", "sora-street-art", "terzo-spazio"] },
  { id: "blog", word: "blog", note: "Divulgazione online e progetti editoriali.", slugs: ["tiptech", "chemhub", "leggi-oltre"] },
  { id: "calcio", word: "calcio", note: "Squadre e i loro stemmi.", slugs: ["racale-calcio", "nardo-calcio", "copertino-calcio"] },
].map((g) => ({ ...g, works: g.slugs.map((s) => WORKS.find((w) => w.slug === s)).filter((w) => !!w) }))

const STEP = 3200
const LIME = "#e3f503"

export function ForEveryone() {
  const [i, setI] = useState(0)
  const [auto, setAuto] = useState(true)
  const [hover, setHover] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { amount: 0.35 })
  const reduce = useReducedMotion()
  const running = auto && !hover && inView && !reduce
  const group = GROUPS[i]

  useEffect(() => {
    if (!running) return
    const t = window.setTimeout(() => setI((v) => (v + 1) % GROUPS.length), STEP)
    return () => window.clearTimeout(t)
  }, [running, i])

  const pick = (n: number) => {
    setAuto(false)
    setI(n)
  }

  return (
    <section ref={ref} id="per-tutti" className="relative scroll-mt-24 overflow-hidden border-t border-white/10 py-20 md:py-32" aria-labelledby="per-tutti-title">
      {/* alone del colore del primo lavoro della categoria */}
      <AnimatePresence>
        <motion.div
          key={group.id}
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%]"
          style={{ background: `radial-gradient(60% 60% at 50% 85%, ${(BRANDS[group.slugs[0]]?.colors[0] ?? LIME) + "33"}, transparent 70%)` }}
        />
      </AnimatePresence>

      <Container>
        <p className="text-base text-white/45">Per chi lavoro</p>
        <h2 id="per-tutti-title" className="mt-4 max-w-6xl text-[2.6rem] font-semibold leading-[1.02] tracking-[-0.05em] sm:text-6xl md:text-7xl lg:text-8xl">
          <span className="text-white">Ce n'è per tutti:</span>
          {GROUPS.map((g, n) => {
            const on = n === i
            return (
              <span key={g.id}>
                {" "}
                <span className="whitespace-nowrap">
                <button
                  type="button"
                  onClick={() => pick(n)}
                  aria-pressed={on}
                  className="relative inline-block cursor-pointer align-baseline transition-colors duration-300"
                  style={{ color: on ? LIME : undefined }}
                >
                  <span className={on ? "" : "text-white/25 transition-colors duration-300 hover:text-white/70"}>{g.word}</span>
                  {/* barra del tempo sotto la parola attiva */}
                  {on ? (
                    <span className="absolute inset-x-0 -bottom-1 h-[3px] overflow-hidden rounded-full bg-white/10 md:h-1">
                      <motion.span
                        key={`${g.id}-${running}`}
                        className="block h-full origin-left rounded-full"
                        style={{ backgroundColor: LIME }}
                        initial={{ scaleX: running ? 0 : 1 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: running ? STEP / 1000 : 0, ease: "linear" }}
                      />
                    </span>
                  ) : null}
                </button>
                <span className="text-white/25">{n === GROUPS.length - 1 ? "." : n === GROUPS.length - 2 ? "" : ","}</span>
                </span>
                {n === GROUPS.length - 2 ? <span className="text-white/25"> e</span> : null}
              </span>
            )
          })}
        </h2>

        <div
          className="mt-14 grid items-end gap-10 md:mt-20 md:grid-cols-[minmax(0,16rem)_minmax(0,1fr)] md:gap-12"
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={group.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.3 }}>
              <p className="text-6xl font-semibold tabular-nums tracking-[-0.05em] md:text-7xl" style={{ color: LIME }}>
                {String(group.works.length).padStart(2, "0")}
              </p>
              <p className="mt-2 text-white/80">{group.works.length === 1 ? "lavoro" : "lavori"}</p>
              <p className="mt-4 max-w-[16rem] text-white/50">{group.note}</p>
            </motion.div>
          </AnimatePresence>

          {/* le carte: arrivano dal basso e si aprono a ventaglio */}
          <div className="relative flex h-[13rem] items-end justify-center sm:h-[17rem] md:h-[24rem] md:pr-10">
            <AnimatePresence mode="popLayout" initial={false}>
              {group.works.map((w, k) => {
                const n = group.works.length
                const mid = (n - 1) / 2
                const rot = (k - mid) * (n > 3 ? 5 : 7)
                const lift = Math.abs(k - mid) * 10
                const tint = BRANDS[w.slug]?.colors[0]
                return (
                  <motion.a
                    key={`${group.id}-${w.slug}`}
                    href={to(`/lavori/${w.slug}`)}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 140, rotate: 0 }}
                    animate={{ opacity: 1, y: lift, rotate: rot }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: 60, transition: { duration: 0.2 } }}
                    whileHover={reduce ? undefined : { y: lift - 22, rotate: 0, scale: 1.04, zIndex: 20 }}
                    transition={{ type: "spring", stiffness: 260, damping: 24, delay: k * 0.06 }}
                    className={`group relative flex aspect-[4/5] w-[6.2rem] shrink-0 origin-bottom flex-col overflow-hidden rounded-[18px] border border-white/10 bg-[#111113] shadow-[0_30px_60px_-25px_rgba(0,0,0,0.9)] sm:w-40 md:w-60 md:rounded-[24px] ${
                      k ? (n > 3 ? "-ml-11 sm:-ml-12 md:-ml-16" : "-ml-7 sm:-ml-10 md:-ml-12") : ""
                    }`}
                    style={{ zIndex: 10 - Math.round(Math.abs(k - mid)), backgroundImage: tint ? `radial-gradient(120% 70% at 50% 0%, ${tint}40, #111113 70%)` : undefined }}
                  >
                    <span className="relative flex-1">
                      <img
                        src={`/evo/loghi/${w.slug}-logo.webp`}
                        alt={`Logo ${w.title}`}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="absolute inset-[14%] h-[72%] w-[72%] object-contain"
                      />
                    </span>
                    <span className="flex items-center justify-between gap-1 px-3 pb-2.5 text-[11px] text-white/60 transition-colors group-hover:text-white sm:text-xs md:px-4 md:pb-3 md:text-sm">
                      <span className="truncate">{w.title}</span>
                      <span aria-hidden>→</span>
                    </span>
                  </motion.a>
                )
              })}
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  )
}
