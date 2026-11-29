import { Tabs } from '@base-ui/react/tabs'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import type { ReactNode } from 'react'

type SelectorBarValue = string | number

export type SelectorBarRootProps<Value extends SelectorBarValue = SelectorBarValue> = Omit<
  Tabs.Root.Props,
  'className' | 'render' | 'value' | 'defaultValue' | 'onValueChange'
> & {
  className?: string
  value?: NoInfer<Value> | null
  defaultValue?: NoInfer<Value> | null
  onValueChange?: (value: Value | null, details: Tabs.Root.ChangeEventDetails) => void
}

export type SelectorBarListProps = Omit<Tabs.List.Props, 'className' | 'render'> & {
  className?: string
}

const itemStyles = cva(
  [
    'group/item flex min-w-0 shrink-0 items-center justify-center gap-2 rounded-sm px-3 py-1 text-TextFillColorPrimary',
    'data-[orientation=vertical]:justify-start data-[orientation=vertical]:ps-4 data-[orientation=vertical]:text-start',
    'bg-(--selector-item-fill) [--selector-item-fill:var(--color-SubtleFillColorTransparent)]',
    'data-[orientation=vertical]:data-active:[--selector-item-fill:var(--color-SubtleFillColorSecondary)]',
    '[&:not([data-disabled]):is(:hover,[data-preview-state=hover])]:[--selector-item-fill:var(--color-SubtleFillColorSecondary)]',
    '[&:not([data-disabled]):is(:active,[data-preview-state=pressed])]:[--selector-item-fill:var(--color-SubtleFillColorTertiary)]',
    '[&[data-orientation=vertical][data-active]:not([data-disabled]):is(:hover,[data-preview-state=hover])]:[--selector-item-fill:var(--color-SubtleFillColorTertiary)]',
    'data-disabled:text-TextFillColorDisabled',
    '[&:is(:focus-visible,[data-preview-state=focus])]:outline-2 outline-offset-[-2px] outline-FocusStrokeColorOuter',
  ],
  {
    variants: {
      size: {
        xsmall: 'min-h-control-xsmall typography-caption',
        small: 'min-h-control-small typography-body',
        medium: 'min-h-control-medium typography-body',
        large: 'min-h-control-large typography-body',
      },
    },
    defaultVariants: { size: 'medium' },
  },
)

export type SelectorBarItemProps = Omit<Tabs.Tab.Props, 'className' | 'render' | 'nativeButton' | 'value'> &
  VariantProps<typeof itemStyles> & {
    className?: string
    value: SelectorBarValue
    startIcon?: ReactNode
    'data-preview-state'?: 'hover' | 'pressed' | 'focus'
  }

export type SelectorBarPanelProps = Omit<Tabs.Panel.Props, 'className' | 'render' | 'value'> & {
  className?: string
  value: SelectorBarValue
}

export function SelectorBarRoot<Value extends SelectorBarValue = SelectorBarValue>({ className, ...props }: SelectorBarRootProps<Value>) {
  return (
    <Tabs.Root
      {...props}
      className={cn('flex min-w-0 flex-col gap-3 data-[orientation=vertical]:flex-row data-[orientation=vertical]:items-start', className)}
    />
  )
}

export function SelectorBarList({ className, children, activateOnFocus = true, ...props }: SelectorBarListProps) {
  return (
    <Tabs.List
      {...props}
      activateOnFocus={activateOnFocus}
      className={cn(
        'group relative flex max-w-full gap-1',
        'data-[orientation=horizontal]:items-center data-[orientation=horizontal]:overflow-x-auto',
        'data-[orientation=vertical]:max-w-1/2 data-[orientation=vertical]:flex-col',
        className,
      )}
    >
      {children}
      <Tabs.Indicator
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute rounded-full bg-AccentFillColorDefault group-has-[[data-active][data-disabled]]:bg-AccentFillColorDisabled',
          'motion-safe:transition-[left,top] motion-safe:duration-[167ms] motion-safe:ease-[cubic-bezier(0.55,0.55,0,1)]',
          'data-[orientation=horizontal]:left-[calc(var(--active-tab-left)+var(--active-tab-width)/2)] data-[orientation=horizontal]:top-[calc(var(--active-tab-top)+var(--active-tab-height)-3px)] data-[orientation=horizontal]:h-0.5 data-[orientation=horizontal]:w-4 data-[orientation=horizontal]:-translate-x-1/2',
          'data-[orientation=vertical]:start-0 data-[orientation=vertical]:top-[calc(var(--active-tab-top)+var(--active-tab-height)/2)] data-[orientation=vertical]:h-4 data-[orientation=vertical]:w-[3px] data-[orientation=vertical]:-translate-y-1/2',
          'forced-colors:[forced-color-adjust:none] forced-colors:bg-SystemColorHighlightColor forced-colors:group-has-[[data-active][data-disabled]]:bg-SystemColorGrayTextColor',
        )}
      />
    </Tabs.List>
  )
}

export function SelectorBarItem({ children, className, size, startIcon, ...props }: SelectorBarItemProps) {
  return (
    <Tabs.Tab {...props} className={cn(itemStyles({ size: size ?? undefined }), className)}>
      {startIcon != null && <span aria-hidden="true" className="inline-flex size-4 shrink-0 [&>*]:size-full">{startIcon}</span>}
      {children != null && <span className="min-w-0 wrap-anywhere group-data-[orientation=horizontal]/item:whitespace-nowrap">{children}</span>}
    </Tabs.Tab>
  )
}

export function SelectorBarPanel({ className, ...props }: SelectorBarPanelProps) {
  return (
    <Tabs.Panel
      {...props}
      className={cn('min-w-0 flex-1 focus-visible:outline-2 focus-visible:outline-FocusStrokeColorOuter', className)}
    />
  )
}

