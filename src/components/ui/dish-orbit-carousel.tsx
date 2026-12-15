"use client"

import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

gsap.registerPlugin(ScrollTrigger)

/*
 * Dish Orbit Carousel — Vecchio Mori Mediterranean Coast Edition.
 * - Pure scroll-driven orbital showcase (horizontal thumbnail strip removed).
 * - Full-bleed HD Italian coastline video (Positano) bathed in luminous sunlit Mediterranean mist.
 * - Silky blurred/opacified top & bottom transitions connecting seamlessly with Hero and Galería.
 * - Zero borders anywhere; Nielsen-minimalist layout with zero repeated ratings/labels.
 */

export type Dish = {
  /** Light italic serif first title line, e.g. "Osobuco". */
  title: string
  /** Refined bold serif second title line, e.g. "Tradizionale". */
  subtitle: string
  /** Top-down circular ceramic plate cutout (transparent PNG), square. */
  image: string
  alt?: string
  /** Minimal dish ordinal, e.g. "01 / 06". */
  eyebrow?: string
  rating: number
  /** Real verified reviewer name (Google Maps). */
  chef: string
  /** Concise source under reviewer name (e.g. "Google Maps"). */
  kitchen?: string
  /** Real verified product review quote. */
  description: string
  likes: number
  ingredients?: string[]
  pairing?: string
  /** Warm Italian culinary watercolor accent (hex/rgb) for orbital arc & rating badge. */
  accent: string
}

export type DishOrbitCarouselProps = {
  dishes: Dish[]
  height?: string
  loop?: boolean
  videoBackdrop?: string
  videoPoster?: string
  primaryActionLabel?: string
  secondaryActionLabel?: string
  onPlay?: (dish: Dish, index: number) => void
  onOrder?: (dish: Dish, index: number) => void
  onChange?: (index: number) => void
  className?: string
}

// #region carousel
export function wrapIndex(i: number, n: number): number {
  if (n <= 0) return 0
  return ((Math.round(i) % n) + n) % n
}

export function stepDirection(from: number, to: number, n: number): 1 | -1 {
  if (n <= 0) return 1
  const fwd = (((to - from) % n) + n) % n
  return fwd <= n - fwd ? 1 : -1
}

export function scrollSteps(n: number, loop: boolean): number {
  return Math.max(0, loop ? n : n - 1)
}

export function segmentFor(i: number, current: number, n: number, loop: boolean): number {
  return loop && i === 0 && current > n / 2 ? n : i
}

export function fitSize(chars: number, max: number, width: number, em: number): number {
  return Math.min(max, width / (Math.max(1, chars) * em))
}

export function arcPath(a0: number, a1: number, cx: number, cy: number, r: number, w: number, steps = 48): string {
  const outer: string[] = []
  const inner: string[] = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const a = ((a0 + (a1 - a0) * t) * Math.PI) / 180
    const h = (w / 2) * Math.pow(Math.sin(Math.PI * t), 0.48)
    const c = Math.cos(a)
    const s = Math.sin(a)
    outer.push((cx + c * (r + h)).toFixed(1) + " " + (cy + s * (r + h)).toFixed(1))
    inner.push((cx + c * (r - h)).toFixed(1) + " " + (cy + s * (r - h)).toFixed(1))
  }
  return "M" + outer.join("L") + "L" + inner.reverse().join("L") + "Z"
}

export const ARC_REST = [[52, 98], [46, 120], [58, 122], [44, 102], [50, 114], [45, 118]]
export function arcRest(index: number): number[] {
  return ARC_REST[((index % ARC_REST.length) + ARC_REST.length) % ARC_REST.length]
}

export const ARC_SWEEP = [36, 148]
// #endregion

const ORBIT_X = 278
const ORBIT_Y = -430
const ORBIT_R = 684
const SCROLL_PER_DISH = 0.56
const SWING = 50

