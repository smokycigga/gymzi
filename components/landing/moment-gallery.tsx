'use client'

import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useState } from 'react'

import { ButtonLink } from '@/components/landing/button-link'
import { SectionHeading } from '@/components/landing/section-heading'
import { SectionLabel } from '@/components/landing/section-label'
import { links } from '@/lib/site'

const moments = [
  {
    label: 'Find your people',
    title: 'A little company goes a long way.',
    description: 'Easy miles, familiar faces, one more reason to show up.',
    image: '/images/event-run.jpg',
    alt: 'A friendly group running together on a tree-lined city path',
  },
  {
    label: 'Find your rhythm',
    title: 'Let the music do its thing.',
    description: 'For the days movement should feel like letting go, not ticking a box.',
    image: '/images/event-studio.jpg',
    alt: 'A lively group dancing together in a neighborhood studio',
  },
  {
    label: 'Build real confidence',
    title: 'Learn it. Then make it yours.',
    description: 'Good coaching turns the intimidating stuff into your next small win.',
    image: '/images/event-workshop.jpg',
    alt: 'A coach demonstrating a pull-up technique to a small group',
  },
  {
    label: 'Begin right here',
    title: 'A fresh start, on your terms.',
    description: 'No commute, no audience—just a trainer and a plan made for you.',
    image: '/images/format-home.jpg',
    alt: 'A personal trainer arriving at home, carrying a mat and training gear',
  },
]

export function MomentGallery() {
  const [activeIndex, setActiveIndex] = useState(0)
  const prefersReducedMotion = useReducedMotion()
  const activeMoment = moments[activeIndex]

  return (
    <section
      id="moments"
      data-tone="light"
      className="bg-background py-24 sm:py-32"
    >
      <div className="shell">
        <div className="grid gap-x-14 gap-y-6 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <div>
            <SectionLabel index={4} tone="light">
              Find your moment
            </SectionLabel>
            <SectionHeading
              text="There’s more than one way to feel good."
              className="mt-5 max-w-[13ch] text-[clamp(2.5rem,5.5vw,4.625rem)] leading-[0.98] text-balance"
            />
          </div>
          <p className="max-w-[31rem] text-[1.0625rem] leading-[1.4] font-medium text-pretty text-muted-foreground lg:justify-self-end lg:pb-1">
            Some days call for a quiet reset. Others call for a little friendly
            competition. Pick the feeling; we’ll help you find the session.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-[2rem] bg-night sm:mt-14 sm:rounded-[2.5rem]">
          <div className="relative isolate flex min-h-[32rem] flex-col justify-between overflow-hidden px-6 py-6 text-white sm:min-h-[38rem] sm:px-10 sm:py-9 lg:min-h-[40rem] lg:px-12 lg:py-11">
            <AnimatePresence initial={false} mode="sync">
              <motion.div
                key={activeMoment.image}
                initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: prefersReducedMotion ? 0.01 : 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-0 -z-20"
              >
                <Image
                  src={activeMoment.image}
                  alt={activeMoment.alt}
                  fill
                  priority={activeIndex === 0}
                  sizes="(min-width: 1320px) 1240px, 94vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-linear-to-b from-black/30 via-black/10 to-black/75"
            />

            <div className="flex items-center justify-between gap-4">
              <p className="liquid-glass inline-flex items-center gap-2.5 rounded-full px-4 py-2.5 text-[0.6875rem] font-semibold tracking-[0.1em] uppercase">
                <span className="size-2 rounded-full bg-brand" aria-hidden="true" />
                A day in motion
              </p>
              <p
                className="type-display text-lg text-white/80 tabular-nums sm:text-xl"
                aria-label={`Moment ${activeIndex + 1} of ${moments.length}`}
              >
                {String(activeIndex + 1).padStart(2, '0')}
                <span className="mx-1.5 text-white/45">/</span>
                {String(moments.length).padStart(2, '0')}
              </p>
            </div>

            <div
              aria-live="polite"
              aria-atomic="true"
              className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between sm:gap-10"
            >
              <div className="max-w-[36rem]">
                <p className="text-[0.6875rem] font-semibold tracking-[0.12em] text-white/75 uppercase">
                  {activeMoment.label}
                </p>
                <h3 className="type-display mt-3 max-w-[13ch] text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.98] text-balance">
                  {activeMoment.title}
                </h3>
                <p className="mt-4 max-w-[31rem] text-[1rem] leading-[1.35] font-medium text-pretty text-white/85 sm:text-[1.0625rem]">
                  {activeMoment.description}
                </p>
              </div>
              <ButtonLink
                href={links.trainers}
                variant="light"
                size="sm"
                className="self-start sm:self-end"
              >
                Meet your trainer
              </ButtonLink>
            </div>
          </div>

          <div
            role="group"
            aria-label="Choose a training moment"
            className="grid grid-cols-2 border-t border-white/10 sm:grid-cols-4"
          >
            {moments.map((moment, index) => {
              const isActive = activeIndex === index

              return (
                <button
                  key={moment.label}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveIndex(index)}
                  className="group/choice flex min-h-[5.5rem] items-center gap-3 border-b border-white/10 px-4 py-4 text-left transition-colors duration-300 hover:bg-white/[0.06] focus-visible:relative focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-brand sm:min-h-[6.25rem] sm:border-b-0 sm:border-r sm:px-5 lg:px-7 [&:nth-child(2n)]:border-r-0 sm:[&:nth-child(2n)]:border-r sm:last:border-r-0"
                >
                  <span
                    className={`type-display text-[0.875rem] tabular-nums transition-colors duration-300 sm:text-base ${isActive ? 'text-brand' : 'text-white/40 group-hover/choice:text-white/75'}`}
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    className={`text-[0.875rem] leading-tight font-medium transition-colors duration-300 sm:text-[0.9375rem] ${isActive ? 'text-white' : 'text-white/60 group-hover/choice:text-white'}`}
                  >
                    {moment.label}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
