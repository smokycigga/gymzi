'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef, useState, type ReactNode } from 'react'

gsap.registerPlugin(ScrollTrigger)

type PinnedRailProps = {
  id: string
  header: ReactNode
  children: ReactNode
  /** Number of slides, used for the "01 / 04" counter. */
  count: number
  label: string
}

/**
 * Vertical scroll converted into horizontal travel: the section pins to the
 * viewport and the track slides left as you keep scrolling. Below 1024px the
 * pin is dropped and the same track becomes a native swipe rail, which is the
 * better gesture on a phone.
 */
export function PinnedRail({ id, header, children, count, label }: PinnedRailProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    const track = trackRef.current
    if (!section || !track) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const mm = gsap.matchMedia()

    mm.add('(min-width: 1024px)', () => {
      const distance = () =>
        Math.max(0, track.scrollWidth - document.documentElement.clientWidth)

      if (distance() < 40) return

      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => setProgress(self.progress),
        },
      })

      return () => {
        tween.scrollTrigger?.kill()
        tween.kill()
        gsap.set(track, { clearProps: 'transform' })
      }
    })

    return () => mm.revert()
  }, [])

  // The last card parks at the right edge rather than the left, so the index is
  // spread across the full travel instead of being divided by card count.
  const active = Math.min(count - 1, Math.round(progress * (count - 1)))

  return (
    <section
      ref={sectionRef}
      id={id}
      data-tone="dark"
      aria-label={label}
      className="relative flex flex-col bg-night text-night-foreground lg:h-svh lg:overflow-hidden"
    >
      <div className="shell pt-28 pb-7 sm:pt-32">{header}</div>

      <div
        ref={scrollerRef}
        onScroll={(event) => {
          const el = event.currentTarget
          const max = el.scrollWidth - el.clientWidth
          if (max > 0) setProgress(el.scrollLeft / max)
        }}
        className="no-scrollbar min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto lg:snap-none lg:overflow-visible"
      >
        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-4 px-6 will-change-transform sm:px-10 lg:h-full"
        >
          {children}
        </div>
      </div>

      <div className="shell flex items-center gap-5 py-6">
        <span className="text-[0.8125rem] font-medium tabular-nums text-white/60">
          {String(active + 1).padStart(2, '0')}
          <span className="text-white/30"> / {String(count).padStart(2, '0')}</span>
        </span>
        <div className="relative h-px flex-1 overflow-hidden bg-white/15">
          <div
            className="h-px origin-left bg-white transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${Math.max(progress, 0.001)})` }}
          />
        </div>
        <span className="hidden text-[0.8125rem] font-medium text-white/45 sm:block">
          Scroll to explore
        </span>
      </div>
    </section>
  )
}
