import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { motion, useReducedMotion } from 'motion/react'
import { useId } from 'react'
import { Card, type CardTitleProps } from '@/components/blocks/Card'
import { Badge } from '@/components/primitives/Badge'
import { Button } from '@/components/primitives/Button'

const cardLayout = cva('grid h-full grid-rows-[auto_1fr] overflow-clip', {
  variants: {
    variant: {
      standard: '',
      horizontal: '@min-[30rem]:grid-cols-[minmax(0,3fr)_minmax(0,4fr)] @min-[30rem]:grid-rows-1',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type ProductCardProps = VariantProps<typeof cardLayout> & {
  title: string
  description?: string
  image: { src: string; alt: string }
  price: string
  previousPrice?: string
  soldOut?: boolean
  onAddToCart?: () => void
  quantityInCart?: number
  heading?: CardTitleProps['as']
  className?: string
}

export function ProductCard({
  title,
  description,
  image,
  price,
  previousPrice,
  soldOut = false,
  onAddToCart,
  quantityInCart = 0,
  heading: Heading = 'h2',
  variant,
  className,
}: ProductCardProps) {
  const titleId = useId()
  const reduceMotion = useReducedMotion()
  const horizontal = variant === 'horizontal'

  return (
    <article aria-labelledby={titleId} className={cn('@container min-w-0', className)}>
      <Card className={cardLayout({ variant })}>
        <div className={cn(
          'relative aspect-video bg-SolidBackgroundFillColorBase',
          horizontal && '@min-[30rem]:min-h-48',
        )}>
          <img src={image.src} alt={image.alt} className="absolute inset-0 size-full object-cover" />
        </div>
        <div className={cn(
          'flex min-w-0 flex-col gap-3 p-4 typography-body wrap-anywhere sm:p-5',
          horizontal && '@min-[30rem]:justify-center',
        )}>
          <div className="space-y-1">
            <Heading id={titleId} className="typography-subtitle">{title}</Heading>
            {description && <p className="text-TextFillColorSecondary">{description}</p>}
          </div>
          <div className={cn(
            'mt-auto flex flex-wrap items-center gap-x-3 gap-y-1',
            horizontal && '@min-[30rem]:mt-0',
          )}>
            <span className="typography-body-large-strong tabular-nums">{price}</span>
            {previousPrice && (
              <span className="tabular-nums text-TextFillColorSecondary">
                <span className="sr-only">Previous price </span><s>{previousPrice}</s>
              </span>
            )}
            {soldOut && <Badge variant="tint" color="informative" size="xsmall">Sold out</Badge>}
            {!soldOut && previousPrice && <Badge variant="tint" color="success" size="xsmall">Sale</Badge>}
          </div>
          {(onAddToCart || soldOut) && (
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <Button variant="accent" disabled={soldOut} aria-label={`Add to cart: ${title}`} onClick={onAddToCart}>
                Add to cart
              </Button>
              <output className="typography-caption text-TextFillColorSecondary" aria-atomic="true">
                {quantityInCart > 0 && (
                  <motion.span
                    key={quantityInCart}
                    initial={reduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.083, ease: 'linear' }}
                  >
                    <span className="sr-only">{title}: </span>{quantityInCart} in cart
                  </motion.span>
                )}
              </output>
            </div>
          )}
        </div>
      </Card>
    </article>
  )
}
