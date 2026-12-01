'use client'

import { User, Users } from 'lucide-react'
import { useState } from 'react'

import { SectionHeading } from '@/components/landing/section-heading'
import { SectionLabel } from '@/components/landing/section-label'
import AnimatedContent from '@/components/reactbits/AnimatedContent'
import BlurText from '@/components/reactbits/BlurText'
import CountUp from '@/components/reactbits/CountUp'
import { ParallaxLayer } from '@/components/motion/parallax-layer'
import { LiquidArt } from '@/components/ui/liquid-art'
import { groupRates } from '@/lib/site'

const decimalsFor = (value: number) => (Math.round(value * 100) % 10 === 0 ? 1 : 2)

export function GroupRates() {
  const [selected, setSelected] = useState(groupRates.length - 1)
  const current = groupRates[selected]

  return (
    <section
      id="group-rates"
      data-tone="light"
      className="bg-background py-24 sm:py-32"
    >
      <div className="shell">
        <SectionLabel index={4} center tone="light">
          Group rates
        </SectionLabel>
        <SectionHeading
          center
          text="You pay less. Your trainer earns more."
          className="mx-auto mt-5 max-w-[13ch] text-[clamp(2.75rem,7.2vw,5.75rem)] leading-[0.98] text-balance"
        />
        <BlurText
          text="A group session is priced as its own thing — not a solo hour cut into pieces. Everyone pays less than they would training alone, and the coach takes home more for the same hour. That is why good trainers say yes to your friends."
          className="mx-auto mt-7 max-w-[40rem] justify-center text-center text-lg leading-[1.35] font-medium text-pretty text-muted-foreground"
          animateBy="words"
          effect="blur"
          delay={26}
          stepDuration={0.22}
        />

        <AnimatedContent
          className="mt-14 grid gap-4 sm:mt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
          trigger="scroll"
          distance={36}
          blur={8}
          duration={1.1}
          stagger={0.12}
          ease="power3.out"
        >
          <fieldset className="flex flex-col gap-1 rounded-[2rem] bg-muted p-3">
            <legend className="sr-only">Group size</legend>
            {groupRates.map((rate, index) => {
              const Icon = index === 0 ? User : Users
              return (
                <label
                  key={rate.label}
                  className="flex flex-1 cursor-pointer items-center gap-4 rounded-[1.375rem] px-5 py-5 transition-colors duration-300 hover:bg-black/5 has-checked:bg-white has-checked:shadow-[0_2px_12px_rgb(0_0_0/0.08)] has-focus-visible:outline-2 has-focus-visible:-outline-offset-2 has-focus-visible:outline-ring"
                >
                  <input
                    type="radio"
                    name="group-size"
                    className="sr-only"
                    checked={selected === index}
                    onChange={() => setSelected(index)}
                  />
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-black text-white">
                    <Icon className="size-[1.125rem]" aria-hidden="true" />
                  </span>
                  <span className="flex-1 text-[1.25rem] font-medium">
                    {rate.label}
                  </span>
                  <span className="text-[1.0625rem] text-muted-foreground tabular-nums">
                    {rate.pays.toFixed(decimalsFor(rate.pays))}× each
                  </span>
                </label>
              )
            })}
          </fieldset>

          <div
            aria-live="polite"
            className="relative isolate flex flex-col justify-between gap-12 overflow-hidden rounded-[2rem] bg-graphite p-8 text-white sm:p-10"
          >
            <div className="absolute inset-0 -z-10 overflow-hidden">
              <ParallaxLayer
                className="absolute inset-0 scale-110"
                distance={26}
                spring={false}
              >
                <LiquidArt art="ember" seed={11} className="opacity-60" />
              </ParallaxLayer>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
              <p className="text-[1.75rem] leading-none font-semibold tracking-[-0.04em] lowercase">
                gymzi
              </p>
              <p className="text-[1.0625rem] font-medium text-white/70">
                Against the same trainer&apos;s solo hour.
              </p>
            </div>

            <div className="flex flex-col gap-8 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:items-end sm:gap-6">
              <div>
                <p className="text-[0.9375rem] font-medium text-white/70">
                  Each of you pays
                </p>
                <CountUp
                  key={`pays-${selected}`}
                  to={current.pays}
                  from={0}
                  decimals={decimalsFor(current.pays)}
                  suffix="×"
                  duration={1.1}
                  easing="expo"
                  className="type-display mt-3 block text-[clamp(4rem,9vw,6.5rem)] tabular-nums"
                />
                <p className="mt-3 text-[0.9375rem] text-white/70">
                  of the solo price
                </p>
              </div>
              <p
                aria-hidden="true"
                className="hidden pb-10 text-lg text-white/60 italic sm:block"
              >
                and
              </p>
              <div>
                <p className="text-[0.9375rem] font-medium text-white/70">
                  The trainer takes home
                </p>
                <CountUp
                  key={`earns-${selected}`}
                  to={current.earns}
                  from={0}
                  decimals={decimalsFor(current.earns)}
                  suffix="×"
                  duration={1.1}
                  delay={0.08}
                  easing="expo"
                  className="type-display mt-3 block text-[clamp(4rem,9vw,6.5rem)] tabular-nums"
                />
                <p className="mt-3 text-[0.9375rem] text-white/70">
                  of a solo hour
                </p>
              </div>
            </div>

            <p className="type-display max-w-[30rem] text-[1.625rem] leading-[1.12] text-pretty sm:text-[1.875rem]">
              {current.note}
            </p>
          </div>
        </AnimatedContent>

        <p className="mt-6 text-center text-[0.9375rem] text-muted-foreground">
          Trainers set their own group rate. Shown as a share of their one-to-one
          price.
        </p>
      </div>
    </section>
  )
}
