import { Collapsible } from '@base-ui/react/collapsible'
import { cn } from 'cn'
import { useId, type ReactNode } from 'react'
import { Card } from '@/components/blocks/Card'
import { DisclosureChevron, DisclosurePanel } from '@/components/blocks/disclosure'

type ExpandableCardTriggerProps = Omit<Collapsible.Trigger.Props, 'className' | 'render' | 'nativeButton' | 'children'> & {
  className?: string
  children: ReactNode
  description?: string
  icon?: ReactNode
  indicator?: ReactNode
}

export function ExpandableCard(props: Omit<Collapsible.Root.Props, 'render'>) {
  return <Collapsible.Root {...props} render={<Card />} />
}

function ExpandableCardTrigger({
  className, children, description, icon, indicator, ...props
}: ExpandableCardTriggerProps) {
  const labelId = useId()
  const descriptionId = useId()
  const indicatorId = useId()
  const describedBy = [description && descriptionId, indicator != null && indicatorId].filter(Boolean).join(' ')

  return (
    <Collapsible.Trigger
      aria-labelledby={labelId}
      aria-describedby={describedBy || undefined}
      {...props}
      className={cn(
        'flex w-full min-w-0 items-center gap-3 rounded-lg px-4 py-3 text-start',
        'data-panel-open:rounded-b-none',
        'enabled:hover:bg-SubtleFillColorSecondary enabled:active:bg-SubtleFillColorTertiary',
        'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter',
        'disabled:text-TextFillColorDisabled',
        className,
      )}
      render={(buttonProps, { open }) => (
        <button {...buttonProps}>
          {icon != null && (
            <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-md bg-SubtleFillColorSecondary">
              {icon}
            </span>
          )}
          <span className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-3 gap-y-2">
            <span className="grid min-w-0 flex-auto gap-0.5 wrap-anywhere">
              <span id={labelId} className="typography-body-strong">{children}</span>
              {description && <span id={descriptionId} className="typography-caption text-TextFillColorSecondary">{description}</span>}
            </span>
            {indicator != null && <span id={indicatorId} className="min-w-0">{indicator}</span>}
          </span>
          <span className="flex shrink-0"><DisclosureChevron open={open} /></span>
        </button>
      )}
    />
  )
}

function ExpandableCardPanel({ children, keepMounted = true, ...props }: Omit<Collapsible.Panel.Props, 'render'>) {
  return (
    <Collapsible.Panel
      {...props}
      keepMounted={keepMounted}
      render={(panelProps, { open }) => (
        <DisclosurePanel {...panelProps} open={open}>
          <div className="min-w-0 rounded-b-lg border-t border-DividerStrokeColorDefault bg-CardBackgroundFillColorSecondary p-4 typography-body wrap-anywhere">
            {children}
          </div>
        </DisclosurePanel>
      )}
    />
  )
}

ExpandableCard.Trigger = ExpandableCardTrigger
ExpandableCard.Panel = ExpandableCardPanel
