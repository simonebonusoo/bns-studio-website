import { useEffect, useRef, useState, type ReactNode } from "react"
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion"
import { Container } from "./components/Container"
import { Reveal } from "./components/Reveal"
import { SiteShot } from "./SiteShot"

/**
 * Pagina estesa di TipTech: indice cliccabile delle sezioni, firma animata,
 * pittogramma che fa l'occhiolino, sito sfogliabile per pagine e versione mobile.
 * La sezione "Identità" (BrandKit) segue subito dopo, con id="identita".
 */

const ORANGE = "#df7e33"
const A = "/evo/tiptech"

const SECTIONS = [
  { id: "motion", label: "Motion" },
  { id: "sito", label: "Sito" },
  { id: "mobile", label: "Mobile e social" },
  { id: "identita", label: "Identità" },
]

const PAGES = [
  { id: "home", label: "Home", path: "tiptech.it" },
  { id: "tips", label: "Tips", path: "tiptech.it/tips" },
  { id: "quiz", label: "Quiz", path: "tiptech.it/quiz" },
  { id: "timeline", label: "Timeline", path: "tiptech.it/timeline" },
  { id: "articolo", label: "Articolo", path: "tiptech.it/articoli/chi-e-pavel-durov" },
  { id: "chi-siamo", label: "Chi siamo", path: "tiptech.it/chi-siamo" },
]

const go = (id: string) => {
  const el = document.getElementById(id)
  if (!el) return
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -96 })
  else el.scrollIntoView({ behavior: "smooth" })
}

/** Indice delle sezioni: una pillola in basso, visibile mentre sei dentro il lavoro, che segna dove sei. */
function SectionNav() {
  const [active, setActive] = useState("motion")
  const [show, setShow] = useState(false)
  useEffect(() => {
    const onScroll = () => {
      const vh = window.innerHeight
      const first = document.getElementById(SECTIONS[0].id)
      const last = document.getElementById(SECTIONS[SECTIONS.length - 1].id)
      if (!first || !last) return
      setShow(first.getBoundingClientRect().top < vh * 0.6 && last.getBoundingClientRect().bottom > vh * 0.5)
      let cur = SECTIONS[0].id
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top < vh * 0.45) cur = s.id
      }
      setActive(cur)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])
  return (
    <AnimatePresence>
      {show ? (
        <motion.nav
          aria-label="Sezioni del lavoro"
          initial={{ opacity: 0, y: 16, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 16, x: "-50%" }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="no-scrollbar fixed bottom-5 left-1/2 z-40 flex max-w-[calc(100vw-5.5rem)] gap-1 overflow-x-auto rounded-full border border-white/10 bg-[#0b0b0c]/85 p-1 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md"
        >
          {SECTIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => go(s.id)}
              className={`relative shrink-0 rounded-full px-4 py-2 text-sm transition-colors ${active === s.id ? "text-black" : "text-white/60 hover:text-white"}`}
            >
              {active === s.id ? <motion.span layoutId="tt-nav" className="absolute inset-0 rounded-full" style={{ backgroundColor: ORANGE }} transition={{ type: "spring", stiffness: 420, damping: 36 }} /> : null}
              <span className="relative">{s.label}</span>
            </button>
          ))}
        </motion.nav>
      ) : null}
    </AnimatePresence>
  )
}

/** Indice in apertura: le stesse sezioni, da cliccare subito. */
function Index() {
  return (
    <Reveal>
      <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-8">
        <span className="mr-2 text-sm text-white/40">Nel lavoro</span>
        {SECTIONS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => go(s.id)}
            className="group flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white/75 transition-colors hover:border-[#df7e33] hover:text-white"
          >
            <span className="tabular-nums text-white/35 transition-colors group-hover:text-[#df7e33]">0{i + 1}</span>
            {s.label}
          </button>
        ))}
      </div>
    </Reveal>
  )
}

