import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import type { ComponentPropsWithRef, ReactNode } from 'react'
import { Button, type ButtonProps } from './Button'

const appBarButtonStyles = cva('[&>[data-slot=button-icon]]:size-5', {
  variants: {
    labelPosition: {
      bottom: 'min-h-16! min-w-16 flex-col gap-1 px-2 py-2',
      end: 'min-h-12! gap-2 px-3 py-2',
      collapsed: 'min-h-12! min-w-12 gap-0 p-2',
    },
  },
})

export type AppBarButtonProps = Omit<ComponentPropsWithRef<'button'>, 'children'> &
  Pick<ButtonProps, 'data-preview-state'> & {
    icon: NonNullable<ReactNode>
    label: string
    labelPosition?: NonNullable<VariantProps<typeof appBarButtonStyles>['labelPosition']>
  }

export function AppBarButton({ icon, label, labelPosition = 'bottom', className, title, ...props }: AppBarButtonProps) {
  const isCollapsed = labelPosition === 'collapsed'

  return (
    <Button
      {...props}
      variant="subtle"
      startIcon={icon}
      className={cn(appBarButtonStyles({ labelPosition }), className)}
      title={title ?? (isCollapsed ? label : undefined)}
    >
      <span className={isCollapsed ? 'sr-only' : 'min-w-0 typography-caption'}>{label}</span>
    </Button>
  )
}
