import Image from 'next/image'

import { ButtonLink } from '@/components/landing/button-link'
import { SectionHeading } from '@/components/landing/section-heading'
import { SectionLabel } from '@/components/landing/section-label'
import { ParallaxLayer } from '@/components/motion/parallax-layer'
import AnimatedContent from '@/components/reactbits/AnimatedContent'
import BlurText from '@/components/reactbits/BlurText'
import { links, nutritionSteps } from '@/lib/site'

export function Nutrition() {
  return (
    <section id="nutrition" data-tone="light" className="bg-background px-3 sm:px-6">
      <div
        data-tone="dark"
        className="relative isolate mx-auto max-w-[82.5rem] overflow-hidden rounded-[2rem] bg-graphite px-6 py-12 text-white sm:rounded-[2.5rem] sm:px-14 sm:py-16"
      >
        <ParallaxLayer
          className="absolute inset-0 -z-20"
          distance={55}
          spring={false}
        >
          <Image
            src="/images/nutrition.jpg"
            alt="A home-cooked thali with dal, vegetables, rotis and curd beside an open notebook"
            fill
            sizes="(min-width: 1320px) 1320px, 100vw"
            className="scale-110 object-cover"
          />
        </ParallaxLayer>
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-b from-black/75 via-black/55 to-black/65"
        />

        <AnimatedContent
          trigger="scroll"
          distance={18}
          duration={0.8}
          ease="power2.out"
        >
          <SectionLabel index={6}>Nutrition</SectionLabel>
        </AnimatedContent>
        <SectionHeading
          text="Train all you like. The kitchen decides."
          className="mt-7 max-w-[16ch] text-[clamp(2.5rem,4.6vw,3.5rem)] text-balance"
        />
        <BlurText
          text="A Gymzi nutritionist reads your body type, your routine and your goal before they say a word about food. An ectomorph chasing size and an endomorph chasing fat loss do not get the same plan — and neither of you gets a generic PDF."
          className="mt-5 max-w-[39rem] text-lg leading-[1.3] font-medium text-pretty text-white/85"
          animateBy="words"
          effect="blur"
          delay={24}
          stepDuration={0.2}
        />
        <AnimatedContent
          className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3"
          trigger="scroll"
          distance={16}
          duration={0.8}
          delay={0.1}
        >
          <ButtonLink href={links.nutritionists} variant="light" size="sm">
            Find a nutritionist
          </ButtonLink>
          <p className="text-[0.9375rem] text-white/80">
            Consults run over video or in person.
          </p>
        </AnimatedContent>

        <AnimatedContent
          role="list"
          aria-label="How the nutrition plan is built"
          className="mt-16 grid gap-4 sm:mt-24 lg:grid-cols-3 lg:pl-[12%]"
          trigger="scroll"
          distance={30}
          blur={7}
          duration={1}
          stagger={0.11}
          ease="power3.out"
        >
          {nutritionSteps.map((step, index) => (
            <div
              key={step.title}
              role="listitem"
              className="rounded-[1.25rem] border border-white/20 bg-white/15 p-5 backdrop-blur-xl sm:p-6"
            >
              <p className="text-xs font-semibold tracking-[0.06em] text-white/75 uppercase">
                Step {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-3 text-[1.1875rem] leading-tight font-semibold">
                {step.title}
              </h3>
              <p className="mt-2 text-[0.9375rem] leading-[1.35] text-pretty text-white/85">
                {step.body}
              </p>
            </div>
          ))}
        </AnimatedContent>
      </div>
    </section>
  )
}
