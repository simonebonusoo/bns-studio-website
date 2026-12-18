import { lazy, Suspense } from "react"
import type Lenis from "lenis"
import { Navigate, useLocation } from "react-router-dom"

import EvoApp from "./evo/EvoApp"

// Sito precedente, caricato solo per le pagine che ne fanno ancora parte.
const LegacySite = lazy(() => import("./LegacySite"))

declare global {
  interface Window {
    __lenis?: Lenis
  }
}

export default function App() {
  const { pathname, search, hash } = useLocation()

  // i vecchi indirizzi dell'anteprima portano alle pagine definitive
  if (pathname === "/evoluzione" || pathname.startsWith("/evoluzione/")) {
    return <Navigate to={(pathname.slice("/evoluzione".length) || "/") + search + hash} replace />
  }
  if (pathname === "/motion-lab") {
    return (
      <Suspense fallback={<div className="min-h-screen bg-ink" />}>
        <LegacySite />
      </Suspense>
    )
  }
  return <EvoApp />
}
