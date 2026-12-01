'use client'

import { Menu, X } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState, useSyncExternalStore } from 'react'

import { ButtonLink } from '@/components/landing/button-link'
import { announcement, headerNav, links, sectionNav } from '@/lib/site'
import { cn } from '@/lib/utils'

const PROBE_Y = 72

function subscribe(onChange: () => void) {
  window.addEventListener('scroll', onChange, { passive: true })
  window.addEventListener('resize', onChange)
  return () => {
    window.removeEventListener('scroll', onChange)
    window.removeEventListener('resize', onChange)
  }
}

function getSnapshot() {
  let tone = 'light'
  for (const element of document.querySelectorAll<HTMLElement>('[data-tone]')) {
    const { top, bottom } = element.getBoundingClientRect()
    if (top <= PROBE_Y && bottom > PROBE_Y) tone = element.dataset.tone ?? tone
  }
  return `${tone}:${window.scrollY > 24 ? 'scrolled' : 'top'}`
}

function getServerSnapshot() {
  return 'dark:top'
}

export function SiteHeader() {
  const [tone, position] = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  ).split(':')
  const [open, setOpen] = useState(false)
  const [tucked, setTucked] = useState(false)

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setTucked(y > lastY && y > 260)
      lastY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    const desktop = window.matchMedia('(min-width: 64rem)')
    const { overflow } = document.documentElement.style
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', close)
    return () => {
      document.documentElement.style.overflow = overflow
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', close)
    }
  }, [open])

  const dark = open || tone === 'dark'
  const solid = position === 'scrolled' && !open

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[transform,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform',
        tucked && !open ? '-translate-y-full' : 'translate-y-0',
        dark ? 'text-white' : 'text-black',
      )}
    >
      <p className="bg-dawn flex h-9 items-center justify-center px-4 text-center text-[0.8125rem] font-medium text-black sm:text-[0.9375rem]">
        <a
          href={links.register}
          className="rounded-sm underline underline-offset-[3px] hover:no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          {announcement.lead}
          <span className="hidden sm:inline"> {announcement.rest}</span>
        </a>
      </p>

      <div
        className={cn(
          'transition-[background-color] duration-300',
          solid && 'backdrop-blur-xl',
          solid && (dark ? 'bg-black/60' : 'bg-white/80'),
        )}
      >
        <div className="flex h-[4.5rem] items-center justify-between gap-4 px-5 sm:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            className="flex items-center gap-2.5 justify-self-start rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
          >
            <Image
              src="/images/gymzi-mark.png"
              alt=""
              width={30}
              height={30}
              className="size-[30px]"
            />
            <span className="text-[1.625rem] leading-none font-semibold tracking-[-0.04em] lowercase lg:sr-only">
              Gymzi
            </span>
          </a>

          <span
            aria-hidden="true"
            className="hidden text-[1.75rem] leading-none font-semibold tracking-[-0.04em] lowercase lg:block"
          >
            gymzi
          </span>

          <div className="flex items-center gap-1 justify-self-end lg:gap-7">
            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-6 text-[1.0625rem] font-medium">
                {[...headerNav, { label: 'Login', href: links.login }].map(
                  (item) => (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className="group/nav relative rounded-sm opacity-80 transition-opacity hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-current"
                      >
                        {item.label}
                        <span
                          aria-hidden="true"
                          className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-out group-hover/nav:scale-x-100"
                        />
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </nav>
            <ButtonLink
              href={links.register}
              size="sm"
              variant={dark ? 'light' : 'dark'}
              className="lg:h-[3.25rem] lg:px-6 lg:text-[1.0625rem]"
            >
              Register now
            </ButtonLink>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen((value) => !value)}
              className="inline-flex size-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current lg:hidden"
            >
              {open ? (
                <X className="size-6" aria-hidden="true" />
              ) : (
                <Menu className="size-6" aria-hidden="true" />
              )}
              <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            </button>
          </div>
        </div>
      </div>

      <nav
        id="site-menu"
        aria-label="Sections"
        hidden={!open}
        className="fixed inset-0 -z-10 overflow-y-auto bg-night px-5 pt-36 pb-10 sm:px-10 lg:hidden"
      >
        <ul className="flex flex-col">
          {sectionNav.map((item) => (
            <li key={item.href} className="border-b border-white/15">
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="type-display block rounded-md py-4 text-[2.25rem] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href={links.login}
          className="mt-8 inline-block rounded-sm text-[1.0625rem] font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Login
        </a>
      </nav>
    </header>
  )
}
