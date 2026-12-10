import { motion, useReducedMotion } from 'motion/react'
import { useId, useState } from 'react'
import { Accordion } from '@/components/blocks/Accordion'
import { Card, type CardTitleProps } from '@/components/blocks/Card'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { Badge } from '@/components/primitives/Badge'
import { Button } from '@/components/primitives/Button'
import { RadioButton } from '@/components/primitives/RadioButton'

export type ProductOffer = {
  id: string
  label: string
  price: string
  previousPrice?: string
  soldOut?: boolean
}

export type ProductDetailProps = {
  title: string
  description: string
  image: { src: string; alt: string }
  offers: readonly [ProductOffer, ...ProductOffer[]]
  optionLabel?: string
  specifications?: readonly { name: string; value: string }[]
  onAddToCart: (offer: ProductOffer, quantity: number) => void
  cartQuantity?: number
  heading?: CardTitleProps['as']
}

const maximumQuantity = 9

export function ProductDetail({
  title,
  description,
  image,
  offers,
  optionLabel = 'Option',
  specifications = [],
  onAddToCart,
  cartQuantity = 0,
  heading: Heading = 'h2',
}: ProductDetailProps) {
  const titleId = useId()
  const offerGroup = useId()
  const reduceMotion = useReducedMotion()
  const [selectedOfferId, setSelectedOfferId] = useState(offers[0].id)
  const [quantity, setQuantity] = useState(1)
  const offer = offers.find(({ id }) => id === selectedOfferId) ?? offers[0]

  return (
    <article aria-labelledby={titleId} className="@container min-w-0">
      <Card className="overflow-clip typography-body wrap-anywhere">
        <div className="grid @min-[34rem]:grid-cols-2">
          <div className="relative min-h-0 aspect-[3/2] bg-SolidBackgroundFillColorBase @min-[34rem]:aspect-auto">
            <img src={image.src} alt={image.alt} className="absolute inset-0 size-full object-cover" />
          </div>
          <div className="flex min-w-0 flex-col justify-center gap-5 p-4 @min-[34rem]:p-6 @min-[50rem]:p-8">
            <div className="space-y-2">
              <Heading id={titleId} className="typography-subtitle @min-[40rem]:typography-title">{title}</Heading>
              <p className="max-w-prose text-TextFillColorSecondary">{description}</p>
            </div>
            {offers.length > 1 && (
              <fieldset className="min-w-0">
                <legend className="typography-body-strong">{optionLabel}</legend>
                <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                  {offers.map((option) => (
                    <RadioButton
                      key={option.id}
                      name={offerGroup}
                      value={option.id}
                      checked={offer.id === option.id}
                      onChange={() => {
                        setSelectedOfferId(option.id)
                        setQuantity(1)
                      }}
                    >
                      {option.label}
                    </RadioButton>
                  ))}
                </div>
              </fieldset>
            )}
            <div aria-live="polite" aria-atomic="true" className="flex flex-wrap items-center gap-x-3 gap-y-1 tabular-nums">
              <span className="typography-subtitle"><span className="sr-only">Price </span>{offer.price}</span>
              {offer.previousPrice && (
                <span className="text-TextFillColorSecondary">
                  <span className="sr-only">Previous price </span><s>{offer.previousPrice}</s>
                </span>
              )}
              <Badge variant="tint" color={offer.soldOut ? 'informative' : 'success'} size="xsmall">
                {offer.soldOut ? 'Sold out' : 'In stock'}
              </Badge>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {!offer.soldOut && (
                <div role="group" aria-label="Quantity" className="inline-flex items-center gap-1">
                  <Button size="large" variant="subtle" disabled={quantity <= 1} aria-label="Decrease quantity" onClick={() => setQuantity(current => current - 1)}>−</Button>
                  <output className="min-w-6 text-center tabular-nums" aria-label="Selected quantity">{quantity}</output>
                  <Button size="large" variant="subtle" disabled={quantity >= maximumQuantity} aria-label="Increase quantity" onClick={() => setQuantity(current => current + 1)}>+</Button>
                </div>
              )}
              <Button size="large" variant="accent" disabled={offer.soldOut} onClick={() => onAddToCart(offer, quantity)}>
                Add to cart
              </Button>
              {(!offer.soldOut || cartQuantity > 0) && (
                <output aria-label="Cart quantity" aria-atomic="true" className="typography-caption text-TextFillColorSecondary">
                  {cartQuantity > 0 && (
                    <motion.span
                      key={cartQuantity}
                      className="inline-flex items-center gap-1"
                      initial={reduceMotion ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.083, ease: 'linear' }}
                    >
                      <CheckIcon aria-hidden="true" className="size-4 text-SystemFillColorSuccess" />
                      {cartQuantity} in cart
                    </motion.span>
                  )}
                </output>
              )}
            </div>
          </div>
        </div>
        {specifications.length > 0 && (
          <div className="border-t border-DividerStrokeColorDefault p-4 @min-[34rem]:px-6 @min-[50rem]:px-8">
            <Accordion.Root>
              <Accordion.Item value="specifications">
                <Accordion.Trigger className="font-semibold">Specifications</Accordion.Trigger>
                <Accordion.Panel>
                  <dl className="grid gap-x-6 gap-y-3 @min-[28rem]:grid-cols-2 @min-[50rem]:grid-cols-3">
                    {specifications.map(({ name, value }) => (
                      <div key={name}>
                        <dt className="typography-caption text-TextFillColorSecondary">{name}</dt>
                        <dd className="mt-1 typography-body-strong">{value}</dd>
                      </div>
                    ))}
                  </dl>
                </Accordion.Panel>
              </Accordion.Item>
            </Accordion.Root>
          </div>
        )}
      </Card>
    </article>
  )
}
