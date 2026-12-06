import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { createContext, useContext, type ComponentProps, type ReactNode } from 'react'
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
  'relative isolate min-w-0 wrap-anywhere before:pointer-events-none before:absolute last:before:hidden',
  {
    variants: {
      orientation: {
        vertical: 'grid grid-cols-[1.5rem_minmax(0,1fr)] items-start gap-3 pb-5 last:pb-0 before:inset-bs-6 before:inset-be-0 before:start-3 before:border-s',
        horizontal: 'flex-1 pe-4 last:pe-0 before:inset-bs-3 before:start-6 before:end-0 before:border-t',
      },
      completed: {
        false: 'before:border-ControlStrongStrokeColorDisabled forced-colors:before:border-SystemColorGrayTextColor',
        true: 'before:border-AccentFillColorDefault forced-colors:before:border-SystemColorHighlightColor',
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

const OrientationContext = createContext<TimelineOrientation>('vertical')
const dot = <span className="size-2 rounded-full border-4 border-current" />
const indicators: Record<TimelineStatus, ReactNode> = {
  default: dot,
  completed: <CheckIcon />,
  current: dot,
  upcoming: null,
}
const statusLabels = { completed: 'Completed', upcoming: 'Upcoming' } as const

export type TimelineRootProps = ComponentProps<'ol'> & { orientation?: TimelineOrientation }
export type TimelineItemProps = Omit<ComponentProps<'li'>, 'aria-current'> & {
  status?: TimelineStatus
  /** Decorative content that replaces the default marker glyph. */
  indicator?: ReactNode
}
export type TimelineTitleProps = ComponentProps<'h3'> & {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}

export function TimelineRoot({ orientation = 'vertical', className, ...props }: TimelineRootProps) {
  return (
    <OrientationContext.Provider value={orientation}>
      <ol role="list" {...props} className={cn(rootStyles({ orientation }), className)} />
    </OrientationContext.Provider>
  )
}

export function TimelineItem({ status = 'default', indicator, className, children, ...props }: TimelineItemProps) {
  const orientation = useContext(OrientationContext)

  return (
    <li
      {...props}
      aria-current={status === 'current' ? 'step' : undefined}
      className={cn(itemStyles({ orientation, completed: status === 'completed' }), className)}
    >
      <span aria-hidden="true" className={indicatorStyles({ status })}>
        {indicator ?? indicators[status]}
      </span>
      <div className={cn('min-w-0', orientation === 'horizontal' && 'mt-2')}>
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
