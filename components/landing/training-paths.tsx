'use client'

import { ArrowUpRight } from 'lucide-react'
import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useState } from 'react'

import { ButtonLink } from '@/components/landing/button-link'
import { SectionHeading } from '@/components/landing/section-heading'
import { links } from '@/lib/site'

const paths = [
  {
    label: 'I’m starting fresh',
    detail: 'Make the first step feel manageable.',
    eyebrow: 'START WHERE YOU FEEL COMFORTABLE',
    title: 'A first session that starts with you.',
    description:
      'Meet a trainer at home or join a live online class. Bring one goal; your coach can help shape the rest.',
    tags: ['At home', 'Online'],
    image: '/images/format-home.jpg',
    alt: 'A personal trainer arriving at home with a mat and training gear',
  },
  {
    label: 'My week is packed',
    detail: 'Find a coach around the hours you have.',
    eyebrow: 'MAKE ROOM FOR A SESSION',
    title: 'Training that works around your day.',
    description:
      'Browse by discipline, rate, reviews and availability, then choose a session format that fits your week.',
    tags: ['Your schedule', 'One session at a time'],
    image: '/images/format-online.jpg',
    alt: 'A woman following a live online fitness session from home',
  },
  {
    label: 'I show up better with people',
    detail: 'Bring a friend and share the session.',
    eyebrow: 'MAKE IT A TEAM PLAN',
    title: 'A shared hour can go further.',
    description:
      'Train with friends, split one coach, and share the session rate. Your trainer sets the group price up front.',
    tags: ['Together', 'Group rates'],
    image: '/images/format-group.jpg',
    alt: 'Friends training together outdoors with a coach',
  },
]

export function TrainingPaths() {
  const [activeIndex, setActiveIndex] = useState(0)
  const prefersReducedMotion = useReducedMotion()
  const activePath = paths[activeIndex]
  const duration = prefersReducedMotion ? 0.01 : 0.5

  return (
    <section
      id="training-paths"
      data-tone="dark"
      className="bg-night py-24 text-night-foreground sm:py-32"
    >
      <div className="shell">
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_0.8fr] lg:items-end">
          <SectionHeading
            text="One goal. A few ways to get there."
            className="max-w-[13ch] text-[clamp(2.5rem,5.5vw,4.625rem)] leading-[0.98] text-balance"
          />
          <p className="max-w-[32rem] text-[1.0625rem] leading-[1.4] font-medium text-pretty text-white/70 lg:justify-self-end">
            Start with what your week needs right now. Change the format when
            life changes; the goal stays yours.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-6">
          <fieldset className="flex flex-col gap-2">
            <legend className="sr-only">Choose a training starting point</legend>
            {paths.map((path, index) => {
              const selected = index === activeIndex
              return (
                <label
                  key={path.label}
                  className={`group flex min-h-[7rem] cursor-pointer items-center gap-4 rounded-[1.5rem] border px-5 py-5 transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-brand sm:px-6 ${selected ? 'border-brand/45 bg-white/[0.08]' : 'border-white/10 bg-white/[0.025] hover:bg-white/[0.06]'}`}
                >
                  <input
                    type="radio"
                    name="training-path"
                    value={path.label}
                    checked={selected}
                    onChange={() => setActiveIndex(index)}
                    aria-controls="training-path-preview"
                    className="sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`type-display flex size-11 shrink-0 items-center justify-center rounded-full text-[1.125rem] transition-colors ${selected ? 'bg-brand text-black' : 'bg-white/10 text-white/55'}`}
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1">
                    <span className="block text-[1.125rem] font-semibold text-white sm:text-[1.25rem]">
                      {path.label}
                    </span>
                    <span className="mt-1 block text-[0.9375rem] leading-snug text-white/60">
                      {path.detail}
                    </span>
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className={`size-5 shrink-0 transition-all duration-300 ${selected ? 'translate-x-0 text-brand opacity-100' : '-translate-x-1 text-white/35 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'}`}
                  />
                </label>
              )
            })}
          </fieldset>

          <div
            id="training-path-preview"
            aria-live="polite"
            aria-atomic="true"
            className="relative isolate flex min-h-[30rem] flex-col justify-between overflow-hidden rounded-[2rem] bg-graphite p-6 text-white sm:min-h-[36rem] sm:rounded-[2.5rem] sm:p-10"
          >
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={activePath.image}
                initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 1.035 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 -z-20"
              >
                <Image
                  src={activePath.image}
                  alt={activePath.alt}
                  fill
                  sizes="(min-width: 1024px) 58vw, 94vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-linear-to-b from-black/25 via-black/15 to-black/85"
            />

            <div className="flex flex-wrap gap-2">
              {activePath.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/25 bg-black/20 px-3.5 py-2 text-[0.75rem] font-medium text-white/90 backdrop-blur-md"
                >
                  {tag}
                </span>
              ))}
            </div>

            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={activePath.title}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -8 }}
                transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-[34rem]"
              >
                <p className="text-[0.6875rem] font-semibold tracking-[0.16em] text-white/75 uppercase">
                  {activePath.eyebrow}
                </p>
                <h3 className="type-display mt-3 text-[clamp(2.25rem,5vw,3.75rem)] leading-[0.98] text-balance">
                  {activePath.title}
                </h3>
                <p className="mt-4 max-w-[31rem] text-[1rem] leading-[1.4] font-medium text-pretty text-white/85 sm:text-[1.0625rem]">
                  {activePath.description}
                </p>
                <ButtonLink
                  href={links.trainers}
                  variant="light"
                  size="sm"
                  className="mt-6"
                >
                  Explore trainers
                </ButtonLink>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
