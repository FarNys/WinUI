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
      auto: '[--scroll-view-thumb-inset:0.25rem] data-hovering:[--scroll-view-thumb-inset:0.125rem] data-scrolling:[--scroll-view-thumb-inset:0.125rem] group-focus-within/scroll-view:[--scroll-view-thumb-inset:0.125rem] hover:bg-SubtleFillColorSecondary',
      visible: '[--scroll-view-thumb-inset:0.125rem] bg-SubtleFillColorSecondary',
      hidden: 'invisible [--scroll-view-thumb-inset:0.25rem]',
    },
  },
})

const thumbStyles = cva(
  'relative before:pointer-events-none before:absolute before:rounded-full before:bg-ControlStrongFillColorDefault active:before:bg-TextFillColorPrimary forced-colors:before:bg-SystemColorButtonTextColor forced-colors:before:[forced-color-adjust:none]',
  {
    variants: {
      orientation: {
        vertical: 'w-full before:inset-y-0 before:[inset-inline:var(--scroll-view-thumb-inset)]',
        horizontal: 'h-full before:inset-x-0 before:[inset-block:var(--scroll-view-thumb-inset)]',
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
  /** While content overflows, auto uses a compact indicator and visible keeps the track expanded. */
  scrollbarVisibility?: ScrollbarVisibility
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
          className="min-h-0 min-w-0 flex-auto rounded-[inherit] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter"
          style={{ overflow: overflowByOrientation[orientation] }}
        >
          <ScrollArea.Content style={orientation === 'vertical' ? { minWidth: 0 } : undefined}>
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
