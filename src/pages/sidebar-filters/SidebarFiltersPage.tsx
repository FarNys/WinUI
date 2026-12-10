import { motion, useReducedMotion } from 'motion/react'
import { useRef, useState, type ReactNode } from 'react'
import { Drawer } from '@/components/blocks/Drawer'
import { DismissIcon } from '@/components/icons/DismissIcon'
import { SearchIcon } from '@/components/icons/SearchIcon'
import { StarIcon } from '@/components/icons/StarIcon'
import { formatCatalogPrice, matchesSidebarFilters, type SidebarFilterValue } from '@/components/patterns/sidebarFilterModel'
import { SidebarFilters, type SidebarFiltersProps } from '@/components/patterns/SidebarFilters'
import { Button } from '@/components/primitives/Button'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { catalog, catalogFiltersExample, drawerFiltersExample, initialFilters, priceBounds, priceFiltersExample, sidebarFiltersSources } from './sidebarFiltersPageData'

type Product = typeof catalog[number]

function getAppliedFilters(value: SidebarFilterValue) {
  const chips = (['category', 'brand'] as const).flatMap((facet) => value[facet].map((option) => ({
    id: `${facet}-${option}`,
    label: option,
    reset: { ...value, [facet]: value[facet].filter((selected) => selected !== option) },
  })))

  if (value.price[0] !== priceBounds[0] || value.price[1] !== priceBounds[1]) {
    chips.push({ id: 'price', label: `${formatCatalogPrice(value.price[0])}–${formatCatalogPrice(value.price[1])}`, reset: { ...value, price: priceBounds } })
  }
  if (value.rating) chips.push({ id: 'rating', label: `${value.rating.toFixed(1)}+ stars`, reset: { ...value, rating: 0 } })
  if (value.inStock) chips.push({ id: 'stock', label: 'In stock', reset: { ...value, inStock: false } })
  return chips
}

function ProductSummary({ product, layout }: { product: Product; layout: 'grid' | 'list' }) {
  return (
    <>
      <div className="min-w-0 flex-1">
        <h4 className="typography-body-strong wrap-anywhere">{product.name}</h4>
        <p className="typography-caption text-TextFillColorSecondary">{product.brand} · {product.category}</p>
        {!product.inStock && <p className="typography-caption text-TextFillColorSecondary">Out of stock</p>}
      </div>
      <div className={layout === 'grid' ? 'flex flex-wrap items-baseline justify-between gap-2' : 'flex shrink-0 flex-col items-end'}>
        <span className="typography-body-strong tabular-nums">{formatCatalogPrice(product.price)}</span>
        <span className="inline-flex items-center gap-1 typography-caption tabular-nums text-TextFillColorSecondary">
          <StarIcon filled className="size-4 text-SystemFillColorCaution" />{product.rating.toFixed(1)}
          <span className="sr-only"> out of 5 stars</span>
        </span>
      </div>
    </>
  )
}

function CatalogResults({ value, onChange, layout, actions }: {
  value: SidebarFilterValue
  onChange: (value: SidebarFilterValue) => void
  layout: 'grid' | 'list'
  actions?: ReactNode
}) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const reduceMotion = useReducedMotion()
  const products = catalog.filter((product) => matchesSidebarFilters(product, value))
  const chips = getAppliedFilters(value)

  function resetTo(next: SidebarFilterValue) {
    onChange(next)
    headingRef.current?.focus({ preventScroll: true })
  }

  return (
    <div className="@container min-w-0 space-y-4 p-4 @min-[32rem]:px-6 @min-[32rem]:py-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 ref={headingRef} tabIndex={-1} className="rounded-sm typography-subtitle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">Desk essentials</h3>
          <p role="status" className="typography-caption tabular-nums text-TextFillColorSecondary">
            {products.length} of {catalog.length} products
          </p>
        </div>
        {actions}
      </div>
      {chips.length > 0 && (
        <ul aria-label="Applied filters" className="flex flex-wrap gap-2">
          {chips.map(({ id, label, reset }) => (
            <li key={id}>
              <Button size="xsmall" className="rounded-full" endIcon={<DismissIcon />} aria-label={`Remove ${label} filter`} onClick={() => resetTo(reset)}>
                {label}
              </Button>
            </li>
          ))}
        </ul>
      )}
      {products.length ? (
        <ul className={layout === 'grid'
          ? 'grid gap-3 @min-[19rem]:grid-cols-2 @min-[32rem]:grid-cols-3'
          : 'divide-y divide-DividerStrokeColorDefault rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault'}>
          {products.map((product) => (
            <motion.li
              key={product.id}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ type: 'tween', duration: 0.083, ease: 'linear' }}
              className={layout === 'grid'
                ? 'flex min-w-0 flex-col overflow-clip rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault'
                : 'flex min-w-0 items-center gap-3 px-3 py-2'}
            >
              {layout === 'grid' ? (
                <>
                  <img src={product.image} alt="" className="aspect-[4/3] w-full bg-SubtleFillColorSecondary object-cover" />
                  <div className="flex flex-1 flex-col gap-3 p-3">
                    <ProductSummary product={product} layout={layout} />
                  </div>
                </>
              ) : (
                <>
                  <img src={product.image} alt="" className="size-10 shrink-0 rounded-sm object-cover" />
                  <ProductSummary product={product} layout={layout} />
                </>
              )}
            </motion.li>
          ))}
        </ul>
      ) : (
        <div className="grid min-h-44 place-content-center justify-items-center gap-2 rounded-lg border border-dashed border-CardStrokeColorDefault p-4 text-center">
          <SearchIcon className="size-6 text-TextFillColorSecondary" />
          <p className="typography-body-strong">No products match your filters</p>
          <Button onClick={() => resetTo(initialFilters)}>Clear filters</Button>
        </div>
      )}
    </div>
  )
}

