import { createChangeEventDetails } from '@base-ui/react/internals/createBaseUIEventDetails'
import { Select as BaseSelect } from '@base-ui/react/select'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { createContext, useContext, useImperativeHandle, useRef, type MouseEvent } from 'react'
import type { SelectItemProps, SelectTriggerProps } from '@/components/blocks/Select'
import { AnimatedCheckIcon } from '@/components/icons/AnimatedCheckIcon'
import { ChevronDownIcon } from '@/components/icons/ChevronDownIcon'
import { DismissIcon } from '@/components/icons/DismissIcon'
import { Button } from '@/components/primitives/Button'
import { inputControlSizes, selectionIndicator } from '@/components/primitives/inputControlStyles'

type MultiSelectSize = keyof typeof inputControlSizes

const MultiSelectContext = createContext<{
  size: MultiSelectSize
  clearSelection?: (event: MouseEvent<HTMLButtonElement>) => void
}>({ size: 'medium' })

const clearButtonPosition = {
  xsmall: 'end-6',
  small: 'end-7',
  medium: 'end-8',
  large: 'end-9',
} satisfies Record<MultiSelectSize, string>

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

export function MultiSelectRoot<Value>({ size = 'medium', modal = false, value, onValueChange, children, ...props }: MultiSelectRootProps<Value>) {
  const clearSelection = value.length > 0 && onValueChange
    ? (event: MouseEvent<HTMLButtonElement>) => {
        onValueChange([], createChangeEventDetails('none', event.nativeEvent, event.currentTarget))
      }
    : undefined

  return (
    <MultiSelectContext.Provider value={{ size, clearSelection }}>
      <BaseSelect.Root<Value, true> {...props} value={value} onValueChange={onValueChange} modal={modal} multiple>
        {children}
      </BaseSelect.Root>
    </MultiSelectContext.Provider>
  )
}

export type MultiSelectTriggerProps = SelectTriggerProps & {
  clearLabel?: string
}

export function MultiSelectTrigger({
  className, placeholder, clearLabel = 'Clear all selections', ref, ...props
}: MultiSelectTriggerProps) {
  const { size, clearSelection } = useContext(MultiSelectContext)
  const triggerRef = useRef<HTMLButtonElement>(null)
  useImperativeHandle(ref, () => triggerRef.current!, [])

  return (
    <BaseSelect.Trigger
      {...props}
      ref={triggerRef}
      render={(triggerProps, { disabled, readOnly }) => {
        const clear = disabled || readOnly ? undefined : clearSelection

        return (
          <div className="relative" dir={triggerProps.dir}>
            <Button
              {...triggerProps}
              size={size}
              className={cn(
                'w-full justify-between text-start enabled:data-placeholder:text-TextFillColorSecondary',
                clear && '[&>[data-slot=multi-select-value]]:me-7',
                className,
              )}
              endIcon={<ChevronDownIcon />}
            />
            {clear && (
              <Button
                size="xsmall"
                variant="subtle"
                icon={<DismissIcon />}
                aria-label={clearLabel}
                className={cn('absolute top-1/2 -translate-y-1/2', clearButtonPosition[size])}
                onClick={(event) => {
                  triggerRef.current?.focus()
                  clear(event)
                }}
              />
            )}
          </div>
        )
      }}
    >
      <BaseSelect.Value
        placeholder={placeholder}
        data-slot="multi-select-value"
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
  const { size } = useContext(MultiSelectContext)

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
