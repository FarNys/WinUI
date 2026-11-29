import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { motion, type HTMLMotionProps } from 'motion/react'
import type { ReactElement } from 'react'

const infoBadgeVariants = cva(
  'inline-flex shrink-0 items-center justify-center rounded-full align-middle forced-colors:forced-color-adjust-none forced-colors:bg-SystemColorHighlightColor forced-colors:text-SystemColorHighlightTextColor',
  {
    variants: {
      variant: {
        dot: 'size-1',
        icon: 'size-4 [&>*]:size-3',
        number: 'min-h-4 min-w-4 px-1 typography-caption tabular-nums',
      },
      color: {
        attention: 'bg-SystemFillColorAttention text-TextOnAccentFillColorPrimary',
        informational: 'bg-SystemFillColorSolidNeutral text-[color:light-dark(var(--color-TextFillColorPrimary),var(--color-TextOnAccentFillColorPrimary))]',
        success: 'bg-SystemFillColorSuccess text-TextOnAccentFillColorPrimary',
        caution: 'bg-SystemFillColorCaution text-TextOnAccentFillColorPrimary',
        critical: 'bg-SystemFillColorCritical text-TextOnAccentFillColorPrimary',
      },
    },
    defaultVariants: { color: 'attention' },
  },
)

export type InfoBadgeColor = NonNullable<VariantProps<typeof infoBadgeVariants>['color']>

export type InfoBadgeProps = Omit<HTMLMotionProps<'span'>, 'children' | 'color' | 'layout'> & {
  color?: InfoBadgeColor
  icon?: ReactElement | null
  value?: number
}

export function InfoBadge({
  color,
  icon,
  value,
  className,
  'aria-label': label,
  'aria-labelledby': labelledBy,
  'aria-hidden': ariaHidden,
  ...props
}: InfoBadgeProps) {
  const hasValue = value !== undefined && value >= 0 && Number.isSafeInteger(value)
  const hasAccessibleName = Boolean(label || labelledBy)
  const variant = hasValue ? 'number' : icon ? 'icon' : 'dot'

  return (
    <motion.span
      role={hasAccessibleName ? 'img' : undefined}
      transition={{ layout: { type: 'tween', duration: 0.167, ease: [0, 0, 0, 1] } }}
      {...props}
      aria-label={label}
      aria-labelledby={labelledBy}
      aria-hidden={ariaHidden ?? (!hasAccessibleName && !hasValue ? true : undefined)}
      layout={hasValue ? 'size' : false}
      className={cn(infoBadgeVariants({ variant, color }), className)}
    >
      {hasValue ? value : icon}
    </motion.span>
  )
}
