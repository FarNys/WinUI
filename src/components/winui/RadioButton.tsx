import { cn } from 'cn'
import type { ComponentPropsWithRef, ReactNode } from 'react'
import { selectionControlStyles, selectionIndicator, type InputControlStyleProps } from './inputControlStyles'

export type RadioButtonProps = Omit<ComponentPropsWithRef<'input'>, 'children' | 'size' | 'type'> & InputControlStyleProps & {
  children?: ReactNode
}

export function RadioButton({ children, className, style, size, dir, 'data-preview-state': previewState, ...props }: RadioButtonProps) {
  return (
    <label className={cn(selectionControlStyles({ size }), className)} style={style} dir={dir} data-preview-state={previewState}>
      <input {...props} type="radio" className="peer sr-only" />
      <span aria-hidden className={cn(
        selectionIndicator,
        'size-5 rounded-full text-(--selection-ink) peer-checked:border-transparent peer-checked:bg-(--selection-accent) peer-checked:after:size-2',
        'after:rounded-full after:bg-current [&:is(.group:active_*,.group[data-preview-state=pressed]_*)]:peer-checked:after:size-1.5',
      )} />
      {children != null && <span className="wrap-anywhere">{children}</span>}
    </label>
  )
}
