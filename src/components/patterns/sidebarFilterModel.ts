import type { SliderRange } from '@/components/primitives/Slider'

export type CatalogFacet = 'category' | 'brand'

export type FilterableProduct = Record<CatalogFacet, string> & {
  price: number
  rating: number
  inStock: boolean
}

export type SidebarFilterValue = Record<CatalogFacet, readonly string[]> & {
  price: SliderRange
  rating: number
  inStock: boolean
}

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 2 })

export function formatCatalogPrice(price: number) {
  return dollars.format(price)
}

export function matchesSidebarFilters(product: FilterableProduct, value: SidebarFilterValue, omitFacet?: CatalogFacet) {
  return (omitFacet === 'category' || !value.category.length || value.category.includes(product.category))
    && (omitFacet === 'brand' || !value.brand.length || value.brand.includes(product.brand))
    && product.price >= value.price[0] && product.price <= value.price[1]
    && product.rating >= value.rating
    && (!value.inStock || product.inStock)
}
