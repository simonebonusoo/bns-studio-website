import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react"
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion"

import { Logo } from "./components/Logo"
import { Button } from "./components/Button"
import { Reveal } from "./components/Reveal"
import { useActive, useCanHover } from "./components/motion"
import { serviceBySlug, to, type Work } from "./data"

/*
 * Elementi condivisi delle pagine nuove. Regola: niente etichette in
 * maiuscoletto spaziato. Testo normale, gerarchia data da dimensione e
 * colore, come nei titoli del sito.
 */

export const kindLabel = (w: Work) => (w.status === "Proposta di logo" ? "Proposta di logo" : w.kind === "Cliente" ? "Per un cliente" : w.kind === "Concept" ? "Concept" : "Progetto dello studio")

/** Eyebrow delle sezioni in home: resta come nel sito attuale. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return <div className="text-sm text-[#e3f503]/80">{children}</div>
}

export function BackLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} className="group inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white">
      <span aria-hidden className="transition-transform duration-300 group-hover:-translate-x-1">
        ←
      </span>
      {children}
    </a>
  )
}

/** Intestazione delle pagine nuove: titolo grande, sottotitolo breve. */
export function PageHead({ back, kicker, title, text, children }: { back?: { href: string; label: string }; kicker?: string; title: ReactNode; text?: string; children?: ReactNode }) {
  return (
    <div className="pb-12 pt-10 md:pb-16 md:pt-16">
      {back ? (
        <div className="mb-10 md:mb-14">
          <BackLink href={back.href}>{back.label}</BackLink>
        </div>
      ) : null}
      <Reveal>
        {kicker ? <p className="mb-4 text-base text-white/45">{kicker}</p> : null}
        <h1 className="max-w-5xl text-5xl font-semibold leading-[0.98] tracking-[-0.045em] md:text-7xl lg:text-[5.5rem]">{title}</h1>
      </Reveal>
      {text ? (
        <Reveal delay={0.06}>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/60">{text}</p>
        </Reveal>
      ) : null}
      {children}
    </div>
  )
}

/** Titolo di blocco dentro le pagine. */
export function BlockTitle({ children, count }: { children: ReactNode; count?: number }) {
  return (
    <h2 className="flex items-baseline gap-3 text-2xl font-semibold tracking-[-0.03em] md:text-3xl">
      {children}
      {count !== undefined ? <span className="text-base font-normal tabular-nums text-white/35">{count}</span> : null}
    </h2>
  )
}

/** Pulsante del sito (lo stesso di "Vai allo shop", con lo scramble). */
export function ArrowLink({ href, children, variant = "primary" }: { href: string; children: string; variant?: "primary" | "ghost" }) {
  return (
    <Button href={href} variant={variant} text={children}>
      {children}
    </Button>
  )
}

