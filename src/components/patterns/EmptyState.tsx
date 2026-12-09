import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { motion, useReducedMotion } from 'motion/react'
import { useId, type ReactNode } from 'react'

const emptyStateStyles = cva('min-w-0 wrap-anywhere', {
  variants: {
    layout: {
      centered: 'flex flex-col items-center gap-3 px-4 py-8 text-center sm:px-6',
      inline: 'flex items-start gap-3 px-4 py-5',
    },
  },
  defaultVariants: { layout: 'centered' },
})

export type EmptyStateProps = VariantProps<typeof emptyStateStyles> & {
  title: string
  description?: ReactNode
  icon?: ReactNode
  actions?: ReactNode
  as?: 'h2' | 'h3' | 'h4'
  className?: string
}

export function EmptyState({
  title, description, icon, actions, layout, as: Heading = 'h2', className,
}: EmptyStateProps) {
  const headingId = useId()
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      role="group"
      aria-labelledby={headingId}
      initial={reducedMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ type: 'tween', duration: 0.083, ease: 'linear' }}
      className={cn(emptyStateStyles({ layout }), className)}
    >
      {icon && (
        <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-lg border border-CardStrokeColorDefault bg-SubtleFillColorSecondary text-AccentTextFillColorPrimary [&>svg]:size-5">
          {icon}
        </span>
      )}
      <div className="min-w-0 max-w-sm">
        <Heading id={headingId} className={layout === 'inline' ? 'typography-body-strong' : 'typography-subtitle'}>{title}</Heading>
        {description && <p className="mt-1 typography-body text-TextFillColorSecondary">{description}</p>}
        {actions && (
          <div className={cn('mt-3 flex flex-wrap gap-2', layout !== 'inline' && 'justify-center')}>{actions}</div>
        )}
      </div>
    </motion.div>
  )
}
