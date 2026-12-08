import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import type { ReactNode } from 'react'
import { Card, type CardTitleProps } from '@/components/blocks/Card'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { Badge } from '@/components/primitives/Badge'

const contentStyles = cva('h-full', {
  variants: {
    variant: {
      standard: 'flex flex-col gap-5 p-5',
      horizontal: 'grid gap-5 p-5 @lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] @lg:items-center @lg:gap-6 @lg:p-6',
      compact: 'grid gap-3 p-4 @lg:grid-cols-[minmax(0,1fr)_minmax(0,8rem)_minmax(0,9rem)] @lg:items-center @lg:gap-4',
    },
  },
})

export type PricingCardProps = {
  name: string
  description?: string
  price: string
  period?: string
  billingNote?: string
  features?: readonly string[]
  highlight?: string
  actions?: ReactNode
  headingAs?: CardTitleProps['as']
  variant?: NonNullable<VariantProps<typeof contentStyles>['variant']>
  className?: string
}

export function PricingCard({
  name, description, price, period, billingNote, features, highlight, actions,
  headingAs: Heading = 'h2', variant = 'standard', className,
}: PricingCardProps) {
  const isCompact = variant === 'compact'

  return (
    <Card className={cn('@container h-full', highlight && 'border-AccentFillColorDefault bg-CardBackgroundFillColorTertiary', className)}>
      <Card.Content padding="none" className={contentStyles({ variant })}>
        <div className={cn('grid min-w-0 content-start gap-4', isCompact && 'gap-2 @lg:contents')}>
          <div className="min-w-0 space-y-1 wrap-anywhere">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <Heading className={isCompact ? 'typography-body-strong' : 'typography-subtitle'}>{name}</Heading>
              {highlight && <Badge variant="tint" size="xsmall">{highlight}</Badge>}
            </div>
            {description && <p className="text-TextFillColorSecondary">{description}</p>}
          </div>
          <div className="min-w-0 wrap-anywhere">
            <p className="flex flex-wrap items-baseline gap-x-1">
              <span className={cn('tabular-nums', isCompact ? 'typography-subtitle' : 'typography-title-large')}>{price}</span>
              {period && <span className="text-TextFillColorSecondary">/ {period}</span>}
            </p>
            {billingNote && <p className="typography-caption text-TextFillColorSecondary">{billingNote}</p>}
          </div>
        </div>

        {(Boolean(features?.length) || actions != null) && (
          <div className={cn(
            'flex min-w-0 flex-col gap-4',
            variant === 'standard' && 'flex-1 border-t border-DividerStrokeColorDefault pt-4',
            variant === 'horizontal' && 'border-t border-DividerStrokeColorDefault pt-4 @lg:border-s @lg:border-t-0 @lg:ps-6 @lg:pt-0',
          )}>
            {features && features.length > 0 && (
              <ul className="space-y-2">
                {features.map((feature) => (
                  <li key={feature} className="flex min-w-0 items-start gap-2 wrap-anywhere">
                    <CheckIcon className="mt-0.5 shrink-0 text-AccentTextFillColorPrimary" />
                    {feature}
                  </li>
                ))}
              </ul>
            )}
            {actions != null && <div className="mt-auto min-w-0">{actions}</div>}
          </div>
        )}
      </Card.Content>
    </Card>
  )
}