const CSS =
  ".dsh-trk{position:relative;width:100%}" +
  ".dsh-root{position:sticky;top:0;overflow:hidden;width:100%;background:#8DB9D6;color:#FFFFFF;" +
  "font-family:'Jost',system-ui,sans-serif;container-type:inline-size;-webkit-tap-highlight-color:transparent}" +
  ".dsh-root *{box-sizing:border-box}" +
  ".dsh-root:focus-visible{outline:2px solid #E5CE8E;outline-offset:-4px}" +
  // Full-bleed HD Amalfi Coast celeste sky & shimmering Mediterranean sea video (pure celeste horizon framing!)
  ".dsh-coast-wrap{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0;background:linear-gradient(180deg,#A5CEE6 0%,#6FA6CC 52%,#3E7CA6 100%)}" +
  ".dsh-coast-video{position:absolute;inset:0;width:100%;height:100%;max-width:none;object-fit:cover;object-position:88% 42%;" +
  "transform-origin:98% 42%;transform:scale(1.48);filter:blur(1.8px) saturate(1.2) brightness(.98) contrast(1.01)}" +
  // Serene Mediterranean celeste-azure atmospheric glaze (cool aerial celeste haze across headland + crisp white serif contrast)
  ".dsh-coast-wash{position:absolute;inset:0;background:" +
  "linear-gradient(108deg,rgba(136,192,228,.28) 0%,rgba(116,178,218,.16) 44%,rgba(44,110,156,.18) 100%)," +
  "radial-gradient(ellipse 46% 52% at 52% 48%,rgba(34,88,128,.24) 0%,rgba(44,104,146,.12) 58%,rgba(44,104,146,0) 100%)," +
  "linear-gradient(180deg,rgba(134,190,226,.2) 0%,rgba(56,120,164,.22) 48%,rgba(26,80,120,.32) 100%)}" +
  // Silky top & bottom mist curtains: sunlit cloud-ivory dissolve from Hero (#F4F7FA) into celeste sky,
  // and cinema-grade optical blur + cubic-eased deep cypress-olive melt into Galería (#183526)
  ".dsh-top-mist{position:absolute;top:0;left:0;right:0;height:19%;pointer-events:none;z-index:2;" +
  "background:linear-gradient(to bottom,#F4F7FA 0%,rgba(244,247,250,.88) 16%,rgba(232,242,248,.42) 52%,rgba(232,242,248,0) 100%)}" +
  ".dsh-top-blur{position:absolute;top:0;left:0;right:0;height:14%;pointer-events:none;z-index:1;" +
  "-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);" +
  "-webkit-mask-image:linear-gradient(to bottom,#000 0%,rgba(0,0,0,.48) 45%,transparent 100%);" +
  "mask-image:linear-gradient(to bottom,#000 0%,rgba(0,0,0,.48) 45%,transparent 100%)}" +
  ".dsh-bottom-blur{position:absolute;left:0;right:0;bottom:-2px;height:clamp(220px,30vh,340px);pointer-events:none;z-index:5;" +
  "-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);" +
  "-webkit-mask-image:linear-gradient(to bottom,transparent 0%,rgba(0,0,0,.18) 28%,rgba(0,0,0,.62) 62%,#000 90%,#000 100%);" +
  "mask-image:linear-gradient(to bottom,transparent 0%,rgba(0,0,0,.18) 28%,rgba(0,0,0,.62) 62%,#000 90%,#000 100%)}" +
  ".dsh-bottom-mist{position:absolute;left:0;right:0;bottom:-2px;height:clamp(260px,36vh,400px);pointer-events:none;z-index:6;" +
  "background:linear-gradient(to bottom," +
  "rgba(24,53,38,0) 0%," +
  "rgba(24,53,38,.03) 14%," +
  "rgba(24,53,38,.11) 28%," +
  "rgba(24,53,38,.26) 42%," +
  "rgba(24,53,38,.46) 56%," +
  "rgba(24,53,38,.69) 70%," +
  "rgba(24,53,38,.87) 82%," +
  "rgba(24,53,38,.97) 91%," +
  "#183526 96%," +
  "#183526 100%)}" +
  ".dsh-canvas{position:absolute;left:50%;top:calc(50% + 22px);width:1140px;height:520px;transform:translate(-50%,-50%) scale(var(--dsh-s,1));transform-origin:50% 50%;z-index:3}" +
  ".dsh-arc{position:absolute;left:0;top:0;width:1140px;height:520px;overflow:visible;pointer-events:none}" +
  ".dsh-btn{appearance:none;border:0;background:none;color:inherit;font:inherit;padding:0;margin:0;cursor:pointer}" +
  ".dsh-btn:focus-visible{outline:2px solid #E5CE8E;outline-offset:3px;border-radius:10px}" +
  ".dsh-ico{width:16px;height:16px;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}" +
  // Minimalist vertical orientation dots in translucent coastal sea-glass (zero borders)
  ".dsh-pager{position:absolute;left:22px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;align-items:center;gap:9px;z-index:5;padding:12px 6px;border-radius:999px;background:rgba(255,255,255,.22);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}" +
  ".dsh-dot{width:16px;height:10px;display:grid;place-items:center;transition:height .45s cubic-bezier(.3,.7,.2,1)}" +
  ".dsh-dot i{display:block;width:3.5px;height:3.5px;border-radius:99px;background:#FFFFFF;opacity:.52;transition:height .45s cubic-bezier(.3,.7,.2,1),opacity .3s,background-color .3s}" +
  ".dsh-dot[aria-current]{height:30px}" +
  ".dsh-dot[aria-current] i{height:26px;opacity:1;background:#FFFFFF}" +
  // Sculptural ceramic plate orbit stage — zero borders, crisp sunlit coastal drop-shadow
  ".dsh-plates{position:absolute;left:68px;top:92px;width:326px;height:326px;touch-action:pan-y;z-index:3}" +
  ".dsh-orbit{position:absolute;inset:0;transform-origin:64% -160%;visibility:hidden;will-change:transform}" +
  ".dsh-orbit>img{display:block;width:326px;height:326px;max-width:none;object-fit:contain;user-select:none;-webkit-user-drag:none;" +
  "filter:drop-shadow(0 30px 42px rgba(12,42,68,.38)) drop-shadow(0 8px 16px rgba(12,42,68,.2))}" +
  // Two-weight Italian editorial serif titles — radiant ivory & pure white floating over celeste Amalfi horizon
  ".dsh-head{position:absolute;left:418px;top:116px;width:340px;height:168px;z-index:4}" +
  ".dsh-hd{position:absolute;inset:0;visibility:hidden}" +
  ".dsh-eye{font-family:'Cormorant Garamond',Georgia,serif;font-size:16px;font-weight:700;letter-spacing:.18em;color:#FFFFFF;margin:0 0 10px 1px;font-variant-numeric:tabular-nums;text-shadow:0 2px 14px rgba(10,40,68,.68),0 1px 4px rgba(10,40,68,.45)}" +
  ".dsh-t1,.dsh-t2{display:block;white-space:nowrap;line-height:.95;margin:0;font-family:'Cormorant Garamond',Georgia,serif}" +
  ".dsh-t1{font-weight:400;font-style:italic;letter-spacing:.01em;color:#FFF5DE;margin-top:2px;text-shadow:0 2px 24px rgba(12,46,76,.46)}" +
  ".dsh-t2{font-weight:600;text-transform:uppercase;letter-spacing:.04em;color:#FFFFFF;margin-top:6px;text-shadow:0 3px 28px rgba(12,46,76,.5)}" +
  ".dsh-tricolor{display:inline-grid;grid-template-columns:repeat(3,1fr);width:44px;height:2.5px;border-radius:99px;overflow:hidden;margin-top:16px;box-shadow:0 2px 10px rgba(12,46,76,.32)}" +
  // Two clean borderless pill CTAs — crisp sunlit alabaster primary + translucent sea-glass secondary
  ".dsh-acts{position:absolute;left:418px;top:308px;display:flex;align-items:center;gap:10px;z-index:4}" +
  ".dsh-act-primary{display:inline-flex;align-items:center;gap:7px;height:40px;padding:0 19px;border-radius:999px;background:#FBF8F2;color:#183526;font-size:11px;font-weight:600;letter-spacing:.07em;text-transform:uppercase;white-space:nowrap;box-shadow:0 14px 30px -10px rgba(12,42,68,.38);transition:transform .25s ease,background-color .25s ease,color .25s ease}" +
  ".dsh-act-primary:hover{background:#183526;color:#FAF6EE;transform:translateY(-1px)}" +
  ".dsh-act-secondary{display:inline-flex;align-items:center;gap:6px;height:40px;padding:0 17px;border-radius:999px;background:rgba(255,255,255,.22);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:#FFFFFF;font-size:11px;font-weight:500;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap;box-shadow:0 12px 26px -12px rgba(12,42,68,.3);transition:background-color .25s ease,color .25s ease,transform .25s ease}" +
  ".dsh-act-secondary:hover{background:#FBF8F2;color:#183526;transform:translateY(-1px)}" +
  ".dsh-acts .dsh-ico{width:13px;height:13px}" +
  // Borderless frosted sunlit alabaster review card floating over celeste Mediterranean sea
  ".dsh-card{position:absolute;left:814px;top:82px;width:298px;padding:24px 24px 22px;border-radius:26px;z-index:4;color:#231E18;" +
  "background:rgba(255,253,249,.9);-webkit-backdrop-filter:blur(22px);backdrop-filter:blur(22px);" +
  "box-shadow:0 28px 60px -22px rgba(12,42,68,.34),0 4px 16px -6px rgba(12,42,68,.12)}" +
  ".dsh-tabs{display:flex;gap:22px;margin-bottom:20px}" +
  ".dsh-tab{position:relative;color:#8C8071;font-size:11px;letter-spacing:.16em;text-transform:uppercase;font-weight:500;padding:2px 0 6px;transition:color .2s}" +
  ".dsh-tab[aria-selected=true]{color:#231E18;font-weight:600}" +
  ".dsh-tab[aria-selected=true]::after{content:'';position:absolute;left:0;right:0;bottom:0;height:1.5px;background:#B89038;border-radius:99px}" +
  ".dsh-bodies{display:grid}" +
  ".dsh-body{grid-area:1/1;visibility:hidden}" +
  ".dsh-rate{display:flex;align-items:center;gap:14px;margin:0 0 16px}" +
  ".dsh-badge{width:52px;height:60px;border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;flex:none;box-shadow:0 10px 20px -10px rgba(45,32,18,.35)}" +
  ".dsh-badge svg{width:11px;height:11px;fill:#FAF6EE;opacity:.92}" +
  ".dsh-num{font-family:'Cormorant Garamond',Georgia,serif;font-size:30px;font-weight:600;letter-spacing:-.02em;line-height:1;color:#FAF6EE}" +
  ".dsh-author-col{min-width:0}" +
  ".dsh-chef{font-family:'Cormorant Garamond',Georgia,serif;font-size:22px;font-weight:600;line-height:1.1;color:#231E18;margin:0}" +
  ".dsh-kit{font-size:11px;letter-spacing:.08em;color:#8F6E24;margin:4px 0 0;font-weight:500}" +
  ".dsh-desc{font-size:13px;line-height:1.58;color:#4B4339;margin:0;min-height:92px;font-style:italic}" +
  ".dsh-ing-wrap{min-height:92px;display:flex;flex-direction:column;gap:10px}" +
  ".dsh-ing{display:flex;flex-wrap:wrap;gap:6px;margin:0;padding:0;list-style:none}" +
  ".dsh-ing li{font-size:11px;padding:5px 11px;border-radius:99px;background:#F1E9DA;color:#3A332A}" +
  ".dsh-pair{font-size:11.5px;line-height:1.4;color:#8F6E24;margin:0;font-style:italic}" +
  ".dsh-react{display:flex;align-items:center;gap:8px;margin-top:18px}" +
  ".dsh-like{display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 14px 0 12px;border-radius:99px;font-size:11px;color:#3A332A;" +
  "background:#F1E9DA;transition:background .25s,color .25s}" +
  ".dsh-like:hover,.dsh-like[aria-pressed=true]{background:#183526;color:#FAF6EE}" +
  ".dsh-meh{width:34px;height:34px;display:grid;place-items:center;border-radius:99px;color:#6C6255;background:#F1E9DA;transition:background .25s,color .25s}" +
  ".dsh-meh:hover,.dsh-meh[aria-pressed=true]{background:#231E18;color:#FAF6EE}" +
  ".dsh-react .dsh-ico{width:13px;height:13px}" +
  ".dsh-react [aria-pressed=true] .dsh-ico{fill:currentColor}" +
  ".dsh-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
  // Clean responsive mobile stage
  "@container (max-width:639px){" +
  ".dsh-coast-video{object-position:78% 44%;transform-origin:center center;transform:scale(1.08)}" +
  ".dsh-canvas{position:relative;left:auto;top:auto;width:100%;height:100%;transform:none;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:74px 20px 22px;gap:8px}" +
  ".dsh-arc{width:200%;height:auto;left:-58%;top:-12px}" +
  ".dsh-pager{left:10px;top:31%;transform:translateY(-50%);padding:10px 4px}" +
  ".dsh-plates{position:relative;left:auto;top:auto;width:min(46vw,186px);height:min(46vw,186px);flex:none}" +
  ".dsh-orbit>img{width:100%;height:100%}" +
  ".dsh-head{position:relative;left:auto;top:auto;width:100%;height:114px;margin-top:2px;flex:none}" +
  ".dsh-hd{text-align:center;transform:scale(.72);transform-origin:50% 0}" +
  ".dsh-tricolor{margin-left:auto;margin-right:auto;margin-top:12px}" +
  ".dsh-acts{position:relative;left:auto;top:auto;margin-top:4px;justify-content:center;flex-wrap:wrap;gap:8px;flex:none}" +
  ".dsh-act-primary,.dsh-act-secondary{height:38px;padding:0 15px;font-size:10.5px}" +
  ".dsh-card{position:relative;left:auto;top:auto;width:100%;max-width:390px;margin-top:8px;padding:16px 18px 15px;flex:none}" +
  ".dsh-tabs{margin-bottom:14px}" +
  ".dsh-rate{margin-bottom:12px}" +
  ".dsh-desc,.dsh-ing-wrap{min-height:56px}" +
  ".dsh-react{margin-top:12px}" +
  "}" +
  "@media (prefers-reduced-motion:reduce){.dsh-dot,.dsh-dot i,.dsh-like,.dsh-meh{transition:none}}"

