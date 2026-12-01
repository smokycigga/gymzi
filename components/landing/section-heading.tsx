import SplitText from '@/components/reactbits/SplitText'
import { cn } from '@/lib/utils'

/**
 * Section headline with a masked, word-by-word rise on scroll.
 * The wrapper only exists so `text-center` can centre the inline-block that
 * SplitText renders — the h2 itself keeps its original type classes.
 */
export function SectionHeading({
  text,
  className,
  center = false,
  delay = 0,
}: {
  text: string
  className?: string
  center?: boolean
  delay?: number
}) {
  return (
    <div className={center ? 'text-center' : undefined}>
      <SplitText
        tag="h2"
        text={text}
        splitType="words"
        effect="rise"
        mask
        trigger="view"
        staggerFrom="start"
        duration={0.9}
        delay={delay}
        threshold={0.15}
        textAlign={center ? 'center' : 'left'}
        className={cn('type-display', className)}
      />
    </div>
  )
}
