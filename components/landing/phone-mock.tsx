import { ChevronRight, Users, Video } from 'lucide-react'

import { cn } from '@/lib/utils'

const week = [
  { day: 'M', done: true },
  { day: 'T', done: false },
  { day: 'W', done: true },
  { day: 'T', done: true },
  { day: 'F', done: false },
  { day: 'S', done: true },
  { day: 'S', done: false },
]

const sessions = [
  { initials: 'PN', name: 'Priya N.', detail: 'Live HIIT · Online', Icon: Video },
  { initials: 'SH', name: 'Squad HIIT', detail: 'Group of 4 · Park', Icon: Users },
]

/**
 * The app mock used in "How it works". `active` dims the two panels the current
 * step is not talking about, so the phone follows the copy as you scroll. The
 * dimming is desktop-only: on a phone all three panels stay readable.
 */
export function PhoneMock({ active = 0 }: { active?: number }) {
  const panel = (index: number) =>
    cn(
      'transition-opacity duration-700 ease-out',
      active === index ? 'opacity-100' : 'lg:opacity-40',
    )

  return (
    <div
      role="img"
      aria-label="The Gymzi app showing a goal, two booked sessions and a week of training"
      className="phone-mock mx-auto w-[min(25rem,52vh)] max-w-full rounded-[3.75rem] bg-linear-to-b from-neutral-200 via-neutral-500 to-neutral-300 p-[3px]"
    >
      <div
        aria-hidden="true"
        className="flex flex-col gap-3.5 rounded-[3.6rem] border-[9px] border-black bg-[#f4f4f4] px-4 pt-4 pb-8 text-black"
      >
        <div className="mx-auto h-8 w-28 rounded-full bg-black" />

        <div className={cn('mt-1 rounded-[1.75rem] bg-white p-[1.125rem]', panel(0))}>
          <p className="text-[0.8125rem] text-black/60">Your goal</p>
          <p className="type-display mt-1.5 text-[2rem]">A first pull-up</p>
          <div className="mt-3.5 flex flex-wrap gap-1.5 text-[0.8125rem] font-medium">
            <span className="rounded-full bg-brand px-3 py-1.5">At home</span>
            <span className="rounded-full bg-black/[0.06] px-3 py-1.5">
              Online
            </span>
            <span className="rounded-full bg-black/[0.06] px-3 py-1.5">
              With my crew
            </span>
          </div>
        </div>

        <div className={cn('flex flex-col gap-2.5', panel(1))}>
          <p className="px-1 pt-1 text-[1rem] font-medium">Booked sessions</p>

          {sessions.map(({ initials, name, detail, Icon }) => (
            <div
              key={name}
              className="flex items-center gap-3.5 rounded-[1.75rem] bg-white p-3.5"
            >
              <span className="flex size-[2.75rem] shrink-0 items-center justify-center rounded-full bg-black text-[0.8125rem] font-semibold text-white">
                {initials}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.9375rem] font-semibold">
                  {name}
                </span>
                <span className="flex items-center gap-1.5 text-[0.75rem] text-black/60">
                  <Icon className="size-4" />
                  {detail}
                </span>
              </span>
              <ChevronRight className="size-[1.125rem] text-black/40" />
            </div>
          ))}
        </div>

        <div className={cn('rounded-[1.75rem] bg-white p-[1.125rem]', panel(2))}>
          <p className="text-[0.8125rem] text-black/60">This week</p>
          <div className="mt-3.5 grid grid-cols-7 text-center text-[0.75rem] text-black/60">
            {week.map((entry, index) => (
              <div key={index} className="flex flex-col items-center gap-2">
                <span>{entry.day}</span>
                <span
                  className={cn(
                    'size-[1.375rem] rounded-full',
                    entry.done ? 'bg-brand' : 'border border-black/20',
                  )}
                />
              </div>
            ))}
          </div>
          <p className="mt-4 border-t border-black/10 pt-3.5 text-[0.75rem] text-black/70">
            Miss one and someone notices.
          </p>
        </div>
      </div>
    </div>
  )
}
