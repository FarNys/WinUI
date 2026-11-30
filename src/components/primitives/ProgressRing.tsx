import { Progress } from '@base-ui/react/progress'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { motion, useReducedMotion } from 'motion/react'
import { normalizeProgress, type ProgressValueProps } from './progressValue'

const ringStyles = cva('inline-flex shrink-0 align-middle text-AccentFillColorDefault forced-colors:forced-color-adjust-none forced-colors:text-SystemColorHighlightColor', {
  variants: {
    size: {
      xxsmall: 'size-[20px]',
      xsmall: 'size-control-xsmall',
      small: 'size-control-small',
      medium: 'size-control-medium',
      large: 'size-control-large',
    },
  },
  defaultVariants: { size: 'medium' },
})

export type ProgressRingSize = NonNullable<VariantProps<typeof ringStyles>['size']>
export type ProgressRingProps = ProgressValueProps & {
  size?: ProgressRingSize
  active?: boolean
  /** Also show the background track in indeterminate mode. */
  showTrack?: boolean
  render?: Progress.Root.Props['render']
}

export function ProgressRing({
  min = 0, max = 100, value = null, size, active = true, showTrack = false, className, 'aria-hidden': ariaHidden, ...props
}: ProgressRingProps) {
  const reducedMotion = useReducedMotion()
  const progress = normalizeProgress(value, min, max)
  const indeterminate = progress.value === null
  const percentage = progress.value === null ? 25 : ((progress.value - progress.min) / (progress.max - progress.min)) * 100

  return (
    <Progress.Root
      {...props}
      {...progress}
      className={cn(ringStyles({ size }), className)}
      aria-hidden={active ? ariaHidden : true}
    >
      {active && (
        <motion.svg
          aria-hidden="true"
          className="size-full motion-reduce:transform-none!"
          viewBox="0 0 32 32"
          fill="none"
          strokeWidth="4"
          animate={{ rotate: indeterminate && !reducedMotion ? 360 : 0 }}
          transition={indeterminate && !reducedMotion ? { duration: 1.25, ease: 'linear', repeat: Infinity } : { duration: 0 }}
        >
          {(!indeterminate || showTrack) && (
            <circle cx="16" cy="16" r="14" className="stroke-ControlStrongStrokeColorDefault forced-colors:stroke-SystemColorGrayTextColor" />
          )}
          <circle
            cx="16"
            cy="16"
            r="14"
            pathLength="100"
            stroke="currentColor"
            strokeLinecap="round"
            strokeDasharray="100 100"
            strokeDashoffset={100 - percentage}
            transform="rotate(-90 16 16)"
            className={cn(
              !indeterminate && 'motion-safe:transition-[stroke-dashoffset] motion-safe:duration-[167ms] motion-safe:ease-[cubic-bezier(0.55,0.55,0,1)]',
              percentage === 0 && 'opacity-0',
            )}
          />
        </motion.svg>
      )}
    </Progress.Root>
  )
}
