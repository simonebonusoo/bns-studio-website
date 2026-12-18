import { useMemo, useRef, useState, type ReactNode, type RefObject } from "react"
import { useParams } from "react-router-dom"
import { motion } from "framer-motion"

import { SiteShot } from "./SiteShot"
import { TipTechShowcase } from "./TipTechShowcase"
import { Container } from "./components/Container"
import { Reveal } from "./components/Reveal"
import { useActive } from "./components/motion"
import { Hero } from "./sections/Hero"
import { TrustedBrands } from "./sections/TrustedBrands"
import { Process } from "./sections/Process"
import { Studio } from "./sections/Studio"
import { Stats } from "./sections/Stats"
import { Team } from "./sections/Team"
import { Services } from "./sections/Services"
import { ForEveryone } from "./sections/ForEveryone"
import { ShopCTA } from "./sections/ShopCTA"
import { Contact } from "./sections/Contact"
import { SelectedWork } from "./SelectedWork"
import { BrandCover, BrandKit } from "./BrandKit"
import { BRANDS } from "./brand"
import {
  AREAS,
  SERVICES,
  WORKS,
  nextWork,
  serviceBySlug,
  servicesIn,
  to,
  workBySlug,
  worksFor,
  type Service,
  type ServiceSlug,
  type Work,
} from "./data"
import { ArrowLink, BackLink, BlockTitle, CursorPreview, PageHead, RowArrow, WorkCard, WorkCover, hasImage, kindLabel } from "./ui"

/* ------------------------------------------------------------------ */
/* Home: identica al sito attuale, più i lavori selezionati            */
/* ------------------------------------------------------------------ */

export function HomePage() {
  return (
    <main id="top">
      <Hero />
      <TrustedBrands />
      <Process />
      <Studio />
      <Stats />
      <SelectedWork />
      <ForEveryone />
      <Services />
      <Contact />
      <ShopCTA />
    </main>
  )
}

/* ------------------------------------------------------------------ */
/* Lavori                                                              */
/* ------------------------------------------------------------------ */

type View = "lista" | "griglia"

function useDefaultView(): [View, (v: View) => void] {
  const [view, setView] = useState<View>(() => {
    const saved = sessionStorage.getItem("evo-work-view") as View | null
    if (saved) return saved
    return window.matchMedia("(min-width: 768px) and (hover: hover)").matches ? "lista" : "griglia"
  })
  return [view, (v) => (sessionStorage.setItem("evo-work-view", v), setView(v))]
}

/** Filtri: testo semplice, il selezionato diventa bianco con una sottolineatura lime che scivola. */
function Tabs<T extends string>({ value, options, onChange, id }: { value: T; options: { v: T; label: string; n?: number }[]; onChange: (v: T) => void; id: string }) {
  return (
    <div className="-mx-4 flex gap-6 overflow-x-auto px-4 [scrollbar-width:none] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
      {options.map((o) => {
        const on = o.v === value
        return (
          <button
            key={o.v}
            type="button"
            onClick={() => onChange(o.v)}
            className={`relative shrink-0 pb-3 text-base transition-colors ${on ? "text-white" : "text-white/45 hover:text-white/80"}`}
          >
            {o.label}
            {o.n !== undefined ? <sup className="ml-1 text-[11px] tabular-nums text-white/35">{o.n}</sup> : null}
            {on ? <motion.span layoutId={id} transition={{ type: "spring", stiffness: 420, damping: 36 }} className="absolute inset-x-0 bottom-0 h-px bg-[#e3f503]" /> : null}
          </button>
        )
      })}
    </div>
  )
}

function WorkRow({ work, onEnter }: { work: Work; onEnter: () => void }) {
  return (
    <a
      href={to(`/lavori/${work.slug}`)}
      onPointerEnter={onEnter}
      className="group grid grid-cols-[1fr_auto] items-baseline gap-4 border-b border-white/10 py-6 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,0.8fr)_4rem] md:py-7"
    >
      <span className="text-2xl font-semibold tracking-[-0.035em] text-white transition-[color,transform] duration-300 group-hover:translate-x-1.5 group-hover:text-[#e3f503] md:text-[2rem]">
        {work.title}
      </span>
      <span className="hidden text-white/55 md:block">{work.services.map((s) => serviceBySlug(s)?.title).join(", ")}</span>
      <span className="hidden text-white/40 md:block">{work.kind === "Cliente" ? work.type : kindLabel(work)}</span>
      <span className="text-right tabular-nums text-white/35">{work.year}</span>
    </a>
  )
}

