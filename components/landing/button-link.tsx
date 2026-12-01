import type { ComponentProps } from 'react'

import { cn } from '@/lib/utils'

const variants = {
  light:
    'bg-white text-black shadow-[0_1px_3px_rgb(0_0_0/0.16)] hover:bg-white/85 focus-visible:outline-white',
  dark: 'bg-primary text-primary-foreground hover:bg-primary/80 focus-visible:outline-ring',
  soft: 'bg-dawn text-black shadow-[0_2px_12px_rgb(0_0_0/0.12)] hover:shadow-[0_6px_20px_rgb(0_0_0/0.18)] focus-visible:outline-ring',
}

const sizes = {
  sm: 'h-11 px-5 text-[0.9375rem]',
  md: 'h-[3.25rem] px-9 text-[1.0625rem]',
}

type ButtonLinkProps = ComponentProps<'a'> & {
  variant?: keyof typeof variants
  size?: keyof typeof sizes
}

/**
 * The label rolls up on hover: two stacked copies inside a clipped grid cell,
 * one leaving upward as the other arrives from below. Named group so a parent
 * `group` (an accordion row, a card) cannot trigger it by accident.
 */
export function ButtonLink({
  variant = 'dark',
  size = 'md',
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={cn(
        'group/btn inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[0.875rem] font-medium tracking-[-0.03em] whitespace-nowrap transition-[background-color,box-shadow] focus-visible:outline-2 focus-visible:outline-offset-2',
        variants[variant],
        sizes[size],
        className,
      )}
      {...props}
    >
      <span className="grid overflow-hidden">
        <span className="col-start-1 row-start-1 transition-transform duration-[520ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/btn:-translate-y-full group-focus-visible/btn:-translate-y-full">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="col-start-1 row-start-1 translate-y-full transition-transform duration-[520ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/btn:translate-y-0 group-focus-visible/btn:translate-y-0"
        >
          {children}
        </span>
      </span>
    </a>
  )
}
