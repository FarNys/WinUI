import { useId, useState, type ReactNode } from 'react'
import { Accordion } from '@/components/blocks/Accordion'
import { StarIcon } from '@/components/icons/StarIcon'
import { formatCatalogPrice, matchesSidebarFilters, type CatalogFacet, type FilterableProduct, type SidebarFilterValue } from '@/components/patterns/sidebarFilterModel'
import { Checkbox } from '@/components/primitives/Checkbox'
import { RadioButton } from '@/components/primitives/RadioButton'
import { ScrollView } from '@/components/primitives/ScrollView'
import { Slider, type SliderRange } from '@/components/primitives/Slider'
import { TextBox } from '@/components/primitives/TextBox'
import { ToggleSwitch } from '@/components/primitives/ToggleSwitch'

type FilterGroupName = CatalogFacet | 'price' | 'rating'

export type SidebarFiltersProps = {
  products: readonly FilterableProduct[]
  groups: readonly FilterGroupName[]
  priceBounds: SliderRange
  value: SidebarFilterValue
  onChange: (value: SidebarFilterValue) => void
}

const headings = { category: 'Category', brand: 'Brand', price: 'Price range', rating: 'Customer rating' }

function CatalogOptions({ facet, products, value, onChange }: Pick<SidebarFiltersProps, 'products' | 'value' | 'onChange'> & {
  facet: CatalogFacet
}) {
  const [query, setQuery] = useState('')
  const countId = useId()
  const searchTerm = query.trim().toLowerCase()
  const options = [...new Set(products.map((product) => product[facet]))].sort()
  const filteredOptions = options.filter((option) => option.toLowerCase().includes(searchTerm))
  const eligible = products.filter((product) => matchesSidebarFilters(product, value, facet))
  const selected = value[facet]

  const choices = filteredOptions.map((option, index) => (
    <div key={option} className="flex items-center justify-between gap-2">
      <Checkbox
        size="small"
        className="min-w-0 flex-1"
        aria-describedby={`${countId}-${index}`}
        checked={selected.includes(option)}
        onCheckedChange={(checked) => onChange({
          ...value,
          [facet]: checked === true ? [...selected, option] : selected.filter((item) => item !== option),
        })}
      >
        {option}
      </Checkbox>
      <span id={`${countId}-${index}`} className="typography-caption tabular-nums text-TextFillColorSecondary">
        {eligible.filter((product) => product[facet] === option).length}
        <span className="sr-only"> matching products</span>
      </span>
    </div>
  ))

  return (
    <div className="space-y-2">
      {facet === 'brand' && (
        <TextBox
          aria-label="Search brands"
          clearLabel="Clear brand search"
          className="w-full"
          placeholder="Search brands"
          size="medium"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
        />
      )}
      {!choices.length ? (
        <p role="status" className="typography-caption text-TextFillColorSecondary">No matching {facet === 'brand' ? 'brands' : 'categories'}</p>
      ) : choices.length > 6 ? (
        <ScrollView orientation="vertical" aria-label={`${headings[facet]} options`} className="max-h-44" contentClassName="pe-3">
          {choices}
        </ScrollView>
      ) : choices}
    </div>
  )
}

function PriceRange({ bounds, value, onChange }: {
  bounds: SliderRange
  value: SliderRange
  onChange: (value: SliderRange) => void
}) {
  return (
    <div>
      <div aria-hidden="true" className="flex justify-between gap-2 typography-caption tabular-nums text-TextFillColorSecondary">
        <span className="rounded-sm border border-CardStrokeColorDefault px-2 py-1">{formatCatalogPrice(value[0])}</span>
        <span className="rounded-sm border border-CardStrokeColorDefault px-2 py-1">{formatCatalogPrice(value[1])}</span>
      </div>
      <Slider
        className="mt-1 w-full"
        min={bounds[0]}
        max={bounds[1]}
        thumbLabels={['Minimum price', 'Maximum price']}
        getAriaValueText={(_, price) => formatCatalogPrice(price)}
        value={value}
        onValueChange={onChange}
      />
    </div>
  )
}

function RatingOptions({ value, onChange }: { value: number; onChange: (value: number) => void }) {
  const name = useId()

  return (
    <div role="radiogroup" aria-label="Minimum customer rating">
      {[0, 4, 4.5].map((rating) => (
        <RadioButton
          key={rating}
          size="small"
          className="flex"
          name={name}
          checked={value === rating}
          onChange={() => onChange(rating)}
        >
          {rating === 0 ? 'Any rating' : (
            <span className="inline-flex items-center gap-1">
              <StarIcon filled className="size-4 text-SystemFillColorCaution" />
              {rating.toFixed(1)} stars & up
            </span>
          )}
        </RadioButton>
      ))}
    </div>
  )
}

function FilterGroup({ group, children }: { group: FilterGroupName; children: ReactNode }) {
  return (
    <Accordion.Item value={group} className="rounded-none border-0 border-b border-DividerStrokeColorDefault bg-transparent">
      <Accordion.Header>
        <Accordion.Trigger className="px-2 font-semibold">{headings[group]}</Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Panel className="[&>div>div]:rounded-none [&>div>div]:border-0 [&>div>div]:bg-transparent [&>div>div]:px-2 [&>div>div]:pt-1">
        {children}
      </Accordion.Panel>
    </Accordion.Item>
  )
}

export function SidebarFilters({ products, groups, priceBounds, value, onChange }: SidebarFiltersProps) {
  return (
    <div>
      <Accordion.Root className="gap-0" size="medium" multiple defaultValue={[...groups]}>
        {groups.map((group) => (
          <FilterGroup key={group} group={group}>
            {group === 'price' && <PriceRange bounds={priceBounds} value={value.price} onChange={(price) => onChange({ ...value, price })} />}
            {group === 'rating' && <RatingOptions value={value.rating} onChange={(rating) => onChange({ ...value, rating })} />}
            {(group === 'category' || group === 'brand') && (
              <CatalogOptions facet={group} products={products} value={value} onChange={onChange} />
            )}
          </FilterGroup>
        ))}
      </Accordion.Root>
      <ToggleSwitch
        size="small"
        className="mx-2 mt-3"
        checked={value.inStock}
        onCheckedChange={(inStock) => onChange({ ...value, inStock })}
        onLabel={null}
        offLabel={null}
      >
        In stock only
      </ToggleSwitch>
    </div>
  )
}
