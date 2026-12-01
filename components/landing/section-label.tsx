'use client'

import { useEffect, useRef, useState } from 'react'

import { cn } from '@/lib/utils'

/**
 * Section eyebrow. The numbered monospace label with a hairline rule is the
 * typographic system borrowed from the glass-folder component — it gives every
 * section the same technical, designed cadence. The rule draws itself when the
 * label scrolls into view; the text is always visible so nothing depends on JS.
 */
export function SectionLabel({
  index,
  children,
  tone = 'dark',
  center = false,
  className,
}: {
  index: number
  children: React.ReactNode
  tone?: 'dark' | 'light'
  center?: boolean
  className?: string
}) {
  const ref = useRef<HTMLParagraphElement>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSeen(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setSeen(true)
        io.disconnect()
      },
      { threshold: 0.5 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <p
      ref={ref}
      className={cn(
        'flex items-center gap-3 font-mono text-[0.6875rem] font-medium tracking-[0.2em] uppercase',
        center && 'justify-center',
        tone === 'dark' ? 'text-white/55' : 'text-muted-foreground',
        className,
      )}
    >
      <span className="tabular-nums">{String(index).padStart(2, '0')}</span>
      <span
        aria-hidden="true"
        className={cn(
          'h-px bg-current transition-[width,opacity] duration-[900ms] ease-out',
          seen ? 'w-7 opacity-45' : 'w-0 opacity-0',
        )}
      />
      <span>{children}</span>
    </p>
  )
}
