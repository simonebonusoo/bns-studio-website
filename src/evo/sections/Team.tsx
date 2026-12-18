import { useEffect, useRef, useState, type RefObject } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion"

import { Container } from "../components/Container"
import { Reveal } from "../components/Reveal"
import { CONTACTS } from "../lib/site"
import { useActive } from "../components/motion"
import { Button } from "../components/Button"

type Member = {
  name: string
  href: string
  imageUrl: string
}

// Lo studio ha un solo fondatore: niente carosello del team.
const founder: Member = {
  name: "Simone Bonuso",
  href: CONTACTS.instagram,
  imageUrl: "/team/1.webp",
}

/**
 * Ritratto in stile editoriale: niente cornice, nome in alto con una
 * lineetta verticale, foto che sale da una maschera e passa a colori
 * al passaggio del mouse (o al centro dello schermo su touch).
 */
function Portrait({ member, index }: { member: Member; index: number }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const reduce = useReducedMotion()
  const { active } = useActive(ref as RefObject<HTMLElement>)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 35%"] })
  // la persona sale dal basso dentro la cornice (solo transform + opacity)
  const imgY = useTransform(scrollYProgress, [0, 1], ["22%", "0%"])
  const imgOpacity = useTransform(scrollYProgress, [0, 0.6], [0, 1])

  return (
    <a
      ref={ref}
      href={member.href}
      target="_blank"
      rel="noreferrer"
      className="group relative block w-full max-w-[30rem]"
    >
      {/* ritratto: sfondo sfumato, la persona "esce" dal basso */}
      <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-white/[0.07] to-white/[0.01]">
        <motion.div className="absolute inset-0 will-change-transform" style={reduce ? undefined : { y: imgY, opacity: imgOpacity }}>
          <motion.div
            className="absolute inset-0"
            animate={{ scale: active ? 1.04 : 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src={member.imageUrl}
              alt={member.name}
              width={800}
              height={1000}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover object-top grayscale"
            />
            {/* livello a colori: appare solo con opacity */}
            <motion.img
              src={member.imageUrl}
              alt=""
              aria-hidden
              loading="lazy"
              decoding="async"
              animate={{ opacity: active ? 1 : 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </motion.div>
        </motion.div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0b0b0c] to-transparent" />

        {/* freccia che appare in basso */}
        <motion.span
          animate={{ opacity: active ? 1 : 0, y: active ? 0 : 12, rotate: active ? 0 : -45 }}
          transition={{ type: "spring", stiffness: 300, damping: 24 }}
          className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#e3f503] text-black"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </motion.span>
      </div>
      <span className="sr-only">Profilo {index + 1}</span>
    </a>
  )
}

/** Tiene la sezione agganciata con il fondo allo schermo: la sezione successiva le scorre sopra. */
function useStickyBottom(ref: RefObject<HTMLElement>) {
  const [top, setTop] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => setTop(Math.min(0, window.innerHeight - el.offsetHeight))
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    window.addEventListener("resize", update)
    return () => {
      ro.disconnect()
      window.removeEventListener("resize", update)
    }
  }, [ref])
  return top
}

export function Team() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const stickyTop = useStickyBottom(sectionRef as RefObject<HTMLElement>)

  // Quando la sezione Servizi sale, la sezione arretra e si scurisce (come prima).
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["end end", "end start"] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92])
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.25])

  return (
    <section
      ref={sectionRef}
      className="scroll-mt-24 pt-6 pb-12 md:sticky md:pt-8 md:pb-24"
      style={reduce ? undefined : { top: stickyTop }}
    >
      <motion.div className="will-change-transform" style={reduce ? undefined : { scale, opacity, transformOrigin: "center top" }}>
        <Container>
          <Reveal>
            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
              Simone <span className="text-[#e3f503]">Bonuso</span>
            </h2>
          </Reveal>

          <div className="mt-12 grid items-center gap-12 md:grid-cols-[minmax(0,26rem)_minmax(0,1fr)] md:gap-16 lg:grid-cols-[minmax(0,30rem)_minmax(0,1fr)]">
            <Portrait member={founder} index={0} />

            <div className="md:pb-10">
              <Reveal>
                <p className="max-w-xl text-xl leading-relaxed text-white/80 md:text-2xl">
                  Sono Simone. Studio Informatica a Roma e ho fondato BnsStudio per tenere insieme le
                  due cose che faccio: grafica e codice.
                </p>
              </Reveal>
              <Reveal delay={0.06}>
                <p className="mt-6 max-w-xl leading-relaxed text-white/55">
                  Ogni progetto lo seguo io, dal primo messaggio alla consegna: il logo, il sito o il
                  gestionale li disegna e li sviluppa la stessa persona con cui ne hai parlato.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Button href="/#contatti" text="Scrivimi">
                    Scrivimi
                  </Button>
                  <Button href={CONTACTS.instagram} variant="ghost" text="Instagram">
                    Instagram
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </motion.div>
    </section>
  )
}
