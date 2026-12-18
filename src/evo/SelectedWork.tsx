import { useLayoutEffect, useRef, useState } from "react"
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion"

import { Container } from "./components/Container"
import { Reveal } from "./components/Reveal"
import { FEATURED, WORKS, to, workBySlug } from "./data"
import { ArrowLink, Eyebrow, WorkCard } from "./ui"

const featured = FEATURED.map((s) => workBySlug(s)!).filter(Boolean)

function Title() {
  return (
    <div className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <Eyebrow>Lavori</Eyebrow>
        <h2 className="mt-3 text-4xl font-semibold tracking-tight md:text-6xl">
          Lavori <span className="text-[#e3f503]">selezionati</span>
        </h2>
      </div>
      <ArrowLink href={to("/lavori")}>Tutti i lavori</ArrowLink>
    </div>
  )
}

function AllCard() {
  return (
    <a
      href={to("/lavori")}
      className="group flex aspect-[4/3] flex-col justify-end gap-8 rounded-[22px] border border-white/10 bg-[#141416] p-7 transition-colors hover:border-[#e3f503]/40"
    >
      <div className="mt-auto">
        <div className="text-3xl font-semibold tracking-[-0.04em] text-white transition-colors group-hover:text-[#e3f503] md:text-4xl">
          Vedi tutti i lavori
        </div>
        <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/55">
          {WORKS.length} progetti tra poster, identità, siti e software.
        </p>
      </div>
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e3f503] text-black transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-45 group-hover:scale-110">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M7 17 17 7M8 7h9v9" />
        </svg>
      </span>
    </a>
  )
}

/**
 * Lavori selezionati: la sezione si aggancia e i lavori scorrono di lato
 * mentre scendi. Su telefono e con "riduci movimento" diventa una griglia.
 */
export function SelectedWork() {
  const reduce = useReducedMotion()
  const [wide, setWide] = useState(true)
  useLayoutEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)")
    const update = () => setWide(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [])

  if (reduce || !wide) {
    return (
      <section id="lavori" className="scroll-mt-24 py-20">
        <Container>
          <Reveal>
            <Title />
          </Reveal>
          <div className="mt-10 grid gap-10 sm:grid-cols-2">
            {featured.map((w, i) => (
              <Reveal key={w.slug} delay={0.04 * (i % 2)}>
                <WorkCard work={w} />
              </Reveal>
            ))}
            <AllCard />
          </div>
        </Container>
      </section>
    )
  }
  return <Pinned />
}

function Pinned() {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [dist, setDist] = useState(0)
  const [idx, setIdx] = useState(1)
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] })
  const x = useTransform(scrollYProgress, [0.05, 0.95], [0, -dist])
  const bar = useTransform(scrollYProgress, [0.05, 0.95], [0, 1])

  useLayoutEffect(() => {
    const measure = () => {
      const t = track.current
      if (!t) return
      setDist(Math.max(0, t.scrollWidth - window.innerWidth + 80))
    }
    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
  }, [])

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const p = Math.min(1, Math.max(0, (v - 0.05) / 0.9))
    setIdx(Math.min(featured.length, Math.floor(p * featured.length) + 1))
  })

  return (
    <section id="lavori" ref={section} className="relative scroll-mt-24" style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-[88px]">
        <Container>
          <Title />
        </Container>
        <motion.div ref={track} style={{ x }} className="mt-10 flex w-max gap-6 pl-[max(1rem,calc((100vw-96rem)/2+3.5rem))] pr-10 will-change-transform">
          {featured.map((w, i) => (
            <div key={w.slug} className="w-[min(34rem,40vw)] shrink-0">
              <WorkCard work={w} />
            </div>
          ))}
          <div className="w-[min(34rem,40vw)] shrink-0">
            <AllCard />
          </div>
        </motion.div>
        <Container>
          <div className="mt-8 flex items-center gap-5">
            <span className="text-xs font-semibold tabular-nums text-white/55">
              <span className="text-[#e3f503]">{String(idx).padStart(2, "0")}</span> / {String(featured.length).padStart(2, "0")}
            </span>
            <div className="h-px flex-1 overflow-hidden bg-white/10">
              <motion.div style={{ scaleX: bar }} className="h-full origin-left bg-[#e3f503]" />
            </div>
          </div>
        </Container>
      </div>
    </section>
  )
}
