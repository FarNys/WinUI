import { cn } from 'cn'
import { useId, type ComponentPropsWithRef, type ReactNode } from 'react'
import { Popover } from '@/components/blocks/Popover'
import { Button, type ButtonProps } from '@/components/primitives/Button'

export type PickerLabelProps = Omit<ComponentPropsWithRef<'label'>, 'htmlFor'>

export function PickerLabel({ className, triggerId, ...props }: PickerLabelProps & { triggerId: string }) {
  return <label {...props} htmlFor={triggerId} className={cn('mb-2 block typography-body', className)} />
}

export type PickerTriggerProps = Omit<ButtonProps,
  'id' | 'disabled' | 'children' | 'type' | 'variant' | 'icon' | 'startIcon' | 'endIcon' | 'name' | 'form' | 'value'
> & {
  placeholder?: string
}

export function PickerTrigger({
  triggerId, disabled, value, placeholder, endIcon, valueClassName, valueAs: Value = 'span',
  className, 'aria-describedby': describedBy, ...props
}: PickerTriggerProps & {
  triggerId: string
  disabled: boolean
  value: string
  endIcon: ReactNode
  valueClassName?: string
  valueAs?: 'bdi' | 'span'
}) {
  const valueId = useId()

  return (
    <Popover.Trigger
      id={triggerId}
      disabled={disabled}
      render={
        <Button
          {...props}
          className={cn('w-full min-w-0 justify-between text-start enabled:data-placeholder:text-TextFillColorSecondary', className)}
          endIcon={endIcon}
          data-placeholder={value ? undefined : ''}
          aria-describedby={value ? [describedBy, valueId].filter(Boolean).join(' ') : describedBy}
        />
      }
    >
      <Value id={valueId} className={cn('min-w-0 truncate', valueClassName)}>{value || placeholder}</Value>
    </Popover.Trigger>
  )
}
