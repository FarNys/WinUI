import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { createContext, useContext, type ReactNode } from 'react'
import { DisclosureChevron, DisclosurePanel } from '@/components/blocks/disclosure'

const triggerStyles = cva(
  [
    'relative flex w-full min-w-0 items-center justify-between gap-3 rounded-sm px-3 py-1 text-start text-TextFillColorPrimary',
    '[&:not([data-disabled]):is(:hover,[data-preview-state=hover])]:bg-SubtleFillColorSecondary',
    '[&:not([data-disabled]):is(:active,[data-preview-state=pressed])]:bg-SubtleFillColorTertiary',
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
    defaultVariants: { size: 'large' },
  },
)

type AccordionSize = NonNullable<VariantProps<typeof triggerStyles>['size']>
type ExpandDirection = 'down' | 'up'

const SizeContext = createContext<AccordionSize>('large')
const DirectionContext = createContext<ExpandDirection>('down')

export type AccordionRootProps = Omit<AccordionPrimitive.Root.Props<string>,
  'className' | 'render' | 'hiddenUntilFound' | 'loopFocus' | 'orientation'
> & { className?: string; size?: AccordionSize }

export type AccordionItemProps = Omit<AccordionPrimitive.Item.Props, 'className' | 'render' | 'value'> & {
  className?: string
  value: string
  expandDirection?: ExpandDirection
}

export type AccordionTriggerProps = Omit<AccordionPrimitive.Trigger.Props, 'className' | 'render' | 'nativeButton'> & {
  className?: string
  startIcon?: ReactNode
  'data-preview-state'?: 'hover' | 'pressed' | 'focus'
}

export type AccordionPanelProps = Omit<AccordionPrimitive.Panel.Props, 'className' | 'render' | 'hiddenUntilFound'> & {
  className?: string
}

export function AccordionRoot({ className, size = 'large', keepMounted = true, ...props }: AccordionRootProps) {
  return (
    <SizeContext.Provider value={size}>
      <AccordionPrimitive.Root {...props} keepMounted={keepMounted} className={cn('grid min-w-0 gap-1', className)} />
    </SizeContext.Provider>
  )
}

export function AccordionItem({ className, expandDirection = 'down', ...props }: AccordionItemProps) {
  return (
    <DirectionContext.Provider value={expandDirection}>
      <AccordionPrimitive.Item
        {...props}
        className={cn(
          'flex min-w-0 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault',
          expandDirection === 'up' ? 'flex-col-reverse' : 'flex-col',
          className,
        )}
      />
    </DirectionContext.Provider>
  )
}

export function AccordionTrigger({ className, children, startIcon, ...props }: AccordionTriggerProps) {
  const size = useContext(SizeContext)
  const direction = useContext(DirectionContext)

  return (
    <AccordionPrimitive.Trigger
      {...props}
      className={cn(triggerStyles({ size }), className)}
      render={(buttonProps, { open }) => (
        <button {...buttonProps}>
          <span className="flex min-w-0 items-center gap-2">
            {startIcon != null && <span aria-hidden="true" className="inline-flex size-4 shrink-0 [&>*]:size-full">{startIcon}</span>}
            <span className="min-w-0 wrap-anywhere">{children}</span>
          </span>
          <span className="inline-flex shrink-0">
            <DisclosureChevron open={open} closedAngle={direction === 'up' ? 180 : 0} openAngle={direction === 'up' ? 0 : 180} />
          </span>
        </button>
      )}
    />
  )
}

export function AccordionPanel({ className, children, ...props }: AccordionPanelProps) {
  const direction = useContext(DirectionContext)

  return (
    <AccordionPrimitive.Panel
      {...props}
      className={className}
      render={(panelProps, { open }) => (
        <DisclosurePanel {...panelProps} open={open}>
          <div className={cn(
            'border-DividerStrokeColorDefault bg-CardBackgroundFillColorSecondary p-3 typography-body wrap-anywhere',
            direction === 'up' ? 'rounded-t-lg border-b' : 'rounded-b-lg border-t',
          )}>
            {children}
          </div>
        </DisclosurePanel>
      )}
    />
  )
}
