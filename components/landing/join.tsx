import { ButtonLink } from '@/components/landing/button-link'
import AnimatedContent from '@/components/reactbits/AnimatedContent'
import SplitText from '@/components/reactbits/SplitText'
import { joinStats, links } from '@/lib/site'

export function Join() {
  return (
    <section id="join" aria-labelledby="join-title">
      <AnimatedContent
        trigger="scroll"
        distance={16}
        duration={0.8}
        ease="power2.out"
      >
        <p className="text-[0.9375rem] font-medium text-white/80">No waitlist</p>
      </AnimatedContent>
      <SplitText
        tag="h2"
        text="Sign up today. Train tomorrow."
        className="type-display mt-5 max-w-[12ch] text-[clamp(3rem,9vw,6.75rem)] leading-[0.95] text-balance"
        splitType="words"
        effect="rise"
        mask
        textAlign="left"
        trigger="view"
        duration={0.95}
        staggerFrom="start"
        threshold={0.1}
      />
      <AnimatedContent
        className="mt-7 max-w-[34rem]"
        trigger="scroll"
        distance={22}
        blur={6}
        duration={1}
        delay={0.1}
        ease="power3.out"
      >
        <p className="text-lg leading-[1.35] font-medium text-pretty text-white/85">
          No invite code, no approval queue, no waiting for a launch email.
          Create an account and every verified trainer and nutritionist in your
          city opens up.
        </p>
      </AnimatedContent>
      <AnimatedContent
        className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3"
        trigger="scroll"
        distance={16}
        duration={0.9}
        delay={0.18}
        ease="power3.out"
      >
        <ButtonLink href={links.register} variant="light">
          Register now
        </ButtonLink>
        <p className="text-[0.9375rem] text-white/80">
          No card needed until you book.
        </p>
      </AnimatedContent>

      <AnimatedContent
        className="mt-14 grid max-w-[46rem] gap-8 border-t border-white/25 pt-8 sm:grid-cols-3"
        trigger="scroll"
        distance={24}
        blur={5}
        duration={0.9}
        stagger={0.1}
        ease="power3.out"
      >
        {joinStats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse gap-2">
            <dt className="text-[0.9375rem] text-white/80">{stat.label}</dt>
            <dd className="type-display text-[2.25rem]">{stat.value}</dd>
          </div>
        ))}
      </AnimatedContent>
    </section>
  )
}
