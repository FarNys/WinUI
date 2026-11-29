import { cn } from 'cn'
import type { ChangeEvent, ComponentPropsWithRef, ReactNode } from 'react'
import { selectionControlStyles, selectionIndicator, type InputControlStyleProps } from './inputControlStyles'

export type ToggleSwitchProps = Omit<ComponentPropsWithRef<'input'>, 'aria-checked' | 'children' | 'role' | 'size' | 'type'> & InputControlStyleProps & {
  children?: ReactNode
  onLabel?: ReactNode
  offLabel?: ReactNode
  onCheckedChange?: (checked: boolean, event: ChangeEvent<HTMLInputElement>) => void
}

export function ToggleSwitch({
  children, className, style, size, dir, onLabel = 'On', offLabel = 'Off',
  onChange, onCheckedChange, 'data-preview-state': previewState, ...props
}: ToggleSwitchProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    onCheckedChange?.(event.currentTarget.checked, event)
    onChange?.(event)
  }

  return (
    <label className={cn(selectionControlStyles({ size }), className)} style={style} dir={dir} data-preview-state={previewState}>
      <input {...props} type="checkbox" role="switch" className="peer sr-only" onChange={handleChange} />
      <span aria-hidden className={cn(
        selectionIndicator,
        'relative h-5 w-10 rounded-full text-TextFillColorSecondary peer-disabled:text-TextFillColorDisabled',
        'after:absolute after:start-1 after:size-3 after:rounded-full after:bg-current',
        'motion-safe:after:transition-[inset-inline-start] motion-safe:after:duration-[167ms] motion-safe:after:ease-[cubic-bezier(0.55,0.55,0,1)]',
        'peer-checked:border-transparent peer-checked:bg-(--selection-accent) peer-checked:text-(--selection-ink) peer-checked:after:start-[calc(100%-1rem)]',
        'forced-colors:text-SystemColorButtonTextColor forced-colors:peer-disabled:text-SystemColorGrayTextColor',
      )} />
      {children != null && <span className="wrap-anywhere">{children}</span>}
      {offLabel != null && <span aria-hidden className="wrap-anywhere peer-checked:hidden">{offLabel}</span>}
      {onLabel != null && <span aria-hidden className="hidden wrap-anywhere peer-checked:inline">{onLabel}</span>}
    </label>
  )
}
