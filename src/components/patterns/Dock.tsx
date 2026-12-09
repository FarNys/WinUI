import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { createContext, useContext, type ComponentPropsWithRef, type ReactNode } from 'react'
import { Tooltip } from '@/components/blocks/Tooltip'
import { InfoBadge } from '@/components/primitives/InfoBadge'
import { ScrollView } from '@/components/primitives/ScrollView'

type DockVariant = 'floating' | 'rail' | 'bar'

const DockContext = createContext<DockVariant>('floating')

const dockStyles = cva('min-w-0 max-w-full border-CardStrokeColorDefault', {
  variants: {
    variant: {
      floating: 'w-fit rounded-xl border bg-AcrylicBackgroundFillColorDefault shadow-md',
      rail: 'max-h-full w-fit rounded-lg border bg-AcrylicBackgroundFillColorDefault',
      bar: 'w-full border-t bg-LayerFillColorDefault',
    },
  },
})

const itemsByVariant = {
  floating: 'flex w-max min-w-full items-end justify-center gap-1 px-2 pt-1 pb-2',
  rail: 'flex flex-col gap-1 p-1',
  bar: 'flex w-max min-w-full! justify-around gap-1 p-1',
} satisfies Record<DockVariant, string>

const staticItemStyles = [
  'enabled:hover:bg-SubtleFillColorSecondary enabled:active:bg-SubtleFillColorTertiary',
  'aria-pressed:bg-SubtleFillColorSecondary',
  'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter',
]

const itemStyles = cva([
  'group/dock-item relative flex shrink-0 flex-col items-center justify-center rounded-md text-TextFillColorSecondary',
  'disabled:text-TextFillColorDisabled aria-pressed:text-AccentTextFillColorPrimary data-active:text-AccentTextFillColorPrimary',
], {
  variants: {
    variant: {
      floating: 'h-14 w-11 focus-visible:outline-none',
      rail: ['size-10', staticItemStyles],
      bar: ['min-h-12 min-w-14 flex-1 gap-1 px-1 pb-1', staticItemStyles],
    },
  },
})

export function Dock({ variant = 'floating', className, children, ...props }: ComponentPropsWithRef<'div'> & {
  variant?: DockVariant
}) {
  return (
    <DockContext.Provider value={variant}>
      <div {...props} className={cn(dockStyles({ variant }), className)}>
        <ScrollView
          orientation={variant === 'rail' ? 'vertical' : 'horizontal'}
          tabIndex={-1}
          className="max-h-full"
          contentClassName={itemsByVariant[variant]}
        >
          {children}
        </ScrollView>
      </div>
    </DockContext.Provider>
  )
}

type DockItemProps = Omit<ComponentPropsWithRef<'button'>, 'children'> & {
  label: string
  icon: ReactNode
  badge?: { value: number; label: string }
}

function DockItem({ label, icon, badge, className, type = 'button', disabled, ...props }: DockItemProps) {
  const variant = useContext(DockContext)
  const iconContent = (
    <span aria-hidden="true" className={cn(
      'relative inline-flex items-center justify-center [&>svg]:size-full',
      variant === 'floating' ? 'size-6' : 'size-5',
    )}>
      {icon}
      {badge && <InfoBadge value={badge.value} className="absolute -end-3 -top-1.5" />}
    </span>
  )
  const indicator = (
    <span
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute rounded-full bg-AccentFillColorDefault opacity-0 group-aria-pressed/dock-item:opacity-100 group-data-active/dock-item:opacity-100',
        'forced-colors:forced-color-adjust-none forced-colors:bg-SystemColorHighlightColor',
        variant === 'rail' ? 'start-0 h-4 w-0.5' : 'bottom-0.5 h-0.5 w-3',
      )}
    />
  )

  const button = (
    <button
      aria-label={badge ? `${label}, ${badge.label}` : label}
      {...props}
      disabled={disabled}
      type={type}
      className={cn(itemStyles({ variant }), className)}
    >
      {variant === 'floating' ? (
        // The extra height on the button keeps the moving tile inside its pointer target.
        <span
          data-slot="dock-tile"
          className={cn(
            'pointer-events-none absolute inset-x-0 bottom-0 flex h-11 origin-bottom items-center justify-center rounded-md pb-1',
            'group-aria-pressed/dock-item:bg-SubtleFillColorSecondary group-[:enabled:hover:not(:active)]/dock-item:bg-SubtleFillColorSecondary group-[:enabled:active]/dock-item:bg-SubtleFillColorTertiary',
            'group-focus-visible/dock-item:outline-2 group-focus-visible/dock-item:-outline-offset-2 group-focus-visible/dock-item:outline-FocusStrokeColorOuter',
            'motion-safe:transition-transform motion-safe:duration-[167ms] motion-safe:ease-[cubic-bezier(0,0,0,1)]',
            'motion-safe:group-[:enabled:hover]/dock-item:-translate-y-2 motion-safe:group-[:enabled:hover]/dock-item:scale-[1.08]',
            'motion-safe:group-focus-visible/dock-item:-translate-y-2 motion-safe:group-focus-visible/dock-item:scale-[1.08]',
          )}
        >
          {iconContent}
          {indicator}
        </span>
      ) : (
        <>
          {iconContent}
          {variant === 'bar' && <span className="typography-caption">{label}</span>}
          {indicator}
        </>
      )}
    </button>
  )

  if (variant === 'bar' || disabled) return button

  return (
    <Tooltip.Root>
      <Tooltip.Trigger render={button} />
      <Tooltip.Content side={variant === 'rail' ? 'inline-end' : 'top'}>{label}</Tooltip.Content>
    </Tooltip.Root>
  )
}

Dock.Item = DockItem
