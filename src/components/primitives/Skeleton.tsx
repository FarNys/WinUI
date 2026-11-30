import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { motion, useReducedMotion } from 'motion/react'
import type { ComponentPropsWithRef } from 'react'

const skeletonStyles = cva(
  'relative shrink-0 overflow-hidden bg-ControlAltFillColorQuarternary forced-colors:border forced-colors:border-SystemColorGrayTextColor',
  {
    variants: {
      variant: {
        text: 'h-4 w-full rounded-sm',
        rectangle: 'h-24 w-full rounded-lg',
        circle: 'size-control-large rounded-full',
      },
    },
    defaultVariants: { variant: 'text' },
  },
)

export type SkeletonVariant = NonNullable<VariantProps<typeof skeletonStyles>['variant']>
export type SkeletonAnimation = 'wave' | 'pulse' | 'none'
export type SkeletonProps = Omit<ComponentPropsWithRef<'div'>, 'children' | 'tabIndex'> & {
  variant?: SkeletonVariant
  animation?: SkeletonAnimation
}

export function Skeleton({ variant, animation = 'wave', className, ...props }: SkeletonProps) {
  const reducedMotion = useReducedMotion()

  return (
    <div
      {...props}
      aria-hidden="true"
      className={cn(skeletonStyles({ variant }), className)}
    >
      {!reducedMotion && animation !== 'none' && (
        <div className="pointer-events-none absolute inset-0 motion-reduce:hidden forced-colors:hidden rtl:-scale-x-100">
          {animation === 'wave' ? (
            <motion.div
              className="absolute inset-0 bg-linear-to-r from-transparent via-ControlStrongFillColorDisabled to-transparent opacity-35"
              initial={{ x: '-100%' }}
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 1.6, ease: 'linear', repeat: Infinity, repeatDelay: 0.3 }}
            />
          ) : (
            <motion.div
              className="absolute inset-0 bg-ControlStrongFillColorDisabled"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.24, 0] }}
              transition={{ duration: 1.6, ease: 'easeInOut', repeat: Infinity, repeatDelay: 0.3 }}
            />
          )}
        </div>
      )}
    </div>
  )
}
