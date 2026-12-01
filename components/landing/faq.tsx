import { ChevronDown } from 'lucide-react'

import { ButtonLink } from '@/components/landing/button-link'
import { SectionHeading } from '@/components/landing/section-heading'
import { links } from '@/lib/site'

const questions = [
  {
    question: 'Do I need a membership?',
    answer:
      'No. Gymzi is free to join, with no membership or lock-in. You pay for the session you choose to book.',
  },
  {
    question: 'Where can I train?',
    answer:
      'Choose a trainer who comes to you, join a live online class, or share a coach with friends. Gymzi is also building gym listings city by city.',
  },
  {
    question: 'How do I choose a trainer?',
    answer:
      'Browse by discipline, rate, reviews, area and availability. Trainer profiles include ID and certification checks so you can make an informed choice.',
  },
  {
    question: 'Can I train with friends?',
    answer:
      'Yes. Group sessions let you share one trainer. The trainer sets the group rate, and each person pays their share of that session.',
  },
  {
    question: 'Can I get help with nutrition too?',
    answer:
      'Yes. You can find a nutritionist for a video or in-person consult and work on a plan shaped around your routine, goals and the food you actually eat.',
  },
  {
    question: 'I’m a trainer or nutritionist. How do I join?',
    answer:
      'Use the registration flow to create your profile. Gym listings are being built, and gym owners can register their interest there too.',
  },
]

export function Faq() {
  return (
    <section id="faq" data-tone="light" className="bg-muted py-24 sm:py-32">
      <div className="shell grid gap-12 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            text="Good questions. Straight answers."
            className="max-w-[12ch] text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[0.98] text-balance"
          />
          <p className="mt-5 max-w-[25rem] text-[1.0625rem] leading-[1.4] font-medium text-pretty text-muted-foreground">
            The practical details, before you pick your first session.
          </p>
          <ButtonLink href={links.register} className="mt-7">
            Find your starting point
          </ButtonLink>
        </div>

        <div className="border-b border-black/15">
          {questions.map((item) => (
            <details
              key={item.question}
              name="gymzi-faq"
              className="group border-t border-black/15"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:py-7 [&::-webkit-details-marker]:hidden">
                <span className="text-[1.125rem] leading-tight font-semibold sm:text-[1.25rem]">
                  {item.question}
                </span>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white/75 transition-colors duration-300 group-open:bg-black group-open:text-white group-hover:bg-black group-hover:text-white">
                  <ChevronDown
                    className="size-5 transition-transform duration-300 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </span>
              </summary>
              <div className="details-panel max-w-[43rem] pb-7 pr-14 text-[1rem] leading-[1.45] text-pretty text-muted-foreground sm:pb-8 sm:text-[1.0625rem]">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