function Head({ n, title, children }: { n: string; title: string; children?: ReactNode }) {
  return (
    <Reveal>
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] md:items-end">
        <h2 className="text-4xl font-semibold tracking-[-0.045em] md:text-6xl">
          <span className="mr-3 align-top text-base font-normal tabular-nums" style={{ color: ORANGE }}>
            {n}
          </span>
          {title}
        </h2>
        {children ? <p className="text-lg leading-relaxed text-white/60">{children}</p> : null}
      </div>
    </Reveal>
  )
}

/** Il video della firma, in verticale come nasce. Parte muto; un tasto accende la marimba. */
function Signature() {
  const ref = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(true)
  const toggle = () => {
    const v = ref.current
    if (!v) return
    v.muted = !v.muted
    if (!v.muted) {
      v.currentTime = 0
      v.play().catch(() => {})
    }
    setMuted(v.muted)
  }
  return (
    <div className="relative mx-auto w-full max-w-[15rem] md:max-w-[22rem]">
      <div className="relative aspect-[9/16] overflow-hidden rounded-[34px] border border-white/10 bg-[#0e0e10] shadow-[0_40px_120px_-40px_rgba(223,126,51,0.45)]">
        <video ref={ref} src={`${A}/firma.mp4`} poster={`${A}/firma.webp`} autoPlay muted loop playsInline preload="metadata" className="absolute inset-0 h-full w-full object-cover" />
      </div>
      <button
        type="button"
        onClick={toggle}
        className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-black/60 px-4 py-2 text-sm text-white backdrop-blur-md transition-colors hover:border-white/40"
      >
        <span className="relative flex h-2 w-2">
          {!muted ? <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-75" style={{ backgroundColor: ORANGE }} /> : null}
          <span className="relative inline-flex h-2 w-2 rounded-full" style={{ backgroundColor: muted ? "rgba(255,255,255,0.4)" : ORANGE }} />
        </span>
        {muted ? "Ascolta con l'audio" : "Audio attivo"}
      </button>
    </div>
  )
}

/**
 * Il pittogramma: col mouse fa l'occhiolino finché ci stai sopra; al tocco lo fa per un attimo.
 * Le due espressioni sono sempre montate, una sopra l'altra: cambia solo quale si vede,
 * così clic e passaggi veloci non possono lasciarle a metà.
 */
function Wink() {
  const [on, setOn] = useState(false)
  const timer = useRef<number>()
  const reduce = useReducedMotion()
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const tap = () => {
    window.clearTimeout(timer.current)
    setOn(true)
    timer.current = window.setTimeout(() => setOn(false), 1100)
  }
  const spring = { type: "spring" as const, stiffness: 380, damping: 24 }
  return (
    <button
      type="button"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOn(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOn(false)}
      onPointerUp={(e) => e.pointerType !== "mouse" && tap()}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && tap()}
      aria-label="Fai fare l'occhiolino al pittogramma"
      className="relative mx-auto flex aspect-square w-full max-w-[26rem] touch-manipulation select-none items-center justify-center overflow-hidden rounded-[28px]"
      style={{ backgroundColor: ORANGE }}
    >
      <span className="absolute left-5 top-4 text-sm text-black/55">{on ? "Occhiolino" : "Passa sopra o tocca"}</span>
      <span className="pointer-events-none relative h-[52%] w-[52%]">
        {(["pitto", "occhiolino"] as const).map((k) => {
          const show = (k === "occhiolino") === on
          return (
            <motion.img
              key={k}
              src={`/evo/loghi/tiptech-${k}-arancio.webp`}
              alt=""
              draggable={false}
              initial={false}
              animate={reduce ? { opacity: show ? 1 : 0 } : { opacity: show ? 1 : 0, rotate: show ? 0 : k === "occhiolino" ? -8 : 6, scale: show ? 1 : 0.94 }}
              transition={{ opacity: { duration: 0.18 }, default: spring }}
              className="absolute inset-0 h-full w-full object-contain"
            />
          )
        })}
      </span>
    </button>
  )
}

