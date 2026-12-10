import type { FilterableProduct, SidebarFilterValue } from '@/components/patterns/sidebarFilterModel'
import compactKeyboard from '@/pages/product-card/assets/compact-keyboard.webp'
import deskLamp from '@/pages/product-card/assets/desk-lamp.webp'
import studioHeadphones from '@/pages/product-card/assets/studio-headphones.webp'

type CatalogProduct = FilterableProduct & {
  id: string
  name: string
  image: string
}

export const catalog = [
  { id: 'studio', name: 'Studio Headphones', category: 'Audio', brand: 'Aural', price: 129, rating: 4.8, inStock: true, image: studioHeadphones },
  { id: 'compact', name: 'Compact Keyboard', category: 'Keyboards', brand: 'Keyline', price: 79, rating: 4.6, inStock: true, image: compactKeyboard },
  { id: 'arc', name: 'Arc Desk Lamp', category: 'Lighting', brand: 'Form & Field', price: 59, rating: 4.2, inStock: false, image: deskLamp },
  { id: 'studio-renewed', name: 'Studio Headphones · Renewed', category: 'Audio', brand: 'Aural', price: 89, rating: 3.9, inStock: true, image: studioHeadphones },
  { id: 'compact-silent', name: 'Compact Keyboard · Silent', category: 'Keyboards', brand: 'Keyline', price: 99, rating: 4.4, inStock: false, image: compactKeyboard },
  { id: 'arc-outlet', name: 'Arc Desk Lamp · Outlet', category: 'Lighting', brand: 'Form & Field', price: 39, rating: 4.1, inStock: true, image: deskLamp },
] satisfies readonly CatalogProduct[]

export const priceBounds = [0, 150] as const
export const initialFilters: SidebarFilterValue = { category: [], brand: [], price: priceBounds, rating: 0, inStock: false }

export const sidebarFiltersSources = [
  { label: 'WinUI · Check boxes', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/checkbox' },
  { label: 'WinUI · Sliders', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/slider' },
  { label: 'WinUI Gallery · Filtering sample', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/ListView/ListViewPage.xaml' },
]

export const catalogFiltersExample = `import { useState } from 'react'
import { SidebarFilters } from '@/components/patterns/SidebarFilters'
import { matchesSidebarFilters } from '@/components/patterns/sidebarFilterModel'
import { catalog, initialFilters, priceBounds } from '@/pages/sidebar-filters/sidebarFiltersPageData'

export function CatalogFilters() {
  const [filters, setFilters] = useState(initialFilters)
  const results = catalog.filter((product) => matchesSidebarFilters(product, filters))

  return (
    <>
      <SidebarFilters
        products={catalog}
        groups={['category', 'brand']}
        priceBounds={priceBounds}
        value={filters}
        onChange={setFilters}
      />
      <p role="status">{results.length} products</p>
    </>
  )
}`

export const priceFiltersExample = `import { useState } from 'react'
import { SidebarFilters } from '@/components/patterns/SidebarFilters'
import { matchesSidebarFilters } from '@/components/patterns/sidebarFilterModel'
import { catalog, initialFilters, priceBounds } from '@/pages/sidebar-filters/sidebarFiltersPageData'

export function PriceAndRating() {
  const [filters, setFilters] = useState(initialFilters)
  const results = catalog.filter((product) => matchesSidebarFilters(product, filters))

  return (
    <>
      <SidebarFilters
        products={catalog}
        groups={['price', 'rating']}
        priceBounds={priceBounds}
        value={filters}
        onChange={setFilters}
      />
      <ul>{results.map((product) => <li key={product.id}>{product.name}</li>)}</ul>
    </>
  )
}`

export const drawerFiltersExample = `import { useState } from 'react'
import { Drawer } from '@/components/blocks/Drawer'
import { SidebarFilters } from '@/components/patterns/SidebarFilters'
import { matchesSidebarFilters } from '@/components/patterns/sidebarFilterModel'
import { Button } from '@/components/primitives/Button'
import { catalog, initialFilters, priceBounds } from '@/pages/sidebar-filters/sidebarFiltersPageData'

export function CatalogFilterDrawer() {
  const [applied, setApplied] = useState(initialFilters)
  const [draft, setDraft] = useState(applied)
  const count = catalog.filter((product) => matchesSidebarFilters(product, applied)).length

  return (
    <Drawer.Root onOpenChange={(open) => { if (open) setDraft(applied) }}>
      <Drawer.Trigger render={<Button />}>Filters</Drawer.Trigger>
      <p role="status">{count} products</p>
      <Drawer.Content side="right">
        <Drawer.Header title="Filter products" />
        <Drawer.Body>
          <SidebarFilters
            products={catalog}
            groups={['category', 'brand', 'price', 'rating']}
            priceBounds={priceBounds}
            value={draft}
            onChange={setDraft}
          />
        </Drawer.Body>
        <Drawer.Footer>
          <Button variant="subtle" onClick={() => setDraft(initialFilters)}>Clear all</Button>
          <Drawer.Close variant="accent" onClick={() => setApplied(draft)}>Apply filters</Drawer.Close>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer.Root>
  )
}`
