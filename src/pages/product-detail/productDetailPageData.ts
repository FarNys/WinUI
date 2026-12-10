import type { ProductDetailProps } from '@/components/patterns/ProductDetail'
import compactKeyboard from '@/pages/product-card/assets/compact-keyboard.webp'
import deskLamp from '@/pages/product-card/assets/desk-lamp.webp'
import studioHeadphones from '@/pages/product-card/assets/studio-headphones.webp'

type ProductDetailSample = Omit<ProductDetailProps, 'onAddToCart' | 'cartQuantity' | 'heading'>

export const headphones = {
  title: 'Studio Headphones',
  description: 'Wireless over-ear headphones with soft ear cushions and active noise cancellation for listening at your desk or on the move.',
  image: { src: studioHeadphones, alt: 'Charcoal over-ear headphones on a slate-blue background' },
  offers: [{ id: 'charcoal', label: 'Charcoal', price: '$129.00' }],
  specifications: [
    { name: 'Battery life', value: 'Up to 36 hours' },
    { name: 'Connectivity', value: 'Bluetooth and 3.5 mm audio' },
    { name: 'Weight', value: '260 g' },
  ],
} satisfies ProductDetailSample

export const keyboard = {
  title: 'Compact Mechanical Keyboard',
  description: 'A low-profile 75% keyboard with an aluminum case. Choose a quiet, smooth keystroke or a switch with tactile feedback.',
  image: { src: compactKeyboard, alt: 'Cream mechanical keyboard with orange accent keys' },
  optionLabel: 'Switch type',
  offers: [
    { id: 'tactile', label: 'Tactile', price: '$79.00', previousPrice: '$99.00' },
    { id: 'silent', label: 'Silent linear', price: '$89.00' },
    { id: 'clicky', label: 'Clicky', price: '$79.00', soldOut: true },
  ],
  specifications: [
    { name: 'Layout', value: '75%, US ANSI' },
    { name: 'Connectivity', value: 'USB-C and Bluetooth' },
    { name: 'Keycaps', value: 'Double-shot PBT' },
  ],
} satisfies ProductDetailSample

export const lamp = {
  title: 'Arc Desk Lamp',
  description: 'An adjustable metal task light with a matte sage finish and a weighted base.',
  image: { src: deskLamp, alt: 'Sage-green desk lamp with a round base and an angled stem' },
  offers: [{ id: 'sage', label: 'Sage', price: '$59.00', soldOut: true }],
  specifications: [
    { name: 'Finish', value: 'Matte sage' },
    { name: 'Light source', value: 'Integrated LED' },
    { name: 'Height', value: '42 cm' },
  ],
} satisfies ProductDetailSample

export const fullDetailExample = `import { useState } from 'react'
import { ProductDetail } from '@/components/patterns/ProductDetail'
import studioHeadphones from '@/pages/product-card/assets/studio-headphones.webp'

export function HeadphoneDetails() {
  const [cartQuantity, setCartQuantity] = useState(0)

  return (
    <ProductDetail
      title="Studio Headphones"
      description="Wireless over-ear headphones with active noise cancellation."
      image={{ src: studioHeadphones, alt: 'Charcoal over-ear headphones' }}
      offers={[{ id: 'charcoal', label: 'Charcoal', price: '$129.00' }]}
      specifications={[{ name: 'Battery life', value: 'Up to 36 hours' }]}
      cartQuantity={cartQuantity}
      onAddToCart={(_, quantity) => setCartQuantity(current => current + quantity)}
    />
  )
}`

export const optionsExample = `import { ProductDetail } from '@/components/patterns/ProductDetail'
import { keyboard } from '@/pages/product-detail/productDetailPageData'
import type { ProductOffer } from '@/components/patterns/ProductDetail'

export function KeyboardDetails({ addItems }: {
  addItems: (offer: ProductOffer, quantity: number) => void
}) {
  return <ProductDetail {...keyboard} onAddToCart={addItems} />
}`

export const quickViewExample = `import { Drawer } from '@/components/blocks/Drawer'
import { ProductDetail, type ProductDetailProps } from '@/components/patterns/ProductDetail'
import { Button } from '@/components/primitives/Button'

export function QuickView({ product }: { product: ProductDetailProps }) {
  return (
    <Drawer.Root>
      <Drawer.Trigger render={<Button />}>
        Quick view
      </Drawer.Trigger>
      <Drawer.Content side="right" size="large">
        <Drawer.Header title="Quick view" closeLabel="Close quick view" />
        <Drawer.Body>
          <ProductDetail {...product} heading="h3" />
        </Drawer.Body>
      </Drawer.Content>
    </Drawer.Root>
  )
}`
