import { Dumbbell, House, Users, Video } from 'lucide-react'
import Image from 'next/image'

import { ButtonLink } from '@/components/landing/button-link'
import { PinnedRail } from '@/components/landing/pinned-rail'
import { SectionHeading } from '@/components/landing/section-heading'
import { SectionLabel } from '@/components/landing/section-label'
import BlurText from '@/components/reactbits/BlurText'
import { formats, links } from '@/lib/site'

const icons = {
  house: House,
  video: Video,
  users: Users,
  dumbbell: Dumbbell,
}

export function Formats() {
  return (
    <PinnedRail
      id="ways"
      label="Four ways to train with Gymzi"
      count={formats.length}
      header={
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-2 lg:items-end">
          <div>
            <SectionLabel index={2}>Four ways to train</SectionLabel>
            <SectionHeading
              text="At home. Online. With your crew. Or at a gym."
              className="mt-4 max-w-[15ch] text-[clamp(2.25rem,4vw,3.25rem)] text-balance"
            />
          </div>
          <div className="lg:justify-self-end">
            <BlurText
              text="Tell us what you want to change and where you live. Have a verified trainer come to your door, stream a class live, or split one coach between you and your friends."
              className="max-w-[34rem] text-[1.0625rem] leading-[1.35] font-medium text-pretty text-white/70"
              animateBy="words"
              effect="blur"
              delay={22}
              stepDuration={0.2}
            />
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
              <ButtonLink href={links.register} variant="light" size="sm">
                Register now
              </ButtonLink>
              <p className="text-[0.875rem] text-white/60">
                Free to join. Book session by session.
              </p>
            </div>
          </div>
        </div>
      }
    >
      {formats.map((format, index) => {
        const Icon = icons[format.icon]
        return (
          <li
            key={format.title}
            className="format-card group relative isolate flex h-[25rem] w-[min(86vw,25rem)] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[2rem] bg-graphite p-7 sm:h-[30rem] sm:p-10 lg:h-auto lg:w-[34rem] xl:w-[38rem]"
          >
            <Image
              src={format.image || '/placeholder.svg'}
              alt={format.alt}
              fill
              sizes="(min-width: 1280px) 38rem, (min-width: 1024px) 34rem, 86vw"
              className="-z-20 object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.06]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-linear-to-b from-black/80 via-black/20 to-black/60 transition-opacity duration-700 group-hover:opacity-90"
            />

            <div className="flex items-start justify-between gap-4">
              <span className="liquid-glass-strong inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-[filter] duration-500 group-hover:brightness-125">
                <Icon className="size-4" aria-hidden="true" />
                {format.tag}
              </span>
              <span
                aria-hidden="true"
                className="type-display text-[1.25rem] text-white/50 tabular-nums"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>

            <div className="translate-y-0 transition-transform duration-700 ease-out group-hover:-translate-y-1.5">
              <h3 className="type-display text-[2rem] sm:text-[2.375rem]">
                {format.title}
              </h3>
              <p className="mt-3 max-w-[28rem] text-[1.0625rem] leading-[1.25] font-medium text-pretty text-white/90 sm:text-[1.1875rem]">
                {format.body}
              </p>
            </div>
          </li>
        )
      })}
    </PinnedRail>
  )
}
