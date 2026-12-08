import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import type { ReactNode } from 'react'
import { Card } from '@/components/blocks/Card'
import { Avatar } from '@/components/primitives/Avatar'
import { Badge, type BadgeProps } from '@/components/primitives/Badge'

const identityStyles = cva('flex min-w-0 gap-3', {
  variants: {
    variant: {
      standard: 'items-start',
      compact: 'items-center',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ProfileCardProps = VariantProps<typeof identityStyles> & {
  name: string
  role: string
  photo?: string
  description?: string
  status?: { label: string; color?: BadgeProps['color'] }
  actions?: ReactNode
  className?: string
}

export function ProfileCard({ name, role, photo, description, status, actions, variant, className }: ProfileCardProps) {
  return (
    <Card className={className}>
      <Card.Content className={cn('grid gap-3', variant === 'compact' && 'px-3 pb-3 first:pt-3')}>
        <div className={identityStyles({ variant })}>
          <Avatar aria-hidden="true" name={name} src={photo} size={variant === 'compact' ? 'medium' : 'large'} />
          <div className="min-w-0 wrap-anywhere">
            <p className={variant === 'compact' ? 'typography-body-strong' : 'typography-body-large-strong'}>{name}</p>
            <p className="text-TextFillColorSecondary">{role}</p>
          </div>
        </div>
        {description && <p className="wrap-anywhere text-TextFillColorSecondary">{description}</p>}
        {status && (
          <div>
            <Badge color={status.color ?? 'informative'} variant="tint" size="xsmall">{status.label}</Badge>
          </div>
        )}
        {actions != null && (
          <div className="flex flex-wrap items-center gap-2 border-t border-DividerStrokeColorDefault pt-2">{actions}</div>
        )}
      </Card.Content>
    </Card>
  )
}
