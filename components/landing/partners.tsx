import { ChevronDown } from 'lucide-react'

import { ButtonLink } from '@/components/landing/button-link'
import { SectionHeading } from '@/components/landing/section-heading'
import { SectionLabel } from '@/components/landing/section-label'
import AnimatedContent from '@/components/reactbits/AnimatedContent'
import { links, partners } from '@/lib/site'

export function Partners() {
  return (
    <section
      id="work-with-us"
      data-tone="light"
      className="bg-background pb-24 sm:pb-32"
    >
      <div className="shell">
        <SectionLabel index={9} tone="light">
          Work with Gymzi
        </SectionLabel>
        <SectionHeading
          text="Teach, consult or run a floor? Open your side."
          className="mt-5 max-w-[16ch] text-[clamp(2.5rem,5.2vw,4.25rem)] text-balance"
        />

        <AnimatedContent
          className="mt-12 border-b border-black/15 sm:mt-16"
          trigger="scroll"
          distance={26}
          blur={5}
          duration={0.9}
          stagger={0.1}
          ease="power3.out"
        >
          {partners.map((partner) => (
            <details
              key={partner.title}
              name="work-with-gymzi"
              className="group border-t border-black/15"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-7 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring [&::-webkit-details-marker]:hidden">
                <span className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-7">
                  <span className="type-display text-[1.875rem] transition-transform duration-500 ease-out group-hover:translate-x-1 sm:text-[2.5rem]">
                    {partner.title}
                  </span>
                  <span className="text-[1.0625rem] font-medium text-muted-foreground">
                    {partner.summary}
                  </span>
                </span>
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-muted transition-colors duration-300 group-open:bg-black group-open:text-white group-hover:bg-black group-hover:text-white">
                  <ChevronDown
                    className="size-5 transition-transform duration-300 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </span>
              </summary>

              <div className="details-panel pb-10">
                <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
                  {partner.points.map((point) => (
                    <li key={point.title}>
                      <h3 className="text-[1.0625rem] font-semibold">
                        {point.title}
                      </h3>
                      <p className="mt-1.5 text-[0.9375rem] leading-[1.4] text-pretty text-muted-foreground">
                        {point.body}
                      </p>
                    </li>
                  ))}
                </ul>
                <div className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
                    <ButtonLink href={links.register}>{partner.cta}</ButtonLink>
                  <p className="text-[0.9375rem] text-muted-foreground">
                    {partner.note}
                  </p>
                </div>
              </div>
            </details>
          ))}
        </AnimatedContent>
      </div>
    </section>
  )
}
