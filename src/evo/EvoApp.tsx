import { Suspense, lazy, useEffect, useRef } from "react"
import Lenis from "lenis"
import { Routes, Route, useLocation, useNavigate, useNavigationType } from "react-router-dom"
import { motion, useReducedMotion } from "framer-motion"

import { Navbar } from "./components/Navbar"
import { BackToTop } from "./components/BackToTop"
import { Noise } from "./components/Noise"
import { Backdrop } from "./components/Backdrop"
import { CookieBanner } from "./components/CookieBanner"
import { Footer } from "./sections/Footer"
import { BASE } from "./data"
import { HomePage, NotFound, ServicePage, ServicesPage, StudioPage, WorkDetailPage, WorkPage } from "./pages"

const PrivacyPolicyPage = lazy(() => import("../pages/PrivacyPolicyPage").then((m) => ({ default: m.PrivacyPolicyPage })))

/**
 * Sito di BnsStudio: home con lo stesso aspetto e le stesse animazioni
 * del sito precedente, più le pagine Lavori, Servizi e Studio.
 */

const OFFSET = -80

function Page({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion()
  if (reduce) return <>{children}</>
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  )
}

export default function EvoApp() {
  const location = useLocation()
  const navigate = useNavigate()
  const navType = useNavigationType()
  const lenisRef = useRef<Lenis | null>(null)
  const positions = useRef(new Map<string, number>())

  useEffect(() => {
    const previous = window.history.scrollRestoration
    window.history.scrollRestoration = "manual"
    return () => {
      window.history.scrollRestoration = previous
    }
  }, [])

  // Smooth scroll con Lenis, come sul sito attuale, + link interni senza ricaricare la pagina.
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 1, smoothWheel: true, syncTouch: false } as any)
    lenisRef.current = lenis
    window.__lenis = lenis
    let raf = 0
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as HTMLElement | null)?.closest("a") as HTMLAnchorElement | null
      if (!a || a.target === "_blank") return
      const href = a.getAttribute("href") || ""
      const [path, hash] = href.split("#")
      const local = href.startsWith("#")
      // solo link interni (iniziano con "/"): gli esterni e lo shop si aprono normalmente
      if (!local && (!path.startsWith("/") || path.startsWith("//"))) return

      // ancora nella pagina corrente: scorre fin lì
      if (hash !== undefined && (local || path === window.location.pathname)) {
        const el = document.getElementById(hash)
        if (el) {
          e.preventDefault()
          lenis.scrollTo(el, { offset: OFFSET, duration: 1.15 })
          history.replaceState(history.state, "", `${window.location.pathname}#${hash}`)
          return
        }
      }
      if (local) return
      e.preventDefault()
      navigate(href)
    }
    document.addEventListener("click", onClick)
    return () => {
      document.removeEventListener("click", onClick)
      cancelAnimationFrame(raf)
      lenis.destroy()
      lenisRef.current = null
      delete window.__lenis
    }
  }, [navigate])

  // Ricorda la posizione di ogni pagina: tornando indietro riprendi da dove eri.
  useEffect(() => {
    const key = location.key
    const save = () => positions.current.set(key, window.scrollY)
    window.addEventListener("scroll", save, { passive: true })
    return () => {
      save()
      window.removeEventListener("scroll", save)
    }
  }, [location.key])

  useEffect(() => {
    const lenis = lenisRef.current
    const go = (y: number) => {
      lenis?.resize()
      if (lenis) lenis.scrollTo(y, { immediate: true, force: true })
      else window.scrollTo(0, y)
    }
    const timers: number[] = []
    if (location.hash) {
      // arrivo da un'altra pagina su un'ancora (es. Contatti): aspetta il montaggio
      const id = location.hash.slice(1)
      go(0)
      timers.push(
        window.setTimeout(() => {
          const el = document.getElementById(id)
          if (el && lenis) lenis.scrollTo(el, { offset: OFFSET, duration: 1.15 })
        }, 350),
      )
    } else if (navType === "POP" && positions.current.has(location.key)) {
      const target = positions.current.get(location.key)!
      for (let i = 0; i < 12; i++) timers.push(window.setTimeout(() => go(target), i * 60))
    } else {
      go(0)
    }
    return () => timers.forEach(clearTimeout)
  }, [location.key])

  return (
    <div className="min-h-screen bg-ink text-white">
      <Backdrop />
      <Noise />
      <Navbar />

      <Page key={location.pathname}>
        <Routes location={location}>
          <Route path={BASE || "/"} element={<HomePage />} />
          <Route path={`${BASE}/lavori`} element={<WorkPage />} />
          <Route path={`${BASE}/lavori/:slug`} element={<WorkDetailPage />} />
          <Route path={`${BASE}/servizi`} element={<ServicesPage />} />
          <Route path={`${BASE}/servizi/:slug`} element={<ServicePage />} />
          <Route path={`${BASE}/studio`} element={<StudioPage />} />
          <Route
            path="/privacy"
            element={
              <Suspense fallback={null}>
                <PrivacyPolicyPage />
              </Suspense>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Page>

      <Footer />
      <BackToTop />
      <CookieBanner />
    </div>
  )
}
