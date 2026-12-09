import type { ShoppingCartItem } from '@/components/patterns/ShoppingCart'
import compactKeyboard from '@/pages/product-card/assets/compact-keyboard.webp'
import studioHeadphones from '@/pages/product-card/assets/studio-headphones.webp'

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

export function formatCartPrice(cents: number) {
  return dollars.format(cents / 100)
}

export const shoppingCartItems: readonly ShoppingCartItem[] = [
  {
    id: 'headphones',
    name: 'Studio Headphones',
    detail: 'Charcoal',
    image: { src: studioHeadphones, alt: 'Charcoal over-ear headphones' },
    unitPriceCents: 12900,
    quantity: 1,
  },
  {
    id: 'keyboard',
    name: 'Compact Mechanical Keyboard',
    detail: 'Cream',
    image: { src: compactKeyboard, alt: 'Cream keyboard with orange accent keys' },
    unitPriceCents: 7900,
    quantity: 2,
  },
]

export const shoppingCartExample = `import { useState } from 'react'
import { ShoppingCart, type ShoppingCartItem } from '@/components/patterns/ShoppingCart'

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

export function CartExample({ onCheckout }: { onCheckout: () => void }) {
  const [items, setItems] = useState<ShoppingCartItem[]>([
    { id: 'headphones', name: 'Studio Headphones', unitPriceCents: 12900, quantity: 1 },
    { id: 'keyboard', name: 'Compact Mechanical Keyboard', unitPriceCents: 7900, quantity: 2 },
  ])

  return (
    <ShoppingCart
      items={items}
      formatPrice={cents => dollars.format(cents / 100)}
      onQuantityChange={(id, quantity) => {
        setItems(current => current.map(item => item.id === id ? { ...item, quantity } : item))
      }}
      onRemove={id => setItems(current => current.filter(item => item.id !== id))}
      onCheckout={onCheckout}
    />
  )
}`
