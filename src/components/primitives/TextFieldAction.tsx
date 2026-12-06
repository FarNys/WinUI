import { cn } from 'cn'
import type { ComponentPropsWithRef, ReactNode } from 'react'
import { Button, type ButtonAccessibleName } from './Button'

type TextFieldActionProps = Omit<ComponentPropsWithRef<'button'>, 'children'> & ButtonAccessibleName & {
  icon: NonNullable<ReactNode>
}

export function TextFieldAction({ className, ...props }: TextFieldActionProps) {
  return (
    <Button
      {...props}
      variant="subtle"
      size="xsmall"
      className={cn(
        'absolute inset-y-0.5 end-1 min-h-0 touch-none data-[icon-only]:h-auto data-[icon-only]:w-6 [&>[data-slot=button-icon]]:size-4',
        '[--button-text:var(--color-TextFillColorSecondary)] enabled:hover:[&:not(:active)]:[--button-text:var(--color-TextFillColorPrimary)]',
        'focus-visible:-outline-offset-2 focus-visible:shadow-none',
        className,
      )}
    />
  )
}
