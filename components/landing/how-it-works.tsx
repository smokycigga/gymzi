'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useEffect, useRef, useState } from 'react'

import { ButtonLink } from '@/components/landing/button-link'
import { PhoneMock } from '@/components/landing/phone-mock'
import { SectionHeading } from '@/components/landing/section-heading'
import { SectionLabel } from '@/components/landing/section-label'
import AnimatedContent from '@/components/reactbits/AnimatedContent'
import { links, steps } from '@/lib/site'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

/** Height of one step, as a fraction of the viewport. Keep in sync with 62vh. */
const STEP_RATIO = 0.62

export function HowItWorks() {
  const pinRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLOListElement>(null)
  const [active, setActive] = useState(0)
  const activeRef = useRef(0)

  useEffect(() => {
    const pin = pinRef.current
    const track = trackRef.current
    if (!pin || !track) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const mm = gsap.matchMedia()

    // Desktop: pin the section and translate the step track upwards, so the
    // phone holds still while 01 → 02 → 03 slide past it.
    mm.add('(min-width: 1024px)', () => {
      const travel = () => (steps.length - 1) * window.innerHeight * STEP_RATIO

      const tween = gsap.to(track, {
        y: () => -travel(),
        ease: 'none',
        scrollTrigger: {
          trigger: pin,
          start: 'top top',
          end: () => `+=${travel() * 1.7}`,
          pin: true,
          scrub: 0.55,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const index = Math.round(self.progress * (steps.length - 1))
            if (index !== activeRef.current) {
              activeRef.current = index
              setActive(index)
            }
          },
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

  return (
    <section
      id="how-it-works"
      data-tone="dark"
      className="bg-night pt-24 pb-24 text-night-foreground sm:pt-32"
    >
      <div className="shell">
        <SectionLabel index={1} center>
          How it works
        </SectionLabel>
        <SectionHeading
          center
          text="From a goal to your first session in three steps."
          className="mx-auto mt-5 max-w-[17ch] text-[clamp(2.75rem,7vw,6rem)] leading-[0.96] text-balance"
        />
      </div>

      <div
        ref={pinRef}
        className="mt-14 sm:mt-20 lg:mt-0 lg:flex lg:h-svh lg:items-center"
      >
        <div className="shell grid w-full grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center lg:gap-16">
          <div className="flex flex-col items-center">
            <PhoneMock active={active} />
            <p className="mx-auto mt-7 max-w-[21rem] text-center text-[0.8125rem] leading-snug text-white/45">
              One thread for sessions, plans and check-ins — nothing lives in a
              folder you never open.
            </p>
          </div>

          <div className="relative lg:h-[62vh] lg:overflow-hidden lg:[mask-image:linear-gradient(to_bottom,transparent_0%,black_11%,black_89%,transparent_100%)]">
            <ol ref={trackRef} className="flex flex-col">
              {steps.map((step, index) => {
                const isActive = active === index
                return (
                  <li
                    key={step.title}
                    className="relative flex flex-col justify-center border-t border-white/15 py-12 lg:h-[62vh] lg:border-t-0 lg:py-0"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-x-0 top-0 h-px origin-left bg-brand transition-transform duration-700 ease-out',
                        isActive ? 'scale-x-100' : 'scale-x-0',
                      )}
                    />
                    <span
                      aria-hidden="true"
                      className={cn(
                        'type-display block text-[3.25rem] transition-colors duration-500 lg:text-[4rem]',
                        isActive ? 'text-white' : 'text-white/25',
                      )}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <h3
                      className={cn(
                        'type-display mt-5 max-w-[18ch] text-[clamp(1.875rem,2.6vw,2.5rem)] text-balance transition-opacity duration-500',
                        isActive ? 'opacity-100' : 'opacity-55',
                      )}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={cn(
                        'mt-4 max-w-[26rem] text-[1.0625rem] leading-[1.4] font-medium text-pretty transition-colors duration-500',
                        isActive ? 'text-white/75' : 'text-white/40',
                      )}
                    >
                      {step.body}
                    </p>
                  </li>
                )
              })}
            </ol>
          </div>
        </div>
      </div>

      <AnimatedContent
        className="shell mt-8 flex flex-col items-center text-center"
        trigger="scroll"
        distance={16}
        duration={0.9}
        ease="power3.out"
      >
        <ButtonLink href={links.register} variant="light">
          Register now
        </ButtonLink>
        <p className="mt-6 text-[1.0625rem] font-semibold">
          Free to join. Book session by session.
        </p>
        <p className="mt-1 text-[0.8125rem] text-white/80">
          No card needed until you book.
        </p>
      </AnimatedContent>
    </section>
  )
}