function SitePages() {
  const [page, setPage] = useState(PAGES[0])
  return (
    <>
      <Reveal>
        <div role="tablist" aria-label="Pagine del sito" className="no-scrollbar mt-10 flex gap-2 overflow-x-auto pb-1">
          {PAGES.map((p) => (
            <button
              key={p.id}
              role="tab"
              aria-selected={p.id === page.id}
              type="button"
              onClick={() => setPage(p)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${
                p.id === page.id ? "border-transparent text-black" : "border-white/15 text-white/65 hover:border-white/40 hover:text-white"
              }`}
              style={p.id === page.id ? { backgroundColor: ORANGE } : undefined}
            >
              {p.label}
            </button>
          ))}
        </div>
      </Reveal>
      <div className="mt-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={page.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
            <SiteShot src={`${A}/sito-${page.id}.webp`} label={page.path} />
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  )
}

/** La home da telefono: scorre dentro la cornice mentre passi con la pagina. */
function Phone() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })
  const y = useTransform(p, [0.15, 0.85], ["0%", "-78%"])
  const reduce = useReducedMotion()
  return (
    <div ref={ref} className="mx-auto w-full max-w-[19rem]">
      <div className="relative aspect-[9/19] overflow-hidden rounded-[40px] border-[6px] border-[#1c1c1f] bg-black shadow-[0_40px_100px_-40px_rgba(0,0,0,0.9)]">
        <motion.img src={`${A}/sito-mobile.webp`} alt="TipTech da telefono" loading="lazy" decoding="async" draggable={false} style={reduce ? undefined : { y }} className="absolute inset-x-0 top-0 w-full" />
        <span className="absolute left-1/2 top-2 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  )
}

export function TipTechShowcase() {
  return (
    <div className="pb-8">
      <Container>
        <SectionNav />
        <Index />

        <section id="motion" className="scroll-mt-28 pt-16 md:pt-24">
          <Head n="01" title="Firma animata.">
            Meno di cinque secondi che aprono e chiudono i video: il punto fa l'occhiolino, la t si apre nel logotipo, arriva il payoff. Sotto, la marimba.
          </Head>
          <div className="mt-12 grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-16">
            <Reveal>
              <Signature />
            </Reveal>
            <div className="grid gap-4">
              <Reveal delay={0.05}>
                <Wink />
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mx-auto max-w-[26rem] text-white/55">Il pittogramma ha due espressioni: il punto che ascolta e l'occhiolino di chi ha appena capito. Le usano il sito, i video e le copertine.</p>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="sito" className="scroll-mt-28 pt-24 md:pt-32">
          <Head n="02" title="Il sito.">
            Un giornale piccolo e quotidiano: in home la notizia del giorno, poi le rubriche. Scegli una pagina e scorri.
          </Head>
          <SitePages />
          <Reveal>
            <a href="https://tiptech.it" target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 text-white/70 transition-colors hover:text-white">
              Apri tiptech.it <span aria-hidden>↗</span>
            </a>
          </Reveal>
        </section>

        <section id="mobile" className="scroll-mt-28 pt-24 md:pt-32">
          <Head n="03" title="Mobile e social.">
            Da telefono il sito resta lo stesso giornale, in colonna. Quando un link gira, l'immagine di condivisione porta logo, payoff e pittogramma.
          </Head>
          <div className="mt-12 grid items-center gap-10 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16">
            <Reveal>
              <Phone />
            </Reveal>
            <Reveal delay={0.06}>
              <figure>
                <img src={`${A}/banner.webp`} alt="Logo TipTech con payoff e pittogramma" loading="lazy" decoding="async" className="w-full rounded-[22px] border border-white/10" />
                <figcaption className="mt-3 text-sm text-white/40">Immagine di condivisione del sito</figcaption>
              </figure>
            </Reveal>
          </div>
        </section>
      </Container>
    </div>
  )
}
