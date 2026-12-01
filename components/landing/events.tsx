import Image from 'next/image'

import { ButtonLink } from '@/components/landing/button-link'
import { SectionHeading } from '@/components/landing/section-heading'
import { SectionLabel } from '@/components/landing/section-label'
import { Rail } from '@/components/landing/rail'
import AnimatedContent from '@/components/reactbits/AnimatedContent'
import BlurText from '@/components/reactbits/BlurText'
import { events, links } from '@/lib/site'

export function Events() {
  return (
    <section
      id="events"
      data-tone="light"
      className="bg-background py-24 sm:py-32"
    >
      <div className="shell">
        <SectionLabel index={6} center tone="light">
          Events
        </SectionLabel>
        <SectionHeading
          center
          text="Some weeks you want a crowd."
          className="mx-auto mt-5 max-w-[13ch] text-[clamp(2.75rem,7.2vw,5.75rem)] leading-[0.98] text-balance"
        />
        <BlurText
          text="Bootcamps, runs, workshops and studio nights posted by trainers and gyms in your city. Turn up alone, leave with people."
          className="mx-auto mt-7 max-w-[36rem] justify-center text-center text-lg leading-[1.35] font-medium text-pretty text-muted-foreground"
          animateBy="words"
          effect="blur"
          delay={26}
          stepDuration={0.22}
        />
      </div>

      <AnimatedContent
        className="mt-14 sm:mt-16"
        trigger="scroll"
        distance={38}
        blur={8}
        wipe="up"
        duration={1.2}
        ease="power3.out"
      >
        <Rail
          label="Kinds of events on Gymzi"
          tone="light"
          controlsClassName="lg:hidden"
          footer={
            <ButtonLink
              href={links.events}
              variant="soft"
              className="lg:mx-auto lg:mt-4"
            >
              See this week in your city
            </ButtonLink>
          }
        >
          {events.map((event) => (
            <li
              key={event.tag}
              className="event-card flex w-[min(20rem,78vw)] shrink-0 snap-start flex-col transition-transform duration-500 ease-out hover:-translate-y-1.5 lg:w-auto lg:min-w-0 lg:flex-1"
            >
              <div className="group relative isolate flex aspect-square flex-col justify-end overflow-hidden rounded-[1.75rem] bg-graphite p-6 text-white">
                <Image
                  src={event.image || '/placeholder.svg'}
                  alt={event.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 78vw"
                  className="-z-20 object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-linear-to-b from-transparent via-black/10 to-black/80"
                />
                <p className="type-display text-[2rem] transition-transform duration-700 ease-out group-hover:-translate-y-1">
                  {event.tag}
                </p>
              </div>
              <h3 className="mt-5 text-[1.1875rem] leading-[1.25] font-medium text-pretty">
                {event.title}
              </h3>
              <p className="mt-2 text-[0.9375rem] leading-[1.35] text-pretty text-muted-foreground">
                {event.body}
              </p>
            </li>
          ))}
        </Rail>
      </AnimatedContent>
    </section>
  )
}
