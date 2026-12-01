'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { useEffect } from 'react'

gsap.registerPlugin(ScrollTrigger)

/**
 * Lenis smooth scrolling, driven by the GSAP ticker so that ScrollTrigger and
 * Lenis share a single animation loop (no jitter between the two).
 * Disabled entirely for users who ask for reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.6,
      anchors: { offset: -120 },
    })

    lenis.on('scroll', ScrollTrigger.update)

    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    // Split-text and reveal components measure on mount; re-measure once the
    // webfonts have swapped in so trigger positions stay accurate.
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    const settle = window.setTimeout(refresh, 600)

    return () => {
      window.clearTimeout(settle)
      gsap.ticker.remove(tick)
      lenis.destroy()
    }
  }, [])

  return null
}
