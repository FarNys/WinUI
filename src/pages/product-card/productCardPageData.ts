import type { ProductCardProps } from '@/components/patterns/ProductCard'
import compactKeyboard from './assets/compact-keyboard.webp'
import deskLamp from './assets/desk-lamp.webp'
import studioHeadphones from './assets/studio-headphones.webp'

type ProductCardSample = {
  id: string
  label: string
  product: ProductCardProps
}

export const productCardSamples: readonly ProductCardSample[] = [
  {
    id: 'headphones',
    label: 'Standard',
    product: {
      title: 'Studio Headphones',
      description: 'Wireless over-ear headphones with cushioned ear cups.',
      image: { src: studioHeadphones, alt: 'Charcoal over-ear headphones on a slate-blue background' },
      price: '$129.00',
    },
  },
  {
    id: 'keyboard',
    label: 'With discount',
    product: {
      title: 'Compact Mechanical Keyboard',
      description: 'A low-profile keyboard with an aluminum case and tactile switches.',
      image: { src: compactKeyboard, alt: 'Cream mechanical keyboard with orange accent keys' },
      price: '$79.00',
      previousPrice: '$99.00',
    },
  },
  {
    id: 'lamp',
    label: 'Horizontal · Sold out',
    product: {
      variant: 'horizontal',
      title: 'Arc Desk Lamp',
      description: 'An adjustable metal task light with a matte sage finish.',
      image: { src: deskLamp, alt: 'Sage-green desk lamp with a round base and an angled stem' },
      price: '$59.00',
      soldOut: true,
    },
  },
]

export const productCardExample = `import { useState } from 'react'
import { ProductCard } from '@/components/patterns/ProductCard'
import keyboard from './assets/compact-keyboard.webp'

export function KeyboardCard() {
  const [quantity, setQuantity] = useState(0)

  return (
    <ProductCard
      title="Compact Mechanical Keyboard"
      description="A low-profile keyboard with an aluminum case and tactile switches."
      image={{ src: keyboard, alt: 'Cream mechanical keyboard with orange accent keys' }}
      price="$79.00"
      previousPrice="$99.00"
      quantityInCart={quantity}
      onAddToCart={() => setQuantity(current => current + 1)}
    />
  )
}`
