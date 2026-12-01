'use client'

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type UseScrollOptions,
} from 'motion/react'
import { useRef, useState, useEffect, type ReactNode } from 'react'

type ParallaxLayerProps = {
  children: ReactNode
  className?: string
  /** Total travel in pixels across the tracked scroll range. */
  distance?: number
  /** Explicit start/end offsets in pixels; overrides `distance`. */
  from?: number
  to?: number
  /** Starting scale, used to hide the edges a translated layer exposes. */
  scale?: number
  offset?: UseScrollOptions['offset']
  /** Set false for hard scroll-linking (no spring easing). */
  spring?: boolean
}

/**
 * Scroll-linked parallax. The element drifts against the page as it passes
 * through the viewport, which is what gives layered sections their depth.
 */
export function ParallaxLayer({
  children,
  className,
  distance = 90,
  from,
  to,
  scale,
  offset = ['start end', 'end start'],
  spring = true,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const [mounted, setMounted] = useState(false)
  const { scrollYProgress } = useScroll({ target: ref, offset })

  useEffect(() => setMounted(true), [])

  const raw = useTransform(
    scrollYProgress,
    [0, 1],
    [from ?? distance, to ?? -distance],
  )
  const eased = useSpring(raw, { stiffness: 140, damping: 30, mass: 0.35 })
  const y = spring ? eased : raw

  // `mounted` keeps the server and first client render identical; only after
  // hydration do we drop the transform for reduced-motion users.
  const still = mounted && reduced

  return (
    <motion.div
      ref={ref}
      className={className}
      style={still ? undefined : { y, scale }}
    >
      {children}
    </motion.div>
  )
}
