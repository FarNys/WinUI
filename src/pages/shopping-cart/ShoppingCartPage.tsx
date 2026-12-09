import { useState } from 'react'
import { Card } from '@/components/blocks/Card'
import { Drawer } from '@/components/blocks/Drawer'
import { ShoppingCart, type ShoppingCartItem } from '@/components/patterns/ShoppingCart'
import { Button } from '@/components/primitives/Button'
import { HyperlinkButton } from '@/components/primitives/HyperlinkButton'
import { InfoBar } from '@/components/primitives/InfoBar'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import {
  drawerCartExample, drawerCartItems, emptyCartExample, formatCartPrice, shoppingCartExample, shoppingCartItems,
} from './shoppingCartPageData'

function CartPreview({ initialItems, inDrawer = false }: {
  initialItems: readonly ShoppingCartItem[]
  inDrawer?: boolean
}) {
  const [items, setItems] = useState(initialItems)
  const [checkoutStarted, setCheckoutStarted] = useState(false)

  const preview = (
    <div className="space-y-3">
      {initialItems.length === 0 && (
        <Button onClick={() => {
          setItems(current => current.length > 0
            ? current.map(item => ({ ...item, quantity: item.quantity + 1 }))
            : drawerCartItems)
          setCheckoutStarted(false)
        }}>
          Add sample item
        </Button>
      )}
      <ShoppingCart
        items={items}
        formatPrice={formatCartPrice}
        headingAs={inDrawer ? 'h2' : 'h3'}
        emptyAction={<HyperlinkButton to="/patterns/product-card">Browse products</HyperlinkButton>}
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
      {initialItems.length > 0 && (
        <Button size="small" variant="subtle" onClick={() => {
          setItems(initialItems)
          setCheckoutStarted(false)
        }}>
          Reset demo cart
        </Button>
      )}
    </div>
  )

  if (!inDrawer) return preview

  const count = items.reduce((total, item) => total + item.quantity, 0)
  const itemCount = `${count} ${count === 1 ? 'item' : 'items'}`
  return (
    <Drawer.Root>
      <Card className="flex flex-wrap items-center justify-between gap-3 p-4">
        <p className="typography-body text-TextFillColorSecondary">Open the cart without leaving the page.</p>
        <Drawer.Trigger render={<Button />}>
          View cart ({itemCount})
        </Drawer.Trigger>
      </Card>
      <Drawer.Content side="right" size="medium">
        <Drawer.Header title="Shopping cart" closeLabel="Close cart" />
        <Drawer.Body aria-label="Cart details">{preview}</Drawer.Body>
      </Drawer.Content>
    </Drawer.Root>
  )
}

export function ShoppingCartPage() {
  return (
    <div className="space-y-8">
      <GalleryHeader
        title="Shopping Cart"
        description="Review items, change quantities, and check the subtotal before checkout."
      />
      <section aria-labelledby="full-cart-title" className="space-y-4">
        <h2 id="full-cart-title" className="typography-subtitle">Full cart</h2>
        <CartPreview initialItems={shoppingCartItems} />
        <GalleryExample>{shoppingCartExample}</GalleryExample>
      </section>
      <section aria-labelledby="drawer-cart-title" className="space-y-4">
        <h2 id="drawer-cart-title" className="typography-subtitle">Cart drawer</h2>
        <CartPreview initialItems={drawerCartItems} inDrawer />
        <GalleryExample>{drawerCartExample}</GalleryExample>
      </section>
      <section aria-labelledby="empty-cart-title" className="space-y-4">
        <h2 id="empty-cart-title" className="typography-subtitle">Empty cart</h2>
        <CartPreview initialItems={[]} />
        <GalleryExample>{emptyCartExample}</GalleryExample>
      </section>
    </div>
  )
}
