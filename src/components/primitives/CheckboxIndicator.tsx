import { cn } from 'cn'
import type { ComponentPropsWithRef } from 'react'
import { AnimatedCheckIcon } from '@/components/icons/AnimatedCheckIcon'
import { selectionIndicator } from './inputControlStyles'

export function CheckboxIndicator({ state, className, ...props }: ComponentPropsWithRef<'span'> & {
  state: 'checked' | 'unchecked' | 'indeterminate'
}) {
  return (
    <span
      {...props}
      aria-hidden="true"
      data-check-state={state}
      className={cn(
        selectionIndicator,
        'size-5 rounded-sm text-(--selection-ink) not-data-[check-state=unchecked]:border-transparent not-data-[check-state=unchecked]:bg-(--selection-accent)',
        'motion-safe:transition-colors motion-safe:duration-[167ms] motion-safe:ease-[cubic-bezier(0.55,0.55,0,1)]',
        className,
      )}
    >
      <AnimatedCheckIcon state={state} />
    </span>
  )
}
