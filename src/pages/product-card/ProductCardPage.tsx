import { useState } from 'react'
import { ProductCard } from '@/components/patterns/ProductCard'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { productCardExample, productCardSamples } from './productCardPageData'

export function ProductCardPage() {
  const [quantities, setQuantities] = useState<Record<string, number>>({})

  return (
    <div className="space-y-8">
      <GalleryHeader
        title="Product Card"
        description="Present product prices and stock status, and let shoppers add available items to their cart."
      />
      <div className="@container">
        <div className="grid gap-x-4 gap-y-6 @min-[36rem]:grid-cols-2">
          {productCardSamples.map(({ id, label, product }) => (
            <section
              key={id}
              className={product.variant === 'horizontal'
                ? 'flex min-w-0 flex-col gap-2 @min-[36rem]:col-span-2'
                : 'flex min-w-0 flex-col gap-2'}
            >
              <h2 className="typography-body-strong">{label}</h2>
              <ProductCard
                {...product}
                heading="h3"
                className="flex-1"
                quantityInCart={quantities[id] ?? 0}
                onAddToCart={product.soldOut ? undefined : () => {
                  setQuantities(current => ({ ...current, [id]: (current[id] ?? 0) + 1 }))
                }}
              />
            </section>
          ))}
        </div>
      </div>
      <GalleryExample>{productCardExample}</GalleryExample>
    </div>
  )
}
