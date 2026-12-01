import { BadgeCheck, IndianRupee, Layers, Star } from 'lucide-react'

import { ButtonLink } from '@/components/landing/button-link'
import { SectionHeading } from '@/components/landing/section-heading'
import { SectionLabel } from '@/components/landing/section-label'
import AnimatedContent from '@/components/reactbits/AnimatedContent'
import BlurText from '@/components/reactbits/BlurText'
import ScrollVelocity from '@/components/reactbits/ScrollVelocity'
import SpotlightCard from '@/components/reactbits/SpotlightCard'
import { disciplines, links, trainerPoints } from '@/lib/site'
import { cn } from '@/lib/utils'

const half = Math.ceil(disciplines.length / 2)
const rows = [disciplines.slice(0, half), disciplines.slice(half)]

const marqueeRow = (row: string[], faded = false) => (
  <span style={faded ? { opacity: 0.42 } : undefined}>
    {row.map((discipline) => (
      <span key={discipline} className="px-5 sm:px-8">
        {discipline}
      </span>
    ))}
  </span>
)

const pointIcons = [BadgeCheck, Layers, Star, IndianRupee]

export function Trainers() {
  return (
    <section
      id="trainers"
      data-tone="dark"
      className="overflow-hidden bg-night pb-24 text-night-foreground sm:pb-32"
    >
      <div className="shell">
        <SectionLabel index={3} center>
          Trainers
        </SectionLabel>
        <SectionHeading
          center
          text="Find someone who trains the way you want."
          className="mx-auto mt-5 max-w-[13ch] text-[clamp(2.75rem,6vw,4.75rem)] text-balance"
        />
        <BlurText
          text="Every trainer on Gymzi is ID-verified, certified, and rated by people in your city — and priced per session, so nothing is locked in before you have met them."
          className="mx-auto mt-7 max-w-[38rem] justify-center text-center text-lg leading-[1.35] font-medium text-pretty text-white/70"
          animateBy="words"
          effect="blur"
          delay={38}
          stepDuration={0.26}
        />

        <AnimatedContent
          role="list"
          aria-label="Why trainers on Gymzi are different"
          className="mt-14 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4"
          trigger="scroll"
          distance={34}
          blur={7}
          scale={0.94}
          duration={1}
          stagger={0.09}
          ease="power3.out"
        >
          {trainerPoints.map((point, index) => {
            const light = index % 2 === 0
            const PointIcon = pointIcons[index] ?? BadgeCheck
            return (
              <SpotlightCard
                key={point.title}
                role="listitem"
                theme={light ? 'light' : 'dark'}
                spotlightColor={light ? 'rgba(0,0,0,0.10)' : 'rgba(255,255,255,0.22)'}
                intensity={light ? 0.9 : 1}
                proximity={120}
                className={cn(
                  'flex min-h-[23rem] flex-col justify-between gap-10',
                  light ? 'text-black' : 'text-white',
                )}
                style={
                  {
                    '--spotlight-card-surface': light
                      ? 'var(--muted)'
                      : 'var(--graphite)',
                    '--spotlight-card-border': light
                      ? 'rgba(0,0,0,0.06)'
                      : 'rgba(255,255,255,0.08)',
                    '--spotlight-card-shadow': 'none',
                    padding: '1.75rem',
                    borderRadius: '2rem',
                  } as React.CSSProperties
                }
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    aria-hidden="true"
                    className="type-display text-[3.5rem] opacity-50"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'flex size-11 shrink-0 items-center justify-center rounded-[0.85rem]',
                      light ? 'bg-black/[0.06] text-black/65' : 'liquid-glass text-white/80',
                    )}
                  >
                    <PointIcon className="size-5" />
                  </span>
                </div>
                <div>
                  <h3 className="type-display text-[1.875rem] text-balance">
                    {point.title}
                  </h3>
                  <p
                    className={cn(
                      'mt-4 text-[1.0625rem] leading-[1.3] font-medium text-pretty',
                      light ? 'text-muted-foreground' : 'text-white/75',
                    )}
                  >
                    {point.body}
                  </p>
                </div>
              </SpotlightCard>
            )
          })}
        </AnimatedContent>
      </div>

      <div className="relative isolate mt-24 overflow-hidden py-10 sm:mt-32 sm:py-14">
        <ScrollVelocity
          texts={[marqueeRow(rows[0]), marqueeRow(rows[1], true)]}
          velocity={55}
          numCopies={4}
          damping={60}
          stiffness={320}
          skewWithVelocity={7}
          scaleWithVelocity={0.035}
          fadeEdges
          draggable
          scrollerStyle={{
            fontFamily: 'var(--font-display)',
            fontVariationSettings: "'FLAR' 100",
            fontWeight: 300,
            fontSize: 'clamp(2.25rem,5.5vw,4.5rem)',
            letterSpacing: '-0.045em',
            lineHeight: 1.15,
            color: '#ffffff',
            paddingBlock: '0.08em',
          }}
        />
      </div>

      <div className="shell mt-20 grid gap-x-16 gap-y-7 sm:mt-24 lg:grid-cols-2">
        <SectionHeading
          text="Many disciplines. None of them need a gym floor."
          className="max-w-[14ch] text-[clamp(2.25rem,4.2vw,3.5rem)] text-balance"
        />
        <AnimatedContent
          className="lg:pt-2"
          trigger="scroll"
          distance={26}
          blur={6}
          duration={1}
          delay={0.12}
          ease="power3.out"
        >
          <p className="max-w-[36rem] text-lg leading-[1.35] font-medium text-pretty text-white/70">
            If a trainer can carry it in one bag — a mat, bands, gloves, a rope —
            they can teach it at your place. Calisthenics on a terrace, yoga at
            6am, zumba with four friends, boxing pads in the living room.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            <ButtonLink href={links.register} variant="light">
              Register now
            </ButtonLink>
            <p className="max-w-[18rem] text-[0.9375rem] leading-snug text-white/70">
              Filter by discipline, format, area and the hours you are actually
              free.
            </p>
          </div>
        </AnimatedContent>
      </div>
    </section>
  )
}
