import { useEffect, useRef, useState } from "react"
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion"

/**
 * Screenshot di un sito dentro una cornice da browser.
 * Niente scroll interno (bloccava la pagina): la cornice resta ferma sullo schermo
 * e l'immagine scorre dentro mentre si scorre la pagina, al doppio della rotella.
 * Se l'immagine è più bassa della cornice, la cornice si adatta e non scorre.
 */
export function SiteShot({ src, label }: { src: string; label: string }) {
  const frame = useRef<HTMLDivElement>(null)
  const img = useRef<HTMLImageElement>(null)
  const [imgH, setImgH] = useState(0)
  const [vh, setVh] = useState(() => (typeof window === "undefined" ? 800 : window.innerHeight))
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = img.current
    if (!el) return
    const measure = () => setImgH(el.offsetHeight)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    const onResize = () => setVh(window.innerHeight)
    window.addEventListener("resize", onResize)
    return () => {
      ro.disconnect()
      window.removeEventListener("resize", onResize)
    }
  }, [src])

  const viewH = imgH ? Math.min(imgH, Math.round(vh * 0.7)) : Math.round(vh * 0.7)
  const travel = Math.max(0, imgH - viewH)
  const pinned = !reduce && travel > 0
  const head = 36 + 24 // barra + padding
  const top = Math.max(72, Math.round((vh - viewH - head) / 2))

  const { scrollYProgress } = useScroll({ target: frame, offset: [`start ${top}px`, `end ${top + viewH + head}px`] })
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.4 })
  // la corsa è un valore animabile: si aggiorna quando l'immagine finisce di caricare
  const travelMV = useMotionValue(travel)
  useEffect(() => travelMV.set(travel), [travel, travelMV])
  const y = useTransform([smooth, travelMV], ([p, t]: number[]) => -p * t)

  return (
    <div ref={frame} style={pinned ? { height: viewH + head + Math.round(travel / 2) } : undefined}>
      <div
        className={`overflow-hidden rounded-[22px] border border-white/10 bg-[#141416] p-2 md:p-3 ${pinned ? "sticky" : ""}`}
        style={pinned ? { top } : undefined}
      >
        <div className="flex h-9 items-center gap-1.5 px-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="ml-3 truncate text-sm text-white/40">{label}</span>
        </div>
        <div className="relative overflow-hidden rounded-[14px] bg-black" style={{ height: viewH }}>
          <motion.img
            ref={img}
            src={src}
            alt={label}
            loading="lazy"
            decoding="async"
            draggable={false}
            onLoad={() => img.current && setImgH(img.current.offsetHeight)}
            style={reduce ? undefined : { y }}
            className="absolute inset-x-0 top-0 block w-full will-change-transform"
          />
        </div>
      </div>
    </div>
  )
}
