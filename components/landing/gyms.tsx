import { Check, Hammer } from 'lucide-react'

import { ButtonLink } from '@/components/landing/button-link'
import { SectionHeading } from '@/components/landing/section-heading'
import { SectionLabel } from '@/components/landing/section-label'
import AnimatedContent from '@/components/reactbits/AnimatedContent'
import BlurText from '@/components/reactbits/BlurText'
import { LiquidArt } from '@/components/ui/liquid-art'
import { gymListing, links } from '@/lib/site'

export function Gyms() {
  return (
    <section id="gyms" data-tone="light" className="bg-background pb-24 sm:pb-32">
      <div className="shell">
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-2 lg:items-end">
          <div>
            <SectionLabel index={7} tone="light">
              Gyms
            </SectionLabel>
            <SectionHeading
              text="Gym listings are what we are building next."
              className="mt-5 max-w-[15ch] text-[clamp(2.5rem,5.2vw,4.25rem)] text-balance"
            />
          </div>
          <BlurText
            text="We are signing up gyms city by city so you can judge a floor honestly before you visit it — and book a free trial from the listing."
            className="max-w-[34rem] text-lg leading-[1.35] font-medium text-pretty text-muted-foreground lg:justify-self-end"
            animateBy="words"
            effect="blur"
            delay={26}
            stepDuration={0.22}
          />
        </div>

        <AnimatedContent
          className="mt-12 grid gap-4 sm:mt-16 lg:grid-cols-2"
          trigger="scroll"
          distance={34}
          blur={8}
          duration={1.1}
          stagger={0.12}
          ease="power3.out"
        >
          <div className="rounded-[2rem] bg-muted p-8 sm:p-10">
            <p className="text-[0.9375rem] font-medium text-muted-foreground">
              On every listing
            </p>
            <dl className="mt-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
              {gymListing.map((item) => (
                <div key={item.term} className="flex items-start gap-3">
                  <Check className="mt-1 size-4 shrink-0" aria-hidden="true" />
                  <div>
                    <dt className="text-[1.0625rem] font-semibold">{item.term}</dt>
                    <dd className="mt-0.5 text-[0.9375rem] leading-[1.35] text-muted-foreground">
                      {item.detail}
                    </dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>

          <div className="bg-dawn relative isolate flex flex-col overflow-hidden rounded-[2rem] p-8 sm:p-10">
            <LiquidArt
              art="glacier"
              seed={4}
              className="absolute inset-0 -z-10 opacity-90"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -z-10 bg-white/25"
            />
            <div className="flex items-center justify-between gap-4">
              <p className="text-[0.9375rem] font-medium text-muted-foreground">
                Partner gyms
              </p>
              <p className="inline-flex items-center gap-1.5 rounded-full bg-black px-3 py-1.5 text-[0.6875rem] font-semibold tracking-[0.06em] text-white uppercase">
                <Hammer className="size-3.5" aria-hidden="true" />
                In build
              </p>
            </div>
            <p className="type-display mt-10 max-w-[16ch] text-[clamp(2rem,3.4vw,2.75rem)] leading-[1.04] text-balance">
              Register now and we will tell you the day your area goes live.
            </p>
            <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-4 pt-12">
              <ButtonLink href={links.gyms}>Explore Partner Gyms</ButtonLink>
              <a
                href={links.register}
                className="rounded-sm text-[1.0625rem] font-medium underline underline-offset-4 hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                Run a gym? Register here
              </a>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  )
}