const previewSurface = 'min-w-0 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorSecondary'

function SidebarPreview({ groups, layout }: { groups: SidebarFiltersProps['groups']; layout: 'grid' | 'list' }) {
  const [value, setValue] = useState(initialFilters)

  return (
    <div className={`${previewSurface} grid @min-[38rem]:grid-cols-[14rem_minmax(0,1fr)] @min-[52rem]:grid-cols-[15rem_minmax(0,1fr)]`}>
      <aside aria-label="Product filters" className="min-w-0 border-b border-DividerStrokeColorDefault px-3 py-4 @min-[38rem]:border-e @min-[38rem]:border-b-0">
        <div className="mb-2 flex items-center justify-between gap-2 px-2">
          <p className="typography-body-strong">Filters</p>
          <Button
            variant="subtle"
            size="small"
            className="aria-disabled:text-TextFillColorDisabled"
            aria-disabled={getAppliedFilters(value).length === 0}
            onClick={() => setValue(initialFilters)}
          >
            Clear all
          </Button>
        </div>
        <SidebarFilters products={catalog} groups={groups} priceBounds={priceBounds} value={value} onChange={setValue} />
      </aside>
      <CatalogResults value={value} onChange={setValue} layout={layout} />
    </div>
  )
}

function DrawerPreview() {
  const [applied, setApplied] = useState(initialFilters)
  const [draft, setDraft] = useState(applied)
  const activeCount = getAppliedFilters(applied).length
  const draftCount = catalog.filter((product) => matchesSidebarFilters(product, draft)).length

  return (
    <div className={previewSurface}>
      <Drawer.Root onOpenChange={(open) => { if (open) setDraft(applied) }}>
        <CatalogResults value={applied} onChange={setApplied} layout="list" actions={
          <Drawer.Trigger render={<Button />}>
            {activeCount ? `Filters (${activeCount})` : 'Filters'}
          </Drawer.Trigger>
        } />
        <Drawer.Content side="right" size="small">
          <Drawer.Header title="Filter products" closeLabel="Close product filters" />
          <Drawer.Body aria-label="Product filters" contentClassName="px-4">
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
            <Drawer.Close variant="accent" onClick={() => setApplied(draft)}>
              Show {draftCount} {draftCount === 1 ? 'product' : 'products'}
            </Drawer.Close>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer.Root>
    </div>
  )
}

export function SidebarFiltersPage() {
  return (
    <div className="@container space-y-9">
      <GalleryHeader
        title="Sidebar Filters"
        description="Help shoppers narrow a product catalog by category, brand, price, rating, or availability."
        sources={sidebarFiltersSources}
      />
      <section aria-labelledby="catalog-filters" className="space-y-3">
        <h2 id="catalog-filters" className="typography-subtitle">Category and brand</h2>
        <SidebarPreview groups={['category', 'brand']} layout="grid" />
        <GalleryExample>{catalogFiltersExample}</GalleryExample>
      </section>
      <section aria-labelledby="price-filters" className="space-y-3">
        <h2 id="price-filters" className="typography-subtitle">Price and rating</h2>
        <SidebarPreview groups={['price', 'rating']} layout="list" />
        <GalleryExample>{priceFiltersExample}</GalleryExample>
      </section>
      <section aria-labelledby="drawer-filters" className="space-y-3">
        <h2 id="drawer-filters" className="typography-subtitle">Filter drawer</h2>
        <DrawerPreview />
        <GalleryExample>{drawerFiltersExample}</GalleryExample>
      </section>
    </div>
  )
}
