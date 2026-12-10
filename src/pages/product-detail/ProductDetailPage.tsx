import { useState } from 'react'
import { Card } from '@/components/blocks/Card'
import { Drawer } from '@/components/blocks/Drawer'
import { ProductDetail, type ProductDetailProps } from '@/components/patterns/ProductDetail'
import { Button } from '@/components/primitives/Button'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { fullDetailExample, headphones, keyboard, lamp, optionsExample, quickViewExample } from './productDetailPageData'

function ProductDetailPreview(props: Omit<ProductDetailProps, 'onAddToCart' | 'cartQuantity'>) {
  const [cartQuantity, setCartQuantity] = useState(0)

  return (
    <ProductDetail
      {...props}
      heading="h3"
      cartQuantity={cartQuantity}
      onAddToCart={(_, quantity) => setCartQuantity(current => current + quantity)}
    />
  )
}

export function ProductDetailPage() {
  return (
    <div className="space-y-8">
      <GalleryHeader
        title="Product Detail"
        description="Show product imagery, specifications, price, and availability so shoppers can choose what to add to their cart."
      />
      <section aria-labelledby="product-detail-full" className="space-y-4">
        <h2 id="product-detail-full" className="typography-subtitle">Full product detail</h2>
        <ProductDetailPreview {...headphones} />
        <GalleryExample>{fullDetailExample}</GalleryExample>
      </section>
      <section aria-labelledby="product-detail-options" className="space-y-4">
        <h2 id="product-detail-options" className="typography-subtitle">Product with options</h2>
        <ProductDetailPreview {...keyboard} />
        <GalleryExample>{optionsExample}</GalleryExample>
      </section>
      <section aria-labelledby="product-detail-quick-view" className="space-y-4">
        <h2 id="product-detail-quick-view" className="typography-subtitle">Quick view</h2>
        <Drawer.Root>
          <Card className="flex flex-wrap items-center gap-3 p-4">
            <img className="size-16 shrink-0 rounded-sm object-cover" src={lamp.image.src} alt="" />
            <div className="min-w-0 flex-1 basis-36 wrap-anywhere">
              <h3 className="typography-body-strong">{lamp.title}</h3>
              <p className="typography-body text-TextFillColorSecondary">{lamp.offers[0].price}</p>
            </div>
            <Drawer.Trigger render={<Button />} aria-label={`Quick view: ${lamp.title}`}>
              Quick view
            </Drawer.Trigger>
          </Card>
          <Drawer.Content side="right" size="large">
            <Drawer.Header title="Quick view" closeLabel="Close quick view" />
            <Drawer.Body>
              <ProductDetailPreview {...lamp} />
            </Drawer.Body>
          </Drawer.Content>
        </Drawer.Root>
        <GalleryExample>{quickViewExample}</GalleryExample>
      </section>
    </div>
  )
}
