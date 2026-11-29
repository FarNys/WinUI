import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import type { ComponentPropsWithRef, ReactNode } from 'react'

const cautionColors = '[--badge-ink:var(--color-SystemFillColorCaution)] [--badge-fill:var(--color-SystemFillColorCaution)] [--badge-tint:var(--color-SystemFillColorCautionBackground)]'

const badgeVariants = cva(
  'inline-flex max-w-full items-center justify-center gap-1 border border-transparent px-2 align-middle font-semibold [--badge-on-fill:var(--color-TextOnAccentFillColorPrimary)]',
  {
    variants: {
      variant: {
        filled: 'bg-(--badge-fill) text-(--badge-on-fill) forced-colors:border-current',
        outline: 'border-current text-(--badge-ink)',
        tint: 'border-current/30 bg-(--badge-tint) text-(--badge-ink) forced-colors:border-current',
        ghost: 'text-(--badge-ink)',
      },
      color: {
        brand: '[--badge-ink:var(--color-AccentTextFillColorPrimary)] [--badge-fill:var(--color-AccentFillColorDefault)] [--badge-tint:color-mix(in_srgb,var(--color-AccentFillColorDefault)_10%,transparent)]',
        danger: '[--badge-ink:var(--color-SystemFillColorCritical)] [--badge-fill:var(--color-SystemFillColorCritical)] [--badge-tint:var(--color-SystemFillColorCriticalBackground)]',
        important: '[--badge-ink:var(--color-TextFillColorPrimary)] [--badge-fill:var(--color-TextFillColorPrimary)] [--badge-tint:var(--color-ControlAltFillColorQuarternary)] [--badge-on-fill:var(--color-SolidBackgroundFillColorQuarternary)]',
        informative: '[--badge-ink:var(--color-TextFillColorSecondary)] [--badge-fill:var(--color-SolidBackgroundFillColorBaseAlt)] [--badge-tint:var(--color-SystemFillColorNeutralBackground)] [--badge-on-fill:var(--color-TextFillColorPrimary)]',
        severe: cautionColors,
        subtle: '[--badge-ink:var(--color-TextFillColorPrimary)] [--badge-fill:var(--color-ControlSolidFillColorDefault)] [--badge-tint:var(--color-SubtleFillColorSecondary)] [--badge-on-fill:var(--color-TextFillColorPrimary)]',
        success: '[--badge-ink:var(--color-SystemFillColorSuccess)] [--badge-fill:var(--color-SystemFillColorSuccess)] [--badge-tint:var(--color-SystemFillColorSuccessBackground)]',
        warning: cautionColors,
      },
      shape: {
        circular: 'rounded-full',
        rounded: 'rounded-sm',
        square: 'rounded-none',
      },
      size: {
        xsmall: 'min-h-control-xsmall min-w-control-xsmall typography-caption [--badge-icon-size:--spacing(3)]',
        small: 'min-h-control-small min-w-control-small typography-caption [--badge-icon-size:--spacing(4)]',
        medium: 'min-h-control-medium min-w-control-medium typography-caption [--badge-icon-size:--spacing(4)]',
        large: 'min-h-control-large min-w-control-large px-3 typography-body [--badge-icon-size:--spacing(5)]',
      },
    },
    defaultVariants: { variant: 'filled', color: 'brand', shape: 'circular', size: 'medium' },
  },
)

type BadgeStyleProps = VariantProps<typeof badgeVariants>

export type BadgeProps = Omit<ComponentPropsWithRef<'span'>, 'color'> & {
  variant?: NonNullable<BadgeStyleProps['variant']>
  color?: NonNullable<BadgeStyleProps['color']>
  shape?: NonNullable<BadgeStyleProps['shape']>
  size?: NonNullable<BadgeStyleProps['size']>
  startIcon?: ReactNode
  endIcon?: ReactNode
}

const iconClass = 'inline-flex size-(--badge-icon-size) shrink-0 items-center justify-center [&>svg]:size-full'

export function Badge({ variant, color, shape, size, startIcon, endIcon, children, className, ...props }: BadgeProps) {
  const hasLabel = Boolean(props['aria-label'] || props['aria-labelledby'])
  const hasContent = children != null && typeof children !== 'boolean'

  return (
    <span
      role={hasLabel && !hasContent ? 'img' : undefined}
      {...props}
      className={cn(badgeVariants({ variant, color, shape, size }), className)}
    >
      {startIcon != null && <span aria-hidden="true" className={iconClass}>{startIcon}</span>}
      {hasContent && <span className="min-w-0 wrap-anywhere">{children}</span>}
      {endIcon != null && <span aria-hidden="true" className={iconClass}>{endIcon}</span>}
    </span>
  )
}
