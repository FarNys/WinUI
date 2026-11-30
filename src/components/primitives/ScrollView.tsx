import { DirectionProvider, useDirection } from '@base-ui/react/direction-provider'
import { ScrollArea } from '@base-ui/react/scroll-area'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import type { ComponentPropsWithRef } from 'react'

const scrollbarStyles = cva('rounded-full', {
  variants: {
    orientation: {
      vertical: 'w-3 py-0.5',
      horizontal: 'h-3 px-0.5',
    },
    scrollbarVisibility: {
      auto: 'invisible data-hovering:visible data-scrolling:visible group-has-[:focus-visible]/scroll-view:visible',
      visible: 'bg-SubtleFillColorTertiary',
      hidden: 'invisible',
    },
  },
})

const thumbStyles = cva(
  'relative before:pointer-events-none before:absolute before:rounded-full before:bg-ControlStrongFillColorDefault/95 active:before:bg-ControlStrongFillColorDefault forced-colors:before:bg-SystemColorButtonTextColor forced-colors:active:before:bg-SystemColorButtonTextColor forced-colors:before:[forced-color-adjust:none]',
  {
    variants: {
      orientation: {
        vertical: 'w-full before:inset-y-0 before:inset-x-0.75',
        horizontal: 'h-full before:inset-x-0 before:inset-y-0.75',
      },
    },
  },
)

const overflowByOrientation = {
  vertical: 'hidden auto',
  horizontal: 'auto hidden',
  both: 'auto',
} as const

type ScrollbarVisibility = NonNullable<VariantProps<typeof scrollbarStyles>['scrollbarVisibility']>

export type ScrollViewProps = ComponentPropsWithRef<'div'> & {
  /** Axes the user can scroll. Defaults to vertical. */
  orientation?: keyof typeof overflowByOrientation
  /** Auto reveals an overflowing scrollbar on hover, keyboard focus, or active scrolling. */
  scrollbarVisibility?: ScrollbarVisibility
  viewportClassName?: string
  contentClassName?: string
}

function Scrollbar({ orientation, scrollbarVisibility }: {
  orientation: 'vertical' | 'horizontal'
  scrollbarVisibility: ScrollbarVisibility
}) {
  return (
    <ScrollArea.Scrollbar
      orientation={orientation}
      className={scrollbarStyles({ orientation, scrollbarVisibility })}
    >
      <ScrollArea.Thumb className={thumbStyles({ orientation })} />
    </ScrollArea.Scrollbar>
  )
}

/** Set the viewport's size via the outer className or style. The ref and events target the scrollable element. */
export function ScrollView({
  children,
  className,
  style,
  dir,
  orientation = 'vertical',
  scrollbarVisibility = 'auto',
  viewportClassName,
  contentClassName,
  role,
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...viewportProps
}: ScrollViewProps) {
  const inheritedDirection = useDirection()
  const direction = dir === 'ltr' || dir === 'rtl' ? dir : inheritedDirection

  return (
    <DirectionProvider direction={direction}>
      <ScrollArea.Root
        dir={dir ?? (direction === 'rtl' ? direction : undefined)}
        className={cn('group/scroll-view flex min-h-0 min-w-0 flex-col', className)}
        style={style}
      >
        <ScrollArea.Viewport
          {...viewportProps}
          role={role ?? (label || labelledBy ? 'region' : undefined)}
          aria-label={label}
          aria-labelledby={labelledBy}
          className={cn('min-h-0 min-w-0 flex-auto rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter', viewportClassName)}
          style={{ overflow: overflowByOrientation[orientation] }}
        >
          <ScrollArea.Content className={contentClassName} style={orientation === 'vertical' ? { minWidth: 0 } : undefined}>
            {children}
          </ScrollArea.Content>
        </ScrollArea.Viewport>
        {orientation !== 'horizontal' && (
          <Scrollbar orientation="vertical" scrollbarVisibility={scrollbarVisibility} />
        )}
        {orientation !== 'vertical' && (
          <Scrollbar orientation="horizontal" scrollbarVisibility={scrollbarVisibility} />
        )}
        {orientation === 'both' && <ScrollArea.Corner className="pointer-events-none" />}
      </ScrollArea.Root>
    </DirectionProvider>
  )
}
