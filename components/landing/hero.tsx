'use client'

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { BadgeCheck } from 'lucide-react'
import Image from 'next/image'
import { useRef } from 'react'

import { ButtonLink } from '@/components/landing/button-link'
import { ParallaxLayer } from '@/components/motion/parallax-layer'
import AnimatedContent from '@/components/reactbits/AnimatedContent'
import SplitText from '@/components/reactbits/SplitText'
import { disciplines, formats, links } from '@/lib/site'

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const opacity = useTransform(scrollYProgress, [0.4, 0.9], [1, 0])
  const y = useTransform(scrollYProgress, [0.4, 1], [0, -70])

  return (
    <section
      ref={sectionRef}
      id="top"
      data-tone="dark"
      className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-night text-night-foreground"
    >
      <ParallaxLayer
        className="absolute inset-0 -z-20"
        from={0}
        to={170}
        offset={['start start', 'end start']}
        spring={false}
      >
        <div className="ken-burns absolute inset-0">
          <Image
            src="/images/hero.jpg"
            alt="A trainer coaching a client through a plank on a rooftop terrace at sunset"
            fill
            priority
            sizes="100vw"
            className="scale-110 object-cover object-[70%_center]"
          />
        </div>
      </ParallaxLayer>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-black/55 via-black/30 to-black/75"
      />
      <div aria-hidden="true" className="bg-hero-tint absolute inset-0 -z-10" />

      <motion.div
        className="mx-auto w-full max-w-[62rem] px-6 pt-44 pb-20 sm:px-10 sm:pb-28"
        style={reduced ? undefined : { opacity, y }}
      >
        <SplitText
          tag="h1"
          text="Fitness without the friction."
          className="type-display max-w-[9em] text-[2.75rem] text-balance sm:text-[3.5rem] lg:text-[3.75rem]"
          splitType="words"
          effect="rise"
          mask
          textAlign="left"
          delay={0.15}
          duration={1}
          staggerFrom="start"
        />
        <AnimatedContent
          trigger="mount"
          direction="vertical"
          distance={22}
          blur={8}
          duration={1.1}
          delay={0.45}
          ease="power3.out"
        >
          <p className="mt-5 max-w-[30rem] text-[1.0625rem] leading-[1.55] text-pretty text-white/85">
            A verified trainer at your door. A live class in your bedroom. One
            coach split between you and your friends. And a nutritionist who
            works off{' '}
            <strong className="font-semibold text-white">
              what you actually eat.
            </strong>
          </p>
        </AnimatedContent>
        <AnimatedContent
          trigger="mount"
          direction="vertical"
          distance={18}
          blur={6}
          duration={1}
          delay={0.62}
          ease="power3.out"
          className="mt-7"
        >
          <ButtonLink href={links.register} variant="light">
            Register now
          </ButtonLink>
        </AnimatedContent>
        <AnimatedContent
          trigger="mount"
          direction="vertical"
          distance={14}
          duration={0.9}
          delay={0.78}
          ease="power2.out"
        >
          <div className="liquid-glass mt-7 inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-full px-5 py-3 text-[0.8125rem] font-medium text-white/85">
            <span className="inline-flex items-center gap-1.5">
              <BadgeCheck className="size-4 text-brand" aria-hidden="true" />
              Verified trainers
            </span>
            <span
              aria-hidden="true"
              className="hidden h-3.5 w-px bg-white/25 sm:block"
            />
            <span>{disciplines.length} disciplines</span>
            <span
              aria-hidden="true"
              className="hidden h-3.5 w-px bg-white/25 sm:block"
            />
            <span>{formats.length} ways to train</span>
            <span
              aria-hidden="true"
              className="hidden h-3.5 w-px bg-white/25 sm:block"
            />
            <span>Free to join</span>
          </div>
        </AnimatedContent>
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 bottom-8 hidden items-center gap-3 text-[0.6875rem] font-medium tracking-[0.22em] text-white/55 uppercase sm:flex sm:right-10"
      >
        <span>Scroll</span>
        <span className="relative block h-12 w-px overflow-hidden bg-white/25">
          <span className="scroll-cue absolute inset-x-0 top-0 block h-4 bg-white/90" />
        </span>
      </div>
    </section>
  )
}