function WorkList({ works }: { works: Work[] }) {
  const [hover, setHover] = useState<Work | null>(null)
  return (
    <div onPointerLeave={() => setHover(null)}>
      <CursorPreview work={hover} />
      <div className="hidden grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,0.8fr)_4rem] gap-4 border-b border-white/10 pb-3 text-sm text-white/35 md:grid">
        <span>Progetto</span>
        <span>Servizi</span>
        <span>Tipo</span>
        <span className="text-right">Anno</span>
      </div>
      {works.map((w) => (
        <WorkRow key={w.slug} work={w} onEnter={() => setHover(w)} />
      ))}
    </div>
  )
}

export function WorkPage() {
  const [filter, setFilter] = useState<"tutti" | ServiceSlug>("tutti")
  const [view, setView] = useDefaultView()
  const list = filter === "tutti" ? WORKS : worksFor(filter)
  const options = [
    { v: "tutti" as const, label: "Tutti", n: WORKS.length },
    ...SERVICES.map((s) => ({ v: s.slug, label: s.title, n: worksFor(s.slug).length })),
  ]
  return (
    <main>
      <Container>
        <PageHead
          title={
            <>
              Lavori<span className="text-[#e3f503]">.</span>
            </>
          }
          text="Poster, identità visive, siti e software. Progetti dello studio e lavori per i clienti."
        />
        <div className="flex items-end justify-between gap-8 border-b border-white/10">
          <Tabs id="evo-filter" value={filter} onChange={setFilter} options={options} />
          <div className="hidden pb-3 md:block">
            <div className="flex gap-1 rounded-lg border border-white/10 p-1">
              {(["lista", "griglia"] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setView(v)}
                  className={`relative rounded-md px-3 py-1 text-sm capitalize transition-colors ${view === v ? "text-black" : "text-white/55 hover:text-white"}`}
                >
                  {view === v ? <motion.span layoutId="evo-view" className="absolute inset-0 rounded-md bg-white" transition={{ type: "spring", stiffness: 420, damping: 36 }} /> : null}
                  <span className="relative">{v}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="pb-28 pt-8">
          {view === "lista" ? (
            <WorkList works={list} />
          ) : (
            <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((w, i) => (
                <Reveal key={w.slug} delay={0.04 * (i % 3)}>
                  <WorkCard work={w} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </Container>
    </main>
  )
}

/* ------------------------------------------------------------------ */
/* Scheda del lavoro                                                   */
/* ------------------------------------------------------------------ */

function Fact({ k, children }: { k: string; children: ReactNode }) {
  return (
    <div className="border-t border-white/10 py-4">
      <dt className="text-sm text-white/40">{k}</dt>
      <dd className="mt-1 text-white/85">{children}</dd>
    </div>
  )
}

export function WorkDetailPage() {
  const { slug } = useParams()
  const work = workBySlug(slug)
  if (!work) return <NotFound />
  const { work: next, service } = nextWork(work)

  return (
    <main>
      <Container>
        <div className="pb-10 pt-10 md:pb-14 md:pt-16">
          <div className="mb-10 md:mb-14">
            <BackLink href={to("/lavori")}>Lavori</BackLink>
          </div>
          <Reveal>
            <h1 className="text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-8xl">{work.title}</h1>
          </Reveal>
          <Reveal delay={0.06}>
            <div className="mt-8 grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
              <p className="max-w-2xl text-xl leading-relaxed text-white/70 md:text-2xl md:leading-snug">{work.summary}</p>
              <p className="text-white/45 md:text-right">
                {kindLabel(work)}
                {work.year ? `, ${work.year}` : ""}
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal>
          {BRANDS[work.slug] ? (
            <BrandCover slug={work.slug} title={work.title} />
          ) : (
            <WorkCover work={work} eager tiles={3} className="aspect-[4/3] rounded-[28px] border border-white/10 md:aspect-[16/8]" />
          )}
        </Reveal>

        <div className="grid gap-14 py-16 md:grid-cols-[17rem_minmax(0,1fr)] md:gap-20 md:py-24">
          <aside className="md:sticky md:top-28 md:self-start">
            <dl>
              <Fact k="Servizi">
                <span className="flex flex-col gap-0.5">
                  {work.services.map((s) => (
                    <a key={s} href={to(`/servizi/${s}`)} className="w-fit transition-colors hover:text-[#e3f503]">
                      {serviceBySlug(s)?.title}
                    </a>
                  ))}
                </span>
              </Fact>
              <Fact k="Progetto">{work.kind === "Cliente" ? work.type : kindLabel(work)}</Fact>
              {work.year ? <Fact k="Anno">{work.year}</Fact> : null}
              {work.status ? <Fact k="Stato">{work.status}</Fact> : null}
              {work.facts?.map((f) => (
                <Fact key={f.k} k={f.k}>
                  {f.v}
                </Fact>
              ))}
              {work.deliverables?.length ? <Fact k="Lavoro svolto">{work.deliverables.join(", ")}</Fact> : null}
            </dl>
            <div className="mt-8 flex flex-col items-start gap-3 border-t border-white/10 pt-8">
              {work.link ? <ArrowLink href={work.link.href}>{work.link.label}</ArrowLink> : null}
              <ArrowLink href={to("#contatti")} variant={work.link ? "ghost" : "primary"}>
                Richiedi un progetto simile
              </ArrowLink>
            </div>
          </aside>

          <div className="min-w-0">
            {work.body.map((p, i) => (
              <Reveal key={i} delay={0.04 * i}>
                <p className={`mb-6 max-w-2xl leading-relaxed ${i === 0 ? "text-xl text-white/85 md:text-2xl md:leading-snug" : "text-lg text-white/65"}`}>{p}</p>
              </Reveal>
            ))}

            {work.directions ? (
              <div className="mt-16">
                <Reveal>
                  <BlockTitle>{work.directionsTitle}</BlockTitle>
                </Reveal>
                <div className="mt-8 grid gap-10 border-t border-white/10 pt-8 sm:grid-cols-2">
                  {work.directions.map((d, i) => (
                    <Reveal key={d.t} delay={0.05 * i}>
                      <span className="text-sm tabular-nums text-[#e3f503]">0{i + 1}</span>
                      <h3 className="mt-2 text-xl font-semibold tracking-[-0.02em]">{d.t}</h3>
                      <p className="mt-2 leading-relaxed text-white/55">{d.d}</p>
                    </Reveal>
                  ))}
                </div>
              </div>
            ) : null}

            {work.pages?.length ? (
              <div className="mt-16 grid gap-6">
                {work.pages.map((p) => (
                  <Reveal key={p.src}>
                    <SiteShot src={p.src} label={p.label} />
                  </Reveal>
                ))}
              </div>
            ) : null}

            {work.gallery?.length ? (
              <div className="mt-16 grid gap-4 sm:grid-cols-2">
                {work.gallery.map((g) => (
                  <Reveal key={g}>
                    <img src={g} alt={work.title} loading="lazy" decoding="async" className="w-full rounded-[22px] border border-white/10" />
                  </Reveal>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </Container>

      {work.slug === "tiptech" ? <TipTechShowcase /> : null}
      <BrandKit slug={work.slug} title={work.title} />

      <a href={to(`/lavori/${next.slug}`)} className="group block border-t border-white/10">
        <Container>
          <div className="grid items-center gap-8 py-16 md:grid-cols-[1fr_22rem] md:py-24">
            <div>
              <p className="text-base text-white/45">{service ? `Prossimo lavoro in ${service.title}` : "Prossimo lavoro"}</p>
              <div className="mt-3 text-5xl font-semibold tracking-[-0.045em] text-white transition-colors duration-300 group-hover:text-[#e3f503] md:text-8xl">
                {next.title}
                <span className="ml-4 inline-block transition-transform duration-500 group-hover:translate-x-3">→</span>
              </div>
            </div>
            <WorkCover work={next} className="aspect-[4/3] rounded-[22px] border border-white/10" />
          </div>
        </Container>
      </a>
    </main>
  )
}

/* ------------------------------------------------------------------ */
/* Servizi                                                             */
/* ------------------------------------------------------------------ */

const AREA_NOTE: Record<Service["area"], string> = {
  Creative: "L'immagine di un brand: grafica, poster, identità.",
  Digital: "Siti, e-commerce e strumenti su misura.",
}

/** Copertina di un servizio: il primo lavoro collegato che ha un'immagine vera. */
const serviceCover = (s: Service) => {
  const works = worksFor(s.slug)
  return works.find((w) => w.cover || w.pages?.length) ?? works.find(hasImage) ?? works[0]
}

function ServiceRow({ s, onEnter }: { s: Service; onEnter: () => void }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const { active } = useActive(ref as RefObject<HTMLElement>)
  const n = worksFor(s.slug).length
  return (
    <a
      ref={ref}
      href={to(`/servizi/${s.slug}`)}
      onPointerEnter={onEnter}
      className="grid grid-cols-[1fr_auto] items-center gap-6 border-b border-white/10 py-8 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_6rem_auto] md:py-10"
    >
      <span>
        <motion.span
          animate={{ x: active ? 8 : 0, color: active ? "#e3f503" : "#ffffff" }}
          transition={{ type: "spring", stiffness: 320, damping: 32 }}
          className="block text-3xl font-semibold tracking-[-0.045em] md:text-5xl"
        >
          {s.title}
        </motion.span>
        <span className="mt-2 block text-white/50 md:hidden">{s.line}</span>
      </span>
      <span className="hidden text-lg text-white/55 md:block">{s.line}</span>
      <span className="hidden tabular-nums text-white/35 md:block">{n} lavori</span>
      <RowArrow active={active} />
    </a>
  )
}

export function ServicesPage() {
  const [hover, setHover] = useState<Work | null>(null)
  return (
    <main>
      <Container>
        <PageHead
          title={
            <>
              Cosa <span className="text-[#e3f503]">costruiamo</span>
            </>
          }
          text="Quattro servizi in due aree. Ognuno con i lavori che lo raccontano."
        />
        <div className="pb-28" onPointerLeave={() => setHover(null)}>
          <CursorPreview work={hover} />
          {AREAS.map((area) => (
            <section key={area} id={area.toLowerCase()} className="grid scroll-mt-28 gap-4 border-t border-white/10 pt-8 md:grid-cols-[16rem_minmax(0,1fr)] md:gap-10 [&+&]:mt-16">
              <Reveal>
                <h2 className="text-2xl font-semibold tracking-[-0.03em]">{area}</h2>
                <p className="mt-2 max-w-[14rem] text-white/45">{AREA_NOTE[area]}</p>
              </Reveal>
              <div className="md:-mt-10">
                {servicesIn(area).map((s) => (
                  <ServiceRow key={s.slug} s={s} onEnter={() => setHover(serviceCover(s) ?? null)} />
                ))}
              </div>
            </section>
          ))}
        </div>
      </Container>
    </main>
  )
}

function OtherService({ s }: { s: Service }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const { active } = useActive(ref as RefObject<HTMLElement>)
  return (
    <a
      ref={ref}
      href={to(`/servizi/${s.slug}`)}
      className="flex h-full flex-col justify-between gap-10 rounded-[22px] border border-white/10 bg-[#141416] p-6 transition-colors duration-300 hover:border-white/20 md:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="text-white/40">{s.area}</span>
        <RowArrow active={active} />
      </div>
      <div>
        <div className={`text-2xl font-semibold tracking-[-0.035em] transition-colors md:text-3xl ${active ? "text-[#e3f503]" : "text-white"}`}>{s.title}</div>
        <p className="mt-2 text-white/50">{s.line}</p>
      </div>
    </a>
  )
}

export function ServicePage() {
  const { slug } = useParams()
  const service = serviceBySlug(slug)
  const works = useMemo(() => (service ? worksFor(service.slug) : []), [service])
  if (!service) return <NotFound />
  const cover = serviceCover(service)
  const others = SERVICES.filter((s) => s.slug !== service.slug)

  return (
    <main>
      <Container>
        <div className="pb-16 pt-10 md:pb-24 md:pt-16">
          <div className="mb-10 md:mb-14">
            <BackLink href={to("/servizi")}>Servizi</BackLink>
          </div>
          <div className="grid gap-12 md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] md:items-end md:gap-16">
            <div>
              <Reveal>
                <p className="mb-4 text-base text-white/45">{service.area}</p>
                <h1 className="text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-7xl lg:text-8xl">{service.title}</h1>
              </Reveal>
              <Reveal delay={0.06}>
                <p className="mt-8 max-w-xl text-xl leading-relaxed text-white/70">{service.desc}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="mt-10 flex flex-wrap gap-3">
                  <ArrowLink href={to("#contatti")}>Richiedi un progetto</ArrowLink>
                  {works.length ? (
                    <ArrowLink href="#lavori-servizio" variant="ghost">
                      Vedi i lavori
                    </ArrowLink>
                  ) : null}
                </div>
              </Reveal>
            </div>
            {cover ? (
              <Reveal delay={0.08}>
                <a href={to(`/lavori/${cover.slug}`)} className="group block">
                  <WorkCover work={cover} eager className="aspect-[4/3] rounded-[28px] border border-white/10" />
                  <p className="mt-3 text-sm text-white/40 transition-colors group-hover:text-white/70">{cover.title}</p>
                </a>
              </Reveal>
            ) : null}
          </div>
        </div>

        <section className="grid gap-8 border-t border-white/10 py-14 md:grid-cols-[16rem_minmax(0,1fr)] md:gap-10 md:py-20">
          <Reveal>
            <BlockTitle>Cosa include</BlockTitle>
          </Reveal>
          <ul className="grid sm:grid-cols-2 sm:gap-x-10">
            {service.includes.map((x, i) => (
              <Reveal key={x} delay={0.03 * i}>
                <li className="flex items-baseline gap-4 border-b border-white/10 py-5 text-lg text-white/85 md:text-xl">
                  <span className="w-6 shrink-0 text-sm tabular-nums text-white/30">{String(i + 1).padStart(2, "0")}</span>
                  {x}
                </li>
              </Reveal>
            ))}
          </ul>
        </section>

        <section id="lavori-servizio" className="scroll-mt-28 border-t border-white/10 py-14 md:py-20">
          <Reveal>
            <BlockTitle count={works.length}>Lavori</BlockTitle>
          </Reveal>
          {works.length ? (
            <div className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {works.map((w, j) => (
                <Reveal key={w.slug} delay={0.04 * (j % 3)}>
                  <WorkCard work={w} />
                </Reveal>
              ))}
            </div>
          ) : (
            <p className="mt-6 max-w-md leading-relaxed text-white/55">I lavori di questo servizio sono in preparazione.</p>
          )}
        </section>

        <section className="border-t border-white/10 py-14 md:py-20">
          <Reveal>
            <BlockTitle>Altri servizi</BlockTitle>
          </Reveal>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {others.map((s, i) => (
              <Reveal key={s.slug} delay={0.04 * i} className="h-full">
                <OtherService s={s} />
              </Reveal>
            ))}
          </div>
        </section>
      </Container>
      <Contact />
    </main>
  )
}

/* ------------------------------------------------------------------ */
/* Studio: le sezioni del sito attuale riunite in una pagina           */
/* ------------------------------------------------------------------ */

export function StudioPage() {
  return (
    <main>
      <Studio />
      <Stats />
      <Process />
      <div id="team" className="relative scroll-mt-24">
        <Team />
      </div>
      <Contact />
    </main>
  )
}

export function NotFound() {
  return (
    <main>
      <Container>
        <PageHead title="Pagina non trovata." text="Il link potrebbe essere cambiato.">
          <div className="mt-10">
            <ArrowLink href={to()}>Torna alla home</ArrowLink>
          </div>
        </PageHead>
        <div className="h-[30vh]" />
      </Container>
    </main>
  )
}