/** Cerchio con freccia, per le righe cliccabili. */
export function RowArrow({ active }: { active?: boolean }) {
  return (
    <span
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        active ? "rotate-45 border-[#e3f503] bg-[#e3f503] text-black" : "border-white/15 text-white/60"
      }`}
    >
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 17 17 7M8 7h9v9" />
      </svg>
    </span>
  )
}

/** Il primo lavoro con un'immagine vera: serve come copertina di un servizio. */
export const hasImage = (w: Work) => Boolean(w.cover || w.pages?.length || w.brandMark)

/**
 * Copertina del lavoro. Dove le immagini non ci sono ancora non inventa nulla:
 * mostra il logo del cliente (o il nome) su un pannello scuro.
 */
export function WorkCover({ work, className = "", eager, tiles = 2 }: { work: Work; className?: string; eager?: boolean; tiles?: number }) {
  const shot = work.cover ?? work.pages?.[0]?.src
  const zoom = "transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
  // poster: più mockup affiancati a tutta altezza, si tagliano solo i bordi del muro
  if (work.collage && work.collage.length > 1) {
    const list = work.collage.slice(0, Math.max(2, tiles))
    return (
      <div className={`relative flex overflow-hidden bg-[#141416] ${className}`}>
        {list.map((src, i) => (
          <div key={src} className={`relative min-w-0 flex-1 overflow-hidden ${i >= 2 ? "hidden md:block" : ""}`}>
            <img
              src={src.replace(/width=\d+/, "width=900")}
              alt={i === 0 ? work.title : ""}
              loading={eager ? "eager" : "lazy"}
              decoding="async"
              draggable={false}
              className={`absolute inset-0 h-full w-full object-cover ${zoom}`}
            />
          </div>
        ))}
      </div>
    )
  }
  // copertina intera, sul suo stesso colore di fondo
  if (work.cover && work.coverBg) {
    return (
      <div className={`relative overflow-hidden ${className}`} style={{ backgroundColor: work.coverBg }}>
        <img
          src={work.cover}
          alt={work.title}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          className={`absolute inset-0 h-full w-full object-contain ${zoom}`}
        />
      </div>
    )
  }
  if (shot) {
    return (
      <div className={`relative overflow-hidden bg-[#141416] ${className}`}>
        <img
          src={shot}
          alt={work.title}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          className={`absolute inset-0 h-full w-full object-cover ${work.cover ? "" : "object-top"} transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]`}
        />
      </div>
    )
  }
  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-[#141416] ${className}`}>
      <div
        aria-hidden
        className="absolute inset-0 opacity-60 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: "radial-gradient(55% 55% at 50% 55%, rgba(227,245,3,0.09), transparent 70%)" }}
      />
      {work.brandMark ? (
        <Logo className="relative h-12 md:h-16" />
      ) : work.logo ? (
        <img
          src={work.logo}
          alt={work.title}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          className="relative max-h-[28%] w-auto max-w-[58%] object-contain transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
        />
      ) : (
        <div className="relative px-8 text-center text-2xl font-semibold tracking-[-0.04em] text-white/90 md:text-3xl">{work.title}</div>
      )}
      {!work.brandMark && work.kind !== "Studio" ? (
        <span className="absolute bottom-4 left-5 text-xs text-white/35">Immagini in arrivo</span>
      ) : null}
    </div>
  )
}

/** Card del lavoro: copertina, titolo che scivola, una riga di dettagli. */
export function WorkCard({ work }: { work: Work }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const { active } = useActive(ref as RefObject<HTMLElement>)
  return (
    <a ref={ref} href={to(`/lavori/${work.slug}`)} className="group block">
      <WorkCover work={work} className="aspect-[4/3] rounded-[22px] border border-white/10" />
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <motion.h3
          animate={{ x: active ? 6 : 0, color: active ? "#e3f503" : "#ffffff" }}
          transition={{ type: "spring", stiffness: 320, damping: 32 }}
          className="text-xl font-semibold tracking-[-0.03em] md:text-2xl"
        >
          {work.title}
        </motion.h3>
        {work.year ? <span className="shrink-0 text-sm tabular-nums text-white/35">{work.year}</span> : null}
      </div>
      <div className="mt-1 text-sm text-white/50">{work.services.map((s) => serviceBySlug(s)?.title).join(", ")}</div>
    </a>
  )
}

/** Anteprima che segue il cursore (solo mouse, niente con "riduci movimento"). */
export function CursorPreview({ work }: { work: Work | null }) {
  const canHover = useCanHover()
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 })
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (!canHover || reduce) return
    const move = (e: PointerEvent) => (x.set(e.clientX), y.set(e.clientY), setOn(true))
    window.addEventListener("pointermove", move)
    return () => window.removeEventListener("pointermove", move)
  }, [x, y, canHover, reduce])
  if (!canHover || reduce || !on) return null
  return (
    <motion.div style={{ x: sx, y: sy }} className="pointer-events-none fixed left-0 top-0 z-40">
      <AnimatePresence>
        {work ? (
          <motion.div
            key={work.slug}
            initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-8 top-8 w-[20rem]"
          >
            <WorkCover work={work} eager className="aspect-[4/3] rounded-[18px] border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,.6)]" />
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.div>
  )
}