const HIDE_1 = "inset(0% 0% 0% 100%)"
const HIDE_2 = "inset(0% 100% 0% 0%)"
const SHOW = "inset(0% 0% 0% 0%)"

const Icon = {
  carta: (
    <svg className="dsh-ico" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  reserve: (
    <svg className="dsh-ico" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M8 3v4M16 3v4M3.5 10h17" />
    </svg>
  ),
  up: (
    <svg className="dsh-ico" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 10v10H3.5V10zM7 10l4-7c1.6 0 2.6 1.2 2.2 2.8L12.6 9H19a2 2 0 0 1 2 2.3l-1.3 7A2 2 0 0 1 17.7 20H7" />
    </svg>
  ),
  down: (
    <svg className="dsh-ico" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17 14V4h3.5v10zM17 14l-4 7c-1.6 0-2.6-1.2-2.2-2.8l.6-3.2H5a2 2 0 0 1-2-2.3l1.3-7A2 2 0 0 1 6.3 4H17" />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m12 2.5 2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.2l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
    </svg>
  ),
}

export function DishOrbitCarousel({
  dishes,
  height = "100svh",
  loop = false,
  videoBackdrop,
  videoPoster,
  primaryActionLabel = "Ver en la carta",
  secondaryActionLabel = "Reservar mesa",
  onPlay,
  onOrder,
  onChange,
  className,
}: DishOrbitCarouselProps) {
  const n = dishes.length
  const [index, setIndex] = useState(0)
  const [tab, setTab] = useState<"overview" | "ingredients">("overview")
  const [liked, setLiked] = useState({} as Record<number, boolean>)
  const [disliked, setDisliked] = useState({} as Record<number, boolean>)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false)
  const [videoInView, setVideoInView] = useState(false)

  const trackRef = useRef(null as HTMLDivElement | null)
  const rootRef = useRef(null as HTMLDivElement | null)
  const coastVideoRef = useRef(null as HTMLVideoElement | null)
  const stRef = useRef(null as ScrollTrigger | null)
  const segRef = useRef(0)
  const indexRef = useRef(0)
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange
  const orbits = useRef([] as (HTMLDivElement | null)[])
  const heads = useRef([] as (HTMLDivElement | null)[])
  const bodies = useRef([] as (HTMLDivElement | null)[])
  const arcRef = useRef(null as SVGPathElement | null)
  const arc = useRef({ a0: 0, a1: 0 })
  const shown = useRef(-1)
  const dirRef = useRef(1 as 1 | -1)
  const tlRef = useRef(null as gsap.core.Timeline | null)
  const reducedRef = useRef(false)
  const swipe = useRef(null as { x: number; y: number } | null)

  useLayoutEffect(() => {
    const el = rootRef.current
    if (!el) return
    const fit = () => {
      const w = el.clientWidth
      const h = el.clientHeight
      el.style.setProperty("--dsh-s", String(Math.min((w - 28) / 1140, (h - 96) / 520, 1.22)))
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const on = () => {
      reducedRef.current = mq.matches
      setReducedMotion(mq.matches)
    }
    on()
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])

  // Defer loading the below-the-fold coastal video until the user approaches Destacados,
  // and pause automatically when scrolled past so it uses zero bandwidth/GPU on initial load
  useEffect(() => {
    const el = trackRef.current
    if (!el || !videoBackdrop || typeof IntersectionObserver === "undefined") return

    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShouldLoadVideo(true)
          loadObserver.disconnect()
        }
      },
      { rootMargin: "750px 0px" }
    )
    loadObserver.observe(el)

    const playObserver = new IntersectionObserver(
      ([entry]) => setVideoInView(Boolean(entry?.isIntersecting)),
      { rootMargin: "120px 0px" }
    )
    playObserver.observe(el)

    return () => {
      loadObserver.disconnect()
      playObserver.disconnect()
    }
  }, [videoBackdrop])

  useEffect(() => {
    const vid = coastVideoRef.current
    if (!vid) return
    if (reducedMotion || !videoInView) {
      vid.pause()
    } else if (shouldLoadVideo) {
      void vid.play().catch(() => {})
    }
  }, [reducedMotion, videoInView, shouldLoadVideo])

  useLayoutEffect(() => {
    const from = shown.current
    const to = index
    const parts = (i: number) => {
      const head = heads.current[i]
      return {
        orbit: orbits.current[i],
        head,
        eye: head && head.querySelector(".dsh-eye"),
        t1: head && head.querySelector(".dsh-t1"),
        t2: head && head.querySelector(".dsh-t2"),
        tri: head && head.querySelector(".dsh-tricolor"),
        body: bodies.current[i],
      }
    }
    const drawArc = () =>
      arcRef.current?.setAttribute(
        "d",
        arcPath(arc.current.a0, arc.current.a1, ORBIT_X, ORBIT_Y, ORBIT_R, 122)
      )
    const rest = arcRest(to)
    const tint = dishes[to] ? dishes[to].accent : "transparent"

    if (tlRef.current) tlRef.current.progress(1).kill()
    const b = parts(to)

    if (from === -1 || from === to || reducedRef.current) {
      for (let i = 0; i < n; i++) {
        if (i !== to) {
          const p = parts(i)
          gsap.set([p.orbit, p.head, p.body], { autoAlpha: 0 })
        }
      }
      gsap.set([b.orbit, b.head, b.body, b.eye, b.tri], { autoAlpha: 1, rotation: 0, y: 0 })
      gsap.set(b.t1, { clipPath: SHOW })
      gsap.set(b.t2, { clipPath: SHOW })
      arc.current.a0 = rest[0]
      arc.current.a1 = rest[1]
      drawArc()
      if (arcRef.current) gsap.set(arcRef.current, { fill: tint })
      shown.current = to
      return
    }

    const a = parts(from)
    const d = dirRef.current
    const tl = gsap.timeline({
      onComplete: () => {
        tlRef.current = null
      },
    })
    tlRef.current = tl

    tl.to(a.orbit, { rotation: SWING * d, duration: 0.62, ease: "power2.in" }, 0)
      .set(a.orbit, { autoAlpha: 0, rotation: 0 }, 0.62)
      .fromTo(
        b.orbit,
        { autoAlpha: 1, rotation: -SWING * d },
        { rotation: 0, duration: 0.96, ease: "power3.out" },
        0.28
      )

    tl.to(a.t1, { clipPath: HIDE_1, duration: 0.42, ease: "power2.in" }, 0)
      .to(a.t2, { clipPath: HIDE_2, duration: 0.42, ease: "power2.in" }, 0.06)
      .to([a.eye, a.tri], { autoAlpha: 0, duration: 0.25 }, 0)
      .set(a.head, { autoAlpha: 0 }, 0.5)
      .set(b.head, { autoAlpha: 1 }, 0.5)
      .fromTo(b.eye, { autoAlpha: 0, y: 6 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: "power2.out" }, 0.54)
      .fromTo(b.t1, { clipPath: HIDE_1 }, { clipPath: SHOW, duration: 0.72, ease: "power3.out" }, 0.54)
      .fromTo(b.t2, { clipPath: HIDE_2 }, { clipPath: SHOW, duration: 0.72, ease: "power3.out" }, 0.61)
      .fromTo(b.tri, { autoAlpha: 0, scaleX: 0.4 }, { autoAlpha: 1, scaleX: 1, duration: 0.45, ease: "power2.out" }, 0.72)

    tl.to(a.body, { autoAlpha: 0, y: -6, duration: 0.3, ease: "power1.in" }, 0.05)
      .set(b.body, { autoAlpha: 1, y: 0 }, 0.4)
    if (b.body) {
      tl.fromTo(
        b.body.children,
        { autoAlpha: 0, y: 10 },
        { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.055, ease: "power2.out" },
        0.4
      )
    }

    tl.to(arc.current, { a0: ARC_SWEEP[0], a1: ARC_SWEEP[1], duration: 0.6, ease: "power2.inOut", onUpdate: drawArc }, 0)
      .to(arc.current, { a0: rest[0], a1: rest[1], duration: 0.85, ease: "power3.out", onUpdate: drawArc }, 0.6)
    if (arcRef.current) {
      tl.to(arcRef.current, { fill: tint, duration: 1.05, ease: "power1.inOut" }, 0.1)
    }
    shown.current = to
  }, [index, n, dishes])

  useEffect(() => () => { tlRef.current?.kill() }, [])

  const select = (next: number, dir: 1 | -1) => {
    if (next === indexRef.current) return
    dirRef.current = dir
    indexRef.current = next
    setIndex(next)
    onChangeRef.current?.(next)
  }

  const steps = scrollSteps(n, loop)
  useEffect(() => {
    const track = trackRef.current
    if (!track || steps < 1) return

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      snap: {
        snapTo: 1 / steps,
        duration: { min: 0.25, max: 0.7 },
        delay: 0.06,
        ease: "power2.inOut",
      },
      onUpdate: (self) => {
        if (loop && self.progress >= 1 && self.direction > 0) {
          segRef.current = 0
          self.scroll(self.start + 1)
          select(0, 1)
          return
        }
        const seg = Math.round(self.progress * steps)
        if (seg === segRef.current) return
        const dir = seg > segRef.current ? 1 : -1
        segRef.current = seg
        select(wrapIndex(seg, n), dir)
      },
    })

    let raf = 0
    const onWheel = (e: WheelEvent) => {
      const y = trigger.scroll()
      if (!loop || e.deltaY >= 0 || y < trigger.start - 1 || y > trigger.start + 1) return
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        segRef.current = n - 1
        trigger.scroll(trigger.start + ((trigger.end - trigger.start) * (n - 1)) / steps)
        select(n - 1, -1)
      })
    }
    window.addEventListener("wheel", onWheel, { passive: true })
    stRef.current = trigger

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("wheel", onWheel)
      trigger.kill()
      stRef.current = null
    }
  }, [steps, loop, n])

  const go = (to: number, dir?: 1 | -1) => {
    if (n < 2) return
    const next = wrapIndex(to, n)
    if (next === index) return
    const st = stRef.current
    const y = st ? st.scroll() : 0
    if (st && y >= st.start - 1 && y <= st.end + 1) {
      const seg = segmentFor(next, segRef.current, n, loop)
      segRef.current = seg
      st.scroll(st.start + ((st.end - st.start) * seg) / steps)
    }
    select(next, dir ?? stepDirection(index, next, n))
  }
  const step = (d: 1 | -1) => go(index + d, d)

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault()
      step(1)
    } else if (e.key === "ArrowLeft") {
      e.preventDefault()
      step(-1)
    }
  }
  const onPointerDown = (e: React.PointerEvent) => {
    swipe.current = { x: e.clientX, y: e.clientY }
  }
  const onPointerUp = (e: React.PointerEvent) => {
    const s = swipe.current
    swipe.current = null
    if (!s) return
    const dx = e.clientX - s.x
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - s.y) * 1.4) {
      step(dx < 0 ? 1 : -1)
    }
  }

  const dish = dishes[index]

  return (
    <div
      ref={trackRef}
      className={"dsh-trk" + (className ? " " + className : "")}
      style={{ height: "calc(" + height + " * " + (1 + steps * SCROLL_PER_DISH) + ")" }}
    >
      <div
        ref={rootRef}
        className="dsh-root"
        style={{ height }}
        role="region"
        aria-roledescription="carousel"
        aria-label="Platos destacados de Vecchio Mori"
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        <style>{CSS}</style>

        {/* Full-bleed HD Italian coastline video (Positano) bathed in luminous Mediterranean sunlit mist */}
        {videoBackdrop ? (
          <div className="dsh-coast-wrap" aria-hidden="true">
            {videoPoster ? (
              <img
                src={videoPoster}
                alt=""
                loading="lazy"
                decoding="async"
                className="dsh-coast-video"
              />
            ) : null}
            {shouldLoadVideo ? (
              <video
                ref={coastVideoRef}
                className="dsh-coast-video"
                src={videoBackdrop}
                poster={videoPoster}
                autoPlay={!reducedMotion}
                muted
                loop
                playsInline
                preload="metadata"
              />
            ) : null}
            <div className="dsh-coast-wash" />
          </div>
        ) : null}

        {/* Soft blurred + opacified top edge melting invisibly into Hero (#F6F0E4) */}
        <div className="dsh-top-blur" aria-hidden="true" />
        <div className="dsh-top-mist" aria-hidden="true" />

        <div className="dsh-canvas">
          <svg className="dsh-arc" viewBox="0 0 1140 520" aria-hidden="true">
            <path ref={arcRef} style={{ opacity: 0.28 }} />
          </svg>

          {/* Subtle vertical orientation pager */}
          <div className="dsh-pager" role="tablist" aria-label="Elegir plato destacado">
            {dishes.map((d, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                className="dsh-btn dsh-dot"
                aria-selected={i === index}
                aria-current={i === index ? "true" : undefined}
                aria-label={d.title + " " + d.subtitle}
                onClick={() => go(i)}
              >
                <i />
              </button>
            ))}
          </div>

          {/* Orbiting top-down ceramic plates (zero rings/borders) */}
          <div
            className="dsh-plates"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
              swipe.current = null
            }}
          >
            {dishes.map((d, i) => (
              <div
                key={i}
                ref={(el) => {
                  orbits.current[i] = el
                }}
                className="dsh-orbit"
                aria-hidden={i !== index}
              >
                <img
                  src={d.image}
                  alt={d.alt ?? d.title + " " + d.subtitle}
                  width={326}
                  height={326}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding="async"
                  draggable={false}
                />
              </div>
            ))}
          </div>

          {/* Two-weight Italian serif titles */}
          <div className="dsh-head" aria-live="polite">
            {dishes.map((d, i) => (
              <div
                key={i}
                ref={(el) => {
                  heads.current[i] = el
                }}
                className="dsh-hd"
                aria-hidden={i !== index}
              >
                <p className="dsh-eye">
                  {d.eyebrow ?? `${String(i + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`}
                </p>
                <h2 style={{ margin: 0, font: "inherit" }}>
                  <span
                    className="dsh-t1"
                    style={{ fontSize: fitSize(d.title.length, 58, 315, 0.56) + "px" }}
                  >
                    {d.title}
                  </span>
                  <span
                    className="dsh-t2"
                    style={{ fontSize: fitSize(d.subtitle.length, 44, 310, 0.72) + "px" }}
                  >
                    {d.subtitle}
                  </span>
                </h2>
                <span className="dsh-tricolor" aria-hidden="true">
                  <span style={{ background: "#186B3E" }} />
                  <span style={{ background: "#E5DEC9" }} />
                  <span style={{ background: "#B82927" }} />
                </span>
              </div>
            ))}
          </div>

          {/* Two clean borderless CTAs */}
          <div className="dsh-acts">
            <button
              type="button"
              className="dsh-btn dsh-act-primary"
              onClick={() => dish && onPlay?.(dish, index)}
            >
              <span>{primaryActionLabel}</span>
              {Icon.carta}
            </button>
            <button
              type="button"
              className="dsh-btn dsh-act-secondary"
              onClick={() => dish && onOrder?.(dish, index)}
            >
              {Icon.reserve}
              <span>{secondaryActionLabel}</span>
            </button>
          </div>

          {/* Minimalist borderless frosted alabaster review card (zero redundant labels) */}
          <div className="dsh-card">
            <div className="dsh-tabs" role="tablist" aria-label="Detalles del plato">
              {(["overview", "ingredients"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  className="dsh-btn dsh-tab"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                >
                  {t === "overview" ? "Reseña" : "Ingredientes"}
                </button>
              ))}
            </div>

            <div className="dsh-bodies">
              {dishes.map((d, i) => (
                <div
                  key={i}
                  ref={(el) => {
                    bodies.current[i] = el
                  }}
                  className="dsh-body"
                  aria-hidden={i !== index}
                >
                  <div className="dsh-rate">
                    <div className="dsh-badge" style={{ background: d.accent }}>
                      <span
                        className="dsh-num"
                        aria-label={"Valorado con " + d.rating.toFixed(1) + " de 5"}
                      >
                        {d.rating.toFixed(1)}
                      </span>
                      {Icon.star}
                    </div>
                    <div className="dsh-author-col">
                      <p className="dsh-chef">{d.chef}</p>
                      <p className="dsh-kit">{d.kitchen ?? "Google Maps"}</p>
                    </div>
                  </div>

                  {tab === "overview" || !d.ingredients?.length ? (
                    <p className="dsh-desc">{d.description}</p>
                  ) : (
                    <div className="dsh-ing-wrap">
                      <ul className="dsh-ing">
                        {d.ingredients.map((x) => (
                          <li key={x}>{x}</li>
                        ))}
                      </ul>
                      {d.pairing ? <p className="dsh-pair">{d.pairing}</p> : null}
                    </div>
                  )}

                  <div className="dsh-react">
                    <button
                      type="button"
                      className="dsh-btn dsh-like"
                      aria-pressed={!!liked[i]}
                      tabIndex={i === index ? 0 : -1}
                      onClick={() => {
                        setLiked((s) => ({ ...s, [i]: !s[i] }))
                        setDisliked((s) => ({ ...s, [i]: false }))
                      }}
                    >
                      {Icon.up}
                      <span>{d.likes + (liked[i] ? 1 : 0)}</span>
                    </button>
                    <button
                      type="button"
                      className="dsh-btn dsh-meh"
                      aria-pressed={!!disliked[i]}
                      aria-label="No es mi favorito"
                      tabIndex={i === index ? 0 : -1}
                      onClick={() => {
                        setDisliked((s) => ({ ...s, [i]: !s[i] }))
                        setLiked((s) => ({ ...s, [i]: false }))
                      }}
                    >
                      {Icon.down}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="dsh-sr" aria-live="polite">
          {dish ? "Plato " + (index + 1) + " de " + n + ": " + dish.title + " " + dish.subtitle : ""}
        </p>
      </div>
      {/* Progressive optical blur + cubic-eased cypress-olive dissolve melting seamlessly into Galería (#183526) */}
      <div className="dsh-bottom-blur" aria-hidden="true" />
      <div className="dsh-bottom-mist" aria-hidden="true" />
    </div>
  )
}

export default DishOrbitCarousel
