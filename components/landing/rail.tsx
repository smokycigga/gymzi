'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { type ReactNode, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

const controlTones = {
  dark: 'border-white/25 text-white hover:bg-white/10 focus-visible:outline-white',
  light: 'border-black/20 text-black hover:bg-black/5 focus-visible:outline-black',
}

export function Rail({
  label,
  tone,
  className,
  controlsClassName,
  footer,
  children,
}: {
  label: string
  tone: keyof typeof controlTones
  className?: string
  controlsClassName?: string
  footer?: ReactNode
  children: ReactNode
}) {
  const trackRef = useRef<HTMLUListElement>(null)
  const [edge, setEdge] = useState<'start' | 'middle' | 'end'>('start')

  const handleScroll = () => {
    const track = trackRef.current
    if (!track) return
    const max = track.scrollWidth - track.clientWidth
    setEdge(
      track.scrollLeft <= 4 ? 'start' : track.scrollLeft >= max - 4 ? 'end' : 'middle',
    )
  }

  const step = (direction: 1 | -1) => {
    const track = trackRef.current
    const slide = track?.firstElementChild as HTMLElement | null
    if (!track || !slide) return
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    track.scrollBy({
      left: direction * (slide.offsetWidth + gap),
      behavior: reduced ? 'auto' : 'smooth',
    })
  }

  const controlClass = cn(
    'inline-flex size-12 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-35',
    controlTones[tone],
  )

  return (
    <div>
      <ul
        ref={trackRef}
        onScroll={handleScroll}
        tabIndex={0}
        aria-label={label}
        className={cn(
          'no-scrollbar flex snap-x snap-mandatory scroll-px-(--gutter) gap-4 overflow-x-auto px-(--gutter) focus-visible:outline-2 focus-visible:-outline-offset-2',
          tone === 'dark' ? 'focus-visible:outline-white' : 'focus-visible:outline-black',
          className,
        )}
      >
        {children}
      </ul>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-5 px-(--gutter)">
        {footer}
        <div className={cn('ml-auto flex items-center gap-3', controlsClassName)}>
          <button
            type="button"
            onClick={() => step(-1)}
            disabled={edge === 'start'}
            className={controlClass}
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
            <span className="sr-only">Previous</span>
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            disabled={edge === 'end'}
            className={controlClass}
          >
            <ChevronRight className="size-5" aria-hidden="true" />
            <span className="sr-only">Next</span>
          </button>
        </div>
      </div>
    </div>
  )
}
