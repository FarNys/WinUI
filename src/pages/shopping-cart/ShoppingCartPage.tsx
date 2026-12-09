import { useState } from 'react'
import { ShoppingCart, type ShoppingCartItem } from '@/components/patterns/ShoppingCart'
import { Button } from '@/components/primitives/Button'
import { InfoBar } from '@/components/primitives/InfoBar'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { formatCartPrice, shoppingCartExample, shoppingCartItems } from './shoppingCartPageData'

export function ShoppingCartPage() {
  const [items, setItems] = useState<readonly ShoppingCartItem[]>(shoppingCartItems)
  const [checkoutStarted, setCheckoutStarted] = useState(false)

  return (
    <div className="space-y-8">
      <GalleryHeader
        title="Shopping Cart"
        description="Review items, change quantities, and check the subtotal before checkout."
      />
      <div className="space-y-3">
        <ShoppingCart
          items={items}
          formatPrice={formatCartPrice}
          onQuantityChange={(id, quantity) => {
            setItems(current => current.map(item => item.id === id ? { ...item, quantity } : item))
            setCheckoutStarted(false)
          }}
          onRemove={id => {
            setItems(current => current.filter(item => item.id !== id))
            setCheckoutStarted(false)
          }}
          onCheckout={() => setCheckoutStarted(true)}
        />
        <InfoBar open={checkoutStarted} onOpenChange={setCheckoutStarted} title="Ready for checkout" message="In a store, this would open the checkout page." />
        <Button size="small" variant="subtle" onClick={() => {
          setItems(shoppingCartItems)
          setCheckoutStarted(false)
        }}>
          Reset demo cart
        </Button>
      </div>
      <GalleryExample>{shoppingCartExample}</GalleryExample>
    </div>
  )
}
