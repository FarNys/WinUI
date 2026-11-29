import { Progress } from '@base-ui/react/progress'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { motion, useReducedMotion } from 'motion/react'
import { normalizeProgress, type ProgressValueProps } from './progressValue'

const indicatorStyles = cva('rounded-full bg-current', {
  variants: {
    state: {
      running: 'text-AccentFillColorDefault forced-colors:text-SystemColorHighlightColor',
      paused: 'text-SystemFillColorCaution forced-colors:text-SystemColorWindowTextColor',
      error: 'text-SystemFillColorCritical forced-colors:text-SystemColorHotlightColor',
    },
  },
})

export type ProgressBarState = NonNullable<VariantProps<typeof indicatorStyles>['state']>
export type ProgressBarProps = ProgressValueProps & { state?: ProgressBarState }

const stateText = { paused: 'Paused', error: 'Error' }

export function ProgressBar({
  min = 0, max = 100, value = null, state = 'running', className, ...props
}: ProgressBarProps) {
  const reducedMotion = useReducedMotion()
  const progress = normalizeProgress(value, min, max)
  const indeterminate = progress.value === null
  const animate = state === 'running' && !reducedMotion

  return (
    <Progress.Root
      className={cn('relative w-full min-w-0 forced-colors:forced-color-adjust-none', className)}
      data-state={state}
      getAriaValueText={state === 'running' ? undefined : (formattedValue) => (
        indeterminate ? stateText[state] : `${formattedValue}, ${stateText[state]}`
      )}
      {...props}
      {...progress}
    >
      <Progress.Track className="relative flex h-[3px] items-center overflow-hidden rounded-full">
        {indeterminate ? (
          <>
            {animate && (
              <div className="absolute inset-0 rtl:-scale-x-100 motion-reduce:hidden">
                <motion.div
                  className={cn(indicatorStyles({ state }), 'h-full w-2/5')}
                  animate={{ x: ['-100%', '250%'] }}
                  transition={{ duration: 1.5, ease: [0.4, 0, 0.6, 1], repeat: Infinity }}
                />
              </div>
            )}
            <div className={cn(indicatorStyles({ state }), 'mx-auto h-full w-2/5', animate && 'motion-safe:hidden')} />
          </>
        ) : (
          <>
            <div className="absolute inset-x-0 h-px rounded-full bg-ControlStrongStrokeColorDefault forced-colors:bg-SystemColorWindowTextColor" />
            <Progress.Indicator className={cn(
              indicatorStyles({ state }),
              'absolute motion-safe:transition-[width] motion-safe:duration-[167ms] motion-safe:ease-[cubic-bezier(0.55,0.55,0,1)]',
            )} />
          </>
        )}
      </Progress.Track>
    </Progress.Root>
  )
}
