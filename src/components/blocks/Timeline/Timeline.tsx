import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { AnimatePresence, motion, MotionConfigContext, type Transition } from 'motion/react'
import { createContext, useContext, useSyncExternalStore, type ComponentProps, type ReactNode } from 'react'
import { CheckIcon } from '@/components/icons/CheckIcon'

const rootStyles = cva('min-w-0', {
  variants: {
    orientation: {
      vertical: 'block',
      horizontal: 'flex',
    },
  },
})

const itemStyles = cva(
  'relative isolate min-w-0 wrap-anywhere last:[&>[data-slot=timeline-connector]]:hidden',
  {
    variants: {
      orientation: {
        vertical: 'grid grid-cols-[1.5rem_minmax(0,1fr)] items-start gap-3 pb-5 last:pb-0',
        horizontal: 'flex-1 pe-4 last:pe-0',
      },
    },
  },
)

const completedConnector = 'bg-AccentFillColorDefault forced-colors:bg-SystemColorHighlightColor'

const connectorStyles = cva(
  'pointer-events-none absolute rounded-full forced-colors:[forced-color-adjust:none]',
  {
    variants: {
      orientation: {
        // The 24 px indicator leaves an 8 px gap at each end of the connector.
        vertical: 'inset-bs-8 inset-be-2 start-3 -ms-px w-0.5',
        horizontal: 'inset-bs-3 start-8 end-2 -mt-px h-0.5',
      },
      completed: {
        false: 'bg-ControlStrongStrokeColorDisabled forced-colors:bg-SystemColorGrayTextColor',
        true: completedConnector,
      },
    },
  },
)

const indicatorStyles = cva(
  'relative grid size-6 place-items-center rounded-full border',
  {
    variants: {
      status: {
        default: 'border-ControlStrongStrokeColorDefault bg-SolidBackgroundFillColorBase text-TextFillColorSecondary forced-colors:border-SystemColorWindowTextColor',
        completed: 'border-AccentFillColorDefault bg-AccentFillColorDefault text-TextOnAccentFillColorPrimary forced-colors:border-SystemColorHighlightColor forced-colors:bg-SystemColorHighlightColor forced-colors:text-SystemColorHighlightTextColor forced-colors:[forced-color-adjust:none]',
        current: 'border-2 border-AccentFillColorDefault bg-SolidBackgroundFillColorBase text-AccentFillColorDefault forced-colors:border-SystemColorHighlightColor forced-colors:text-SystemColorHighlightColor',
        upcoming: 'border-ControlStrongStrokeColorDefault bg-SolidBackgroundFillColorBase text-TextFillColorSecondary forced-colors:border-SystemColorGrayTextColor',
      },
    },
  },
)

export type TimelineOrientation = NonNullable<VariantProps<typeof rootStyles>['orientation']>
export type TimelineStatus = NonNullable<VariantProps<typeof indicatorStyles>['status']>

const TimelineContext = createContext<{ orientation: TimelineOrientation; animated: boolean }>({
  orientation: 'vertical',
  animated: false,
})
const reducedMotionQuery = typeof window === 'undefined' ? undefined : window.matchMedia?.('(prefers-reduced-motion: reduce)')

function subscribeToReducedMotion(onChange: () => void) {
  reducedMotionQuery?.addEventListener('change', onChange)
  return () => reducedMotionQuery?.removeEventListener('change', onChange)
}

const connectorTransition = { type: 'tween', duration: 0.333, ease: [0.55, 0.55, 0, 1] } satisfies Transition
const indicatorTransition = {
  scale: { type: 'tween', duration: 0.167, ease: [0, 0, 0, 1] },
  opacity: { duration: 0.083, ease: 'linear' },
} satisfies Transition
const dot = <span className="size-2 rounded-full border-4 border-current" />
const indicators: Record<TimelineStatus, ReactNode> = {
  default: dot,
  completed: <CheckIcon />,
  current: dot,
  upcoming: null,
}
const statusLabels = { completed: 'Completed', upcoming: 'Upcoming' } as const

export type TimelineRootProps = ComponentProps<'ol'> & {
  orientation?: TimelineOrientation
  /** Animate marker and connector changes when motion is enabled. */
  animated?: boolean
}
export type TimelineItemProps = Omit<ComponentProps<'li'>, 'aria-current'> & {
  status?: TimelineStatus
  /** Decorative content that replaces the default marker glyph. */
  indicator?: ReactNode
}
export type TimelineTitleProps = ComponentProps<'h3'> & {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}

export function TimelineRoot({ orientation = 'vertical', animated = false, className, ...props }: TimelineRootProps) {
  const { reducedMotion } = useContext(MotionConfigContext)
  const prefersReducedMotion = useSyncExternalStore(subscribeToReducedMotion, () => reducedMotionQuery?.matches ?? false, () => false)
  const allowAnimation = animated && reducedMotion !== 'always' && (reducedMotion === 'never' || !prefersReducedMotion)

  return (
    <TimelineContext.Provider value={{ orientation, animated: allowAnimation }}>
      <ol role="list" {...props} className={cn(rootStyles({ orientation }), className)} />
    </TimelineContext.Provider>
  )
}

export function TimelineItem({ status = 'default', indicator, className, children, ...props }: TimelineItemProps) {
  const { orientation, animated } = useContext(TimelineContext)
  const isHorizontal = orientation === 'horizontal'
  const completed = status === 'completed'
  const progress = completed ? 1 : 0
  const glyph = indicator ?? indicators[status]

  return (
    <li
      {...props}
      aria-current={status === 'current' ? 'step' : undefined}
      className={cn(itemStyles({ orientation }), className)}
    >
      <span
        aria-hidden="true"
        data-slot="timeline-connector"
        className={connectorStyles({ orientation, completed: !animated && completed })}
      >
        {animated && (
          <motion.span
            className={cn('absolute inset-0 rounded-full', completedConnector, isHorizontal ? 'origin-left rtl:origin-right' : 'origin-top')}
            initial={{ scaleX: isHorizontal ? 0 : 1, scaleY: isHorizontal ? 1 : 0 }}
            animate={{ scaleX: isHorizontal ? progress : 1, scaleY: isHorizontal ? 1 : progress }}
            transition={connectorTransition}
          />
        )}
      </span>
      <span aria-hidden="true" className={cn(indicatorStyles({ status }), animated && 'transition-colors duration-[167ms]')}>
        {animated ? (
          <AnimatePresence initial={false}>
            {glyph != null && (
              <motion.span
                key={status}
                className="col-start-1 row-start-1 grid place-items-center"
                initial={{ opacity: 0, scale: 0.55 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={indicatorTransition}
              >
                {glyph}
              </motion.span>
            )}
          </AnimatePresence>
        ) : glyph}
      </span>
      <div className={cn('min-w-0', isHorizontal && 'mt-2')}>
        {(status === 'completed' || status === 'upcoming') && (
          <span className="sr-only">{statusLabels[status]}</span>
        )}
        {children}
      </div>
    </li>
  )
}

export function TimelineDate({ className, ...props }: ComponentProps<'time'>) {
  return <time {...props} className={cn('block typography-caption text-TextFillColorSecondary', className)} />
}

export function TimelineTitle({ as: Heading = 'h3', className, ...props }: TimelineTitleProps) {
  return <Heading {...props} className={cn('typography-body-strong text-TextFillColorPrimary', className)} />
}

export function TimelineContent({ className, ...props }: ComponentProps<'div'>) {
  return <div {...props} className={cn('mt-1 typography-body text-TextFillColorSecondary', className)} />
}
