import { BadgeCheck, LockOpen } from 'lucide-react'
import Image from 'next/image'

import { Join } from '@/components/landing/join'
import { ParallaxLayer } from '@/components/motion/parallax-layer'
import AnimatedContent from '@/components/reactbits/AnimatedContent'
import { links, sectionNav, socials } from '@/lib/site'

const columns = [
  {
    title: 'Explore',
    items: sectionNav.filter((item) => item.href !== '#how-it-works'),
  },
  { title: 'Follow Gymzi', items: socials },
  {
    title: 'Legal',
    items: [
      { label: 'Privacy', href: links.privacy },
      { label: 'Terms', href: links.terms },
      { label: 'Contact', href: links.contact },
    ],
  },
]

export function SiteFooter() {
  return (
    <footer
      data-tone="dark"
      className="relative isolate overflow-hidden bg-night text-night-foreground"
    >
      <ParallaxLayer
        className="absolute inset-0 -z-20"
        from={40}
        to={-40}
        offset={['start end', 'end end']}
        spring={false}
      >
        <Image
          src="/images/join.png"
          alt=""
          fill
          sizes="100vw"
          className="scale-105 object-cover object-[72%_top]"
        />
      </ParallaxLayer>
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-black/45 via-black/55 to-black/85"
      />

      <div className="shell pt-52 pb-10 sm:pt-72">
        <Join />

        <AnimatedContent
          className="mt-24 grid gap-14 sm:mt-28 lg:grid-cols-[1fr_auto] lg:gap-24"
          trigger="scroll"
          distance={24}
          blur={5}
          duration={0.9}
          stagger={0.12}
          ease="power3.out"
        >
          <div className="grid grid-cols-2 gap-x-10 gap-y-12 sm:grid-cols-3 sm:gap-x-20 lg:w-fit">
            {columns.map((column) => (
              <nav key={column.title} aria-label={column.title}>
                <h2 className="type-display text-[1.875rem]">{column.title}</h2>
                <ul className="mt-5 flex flex-col gap-3">
                  {column.items.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        className="rounded-sm text-[1.125rem] font-medium hover:text-white/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          <div className="lg:text-right">
            <p className="inline-flex items-center gap-3">
              <Image
                src="/images/gymzi-mark.png"
                alt=""
                width={44}
                height={44}
                className="size-11"
              />
              <span className="text-[3rem] leading-none font-semibold tracking-[-0.04em] lowercase">
                Gymzi
              </span>
            </p>
            <p className="mt-5 max-w-[19rem] text-[1.0625rem] leading-[1.35] font-medium text-pretty text-white/85 lg:ml-auto">
              Fitness, coached. Trainer spotlights, class nights, and the areas
              we open next.
            </p>
          </div>
        </AnimatedContent>

        <ul className="mt-16 flex flex-wrap items-center gap-x-9 gap-y-3 text-[0.6875rem] font-medium tracking-[0.02em] text-white/80 uppercase">
          <li>© 2026 Gymzi</li>
          <li className="flex items-center gap-2">
            <BadgeCheck className="size-3.5" aria-hidden="true" />
            Verified trainers only
          </li>
          <li className="flex items-center gap-2">
            <LockOpen className="size-3.5" aria-hidden="true" />
            No membership and no lock-in
          </li>
        </ul>
      </div>
    </footer>
  )
}
