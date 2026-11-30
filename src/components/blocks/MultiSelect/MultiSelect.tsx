import { Select as BaseSelect } from '@base-ui/react/select'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { createContext, useContext } from 'react'
import type { SelectItemProps, SelectTriggerProps } from '@/components/blocks/Select'
import { AnimatedCheckIcon } from '@/components/icons/AnimatedCheckIcon'
import { ChevronDownIcon } from '@/components/icons/ChevronDownIcon'
import { Button } from '@/components/primitives/Button'
import { inputControlSizes, selectionIndicator } from '@/components/primitives/inputControlStyles'

type MultiSelectSize = keyof typeof inputControlSizes

const MultiSelectSizeContext = createContext<MultiSelectSize>('medium')

const itemStyles = cva([
  'group flex min-w-0 cursor-pointer items-center gap-2 rounded-sm px-3 py-0.5 text-start text-TextFillColorPrimary outline-none',
  'data-highlighted:not-data-disabled:bg-SubtleFillColorSecondary active:not-data-disabled:bg-SubtleFillColorTertiary',
  'data-disabled:cursor-default data-disabled:text-TextFillColorDisabled forced-colors:data-disabled:text-SystemColorGrayTextColor',
  'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter forced-colors:focus-visible:outline-SystemColorHighlightColor',
  '[--selection-fill:var(--color-ControlAltFillColorSecondary)] [--selection-accent:var(--color-AccentFillColorDefault)] [--selection-ink:var(--color-TextOnAccentFillColorPrimary)]',
  'not-forced-colors:data-highlighted:not-data-disabled:[--selection-fill:var(--color-ControlAltFillColorTertiary)] not-forced-colors:data-highlighted:not-data-disabled:[--selection-accent:var(--color-AccentFillColorSecondary)]',
  'not-forced-colors:active:not-data-disabled:[--selection-fill:var(--color-ControlAltFillColorQuarternary)] not-forced-colors:active:not-data-disabled:[--selection-accent:var(--color-AccentFillColorTertiary)] not-forced-colors:active:not-data-disabled:[--selection-ink:var(--color-TextOnAccentFillColorSecondary)]',
  'data-disabled:[--selection-fill:var(--color-ControlAltFillColorDisabled)] data-disabled:[--selection-accent:var(--color-AccentFillColorDisabled)] data-disabled:[--selection-ink:var(--color-TextOnAccentFillColorDisabled)]',
  'forced-colors:[--selection-fill:var(--color-SystemColorWindowColor)] forced-colors:[--selection-accent:var(--color-SystemColorHighlightColor)] forced-colors:[--selection-ink:var(--color-SystemColorHighlightTextColor)]',
  'forced-colors:data-disabled:[--selection-accent:var(--color-SystemColorGrayTextColor)] forced-colors:data-disabled:[--selection-ink:var(--color-SystemColorWindowColor)]',
], { variants: { size: inputControlSizes } })

export type MultiSelectRootProps<Value> = Omit<BaseSelect.Root.Props<Value, true>, 'defaultValue' | 'multiple' | 'value'> & {
  size?: MultiSelectSize
  value: readonly Value[]
}

export function MultiSelectRoot<Value>({ size = 'medium', modal = false, children, ...props }: MultiSelectRootProps<Value>) {
  return (
    <MultiSelectSizeContext.Provider value={size}>
      <BaseSelect.Root<Value, true> {...props} modal={modal} multiple>
        {children}
      </BaseSelect.Root>
    </MultiSelectSizeContext.Provider>
  )
}

export function MultiSelectTrigger({ className, placeholder, ...props }: SelectTriggerProps) {
  const size = useContext(MultiSelectSizeContext)

  return (
    <BaseSelect.Trigger
      {...props}
      render={
        <Button
          size={size}
          className={cn('w-full justify-between text-start enabled:data-placeholder:text-TextFillColorSecondary', className)}
          endIcon={<ChevronDownIcon />}
        />
      }
    >
      <BaseSelect.Value
        placeholder={placeholder}
        className="min-w-0 truncate"
        render={({ children, ...valueProps }, { value }) => (
          <span {...valueProps}>
            {Array.isArray(value) && value.length > 1 ? `${value.length} Selected` : children}
          </span>
        )}
      />
    </BaseSelect.Trigger>
  )
}

export function MultiSelectItem<Value>({ children, className, ...props }: SelectItemProps<Value>) {
  const size = useContext(MultiSelectSizeContext)

  return (
    <BaseSelect.Item {...props} className={cn(itemStyles({ size }), className)}>
      <BaseSelect.ItemIndicator
        keepMounted
        className={cn(
          selectionIndicator,
          'size-5 rounded-sm text-(--selection-ink) group-data-disabled:border-ControlStrongStrokeColorDisabled forced-colors:group-data-disabled:border-SystemColorGrayTextColor',
          'data-selected:border-transparent data-selected:bg-(--selection-accent)',
          'motion-safe:transition-colors motion-safe:duration-[167ms] motion-safe:ease-[cubic-bezier(0.55,0.55,0,1)]',
        )}
        render={(indicatorProps, { selected }) => (
          <span {...indicatorProps}>
            <AnimatedCheckIcon state={selected ? 'checked' : 'unchecked'} />
          </span>
        )}
      />
      <BaseSelect.ItemText className="min-w-0 truncate">{children}</BaseSelect.ItemText>
    </BaseSelect.Item>
  )
}
