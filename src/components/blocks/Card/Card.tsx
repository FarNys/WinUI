import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import type { ComponentProps } from 'react'

const contentStyles = cva('min-w-0 typography-body', {
  variants: {
    padding: {
      default: 'px-4 pb-4 first:pt-4',
      none: 'p-0',
    },
  },
  defaultVariants: {
    padding: 'default',
  },
})

export type CardProps = ComponentProps<'div'>
export type CardTitleProps = ComponentProps<'h2'> & {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
}
export type CardContentProps = ComponentProps<'div'> & VariantProps<typeof contentStyles>

export function CardRoot({ className, ...props }: CardProps) {
  return (
    <div
      {...props}
      className={cn('min-w-0 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault', className)}
    />
  )
}

export function CardTitle({ as: Heading = 'h2', className, ...props }: CardTitleProps) {
  return (
    <Heading
      {...props}
      className={cn('px-4 pt-4 pb-2 typography-body-strong last:pb-4', className)}
    />
  )
}

export function CardContent({ padding, className, ...props }: CardContentProps) {
  return <div {...props} className={cn(contentStyles({ padding }), className)} />
}
