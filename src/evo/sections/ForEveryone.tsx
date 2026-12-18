import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Container } from "../components/Container"
import { Reveal } from "../components/Reveal"
import { WORKS, to } from "../data"

/**
 * "Ce n'è per tutti": i tipi di realtà per cui lo studio ha lavorato.
 * Si sceglie una categoria e compaiono i loghi dei lavori, ognuno porta alla sua scheda.
 */
const GROUPS = [
  { id: "bar", label: "Bar e locali", note: "Caffetterie, cocktail bar, birrerie.", slugs: ["monnalisa-cocktail-bar", "mamo-cafe", "maltos-birreria-artigianale"] },
  {
    id: "imprese",
    label: "Imprese e attività",
    note: "Servizi, costruzioni, viaggi, sicurezza, barbieri.",
    slugs: ["br-service", "zuccala-giacomo", "agm-viaggi", "k9-security", "samurai-barber-shop", "omikami", "bacino-grande"],
  },
  { id: "comunita", label: "Collettivi e comunità", note: "Podcast, festival, spazi culturali.", slugs: ["umani-project", "sora-street-art", "terzo-spazio"] },
  { id: "online", label: "Divulgazione online", note: "Blog, piattaforme e progetti editoriali.", slugs: ["tiptech", "chemhub", "leggi-oltre"] },
  { id: "sport", label: "Sport", note: "Squadre di calcio e i loro stemmi.", slugs: ["racale-calcio", "nardo-calcio", "copertino-calcio"] },
].map((g) => ({ ...g, works: g.slugs.map((s) => WORKS.find((w) => w.slug === s)).filter((w) => !!w) }))

export function ForEveryone() {
  const [active, setActive] = useState(GROUPS[0].id)
  const group = GROUPS.find((g) => g.id === active) ?? GROUPS[0]

  return (
    <section id="per-tutti" className="scroll-mt-24 border-t border-white/10 py-20 md:py-32" aria-labelledby="per-tutti-title">
      <Container>
        <Reveal>
          <p className="text-base text-white/45">Per chi lavoro</p>
          <h2 id="per-tutti-title" className="mt-3 text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-8xl">
            Ce n'è per tutti.
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/60">
            Dal bar sotto casa alla squadra del paese, dall'impresa al blog. Scegli chi sei e guarda cosa ho fatto per chi ti somiglia.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-16">
          {/* categorie */}
          <div role="tablist" aria-label="Categorie" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:block md:overflow-visible md:px-0">
            {GROUPS.map((g, i) => {
              const on = g.id === active
              return (
                <button
                  key={g.id}
                  role="tab"
                  aria-selected={on}
                  type="button"
                  onClick={() => setActive(g.id)}
                  className={`group shrink-0 rounded-full border px-4 py-2 text-sm transition-colors md:flex md:w-full md:items-baseline md:gap-4 md:rounded-none md:border-0 md:border-t md:border-white/10 md:px-0 md:py-5 md:text-left ${
                    on ? "border-[#e3f503] bg-[#e3f503] text-black md:bg-transparent md:text-[#e3f503]" : "border-white/15 text-white/70 hover:text-white"
                  }`}
                >
                  <span className="hidden w-8 shrink-0 text-sm tabular-nums text-white/35 md:inline">0{i + 1}</span>
                  <span className="md:text-4xl md:font-semibold md:tracking-[-0.04em] lg:text-5xl">{g.label}</span>
                  <span className="hidden text-base tabular-nums text-white/35 md:ml-auto md:inline">{g.works.length}</span>
                </button>
              )
            })}
          </div>

          {/* loghi della categoria */}
          <div className="min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <p className="text-white/50">{group.note}</p>
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {group.works.map((w, i) => (
                    <motion.a
                      key={w.slug}
                      href={to(`/lavori/${w.slug}`)}
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.04 * i, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="group relative flex aspect-square flex-col overflow-hidden rounded-[20px] border border-white/10 bg-[#111113] transition-colors hover:border-white/30"
                    >
                      <span className="relative flex-1">
                        <img
                          src={`/evo/loghi/${w.slug}-logo.webp`}
                          alt={`Logo ${w.title}`}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          className="absolute inset-[16%] h-[68%] w-[68%] object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                        />
                      </span>
                      <span className="flex items-center justify-between gap-2 px-4 pb-3 text-sm text-white/55 transition-colors group-hover:text-white">
                        <span className="truncate">{w.title}</span>
                        <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                          →
                        </span>
                      </span>
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  )
}
