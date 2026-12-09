import { useEffect, useRef } from 'react'
import { useSearchParams } from 'react-router'
import { CategoryCard } from '@/components/patterns/CategoryCard'
import { ProductCard } from '@/components/patterns/ProductCard'
import { HyperlinkButton } from '@/components/primitives/HyperlinkButton'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { categoryCardExample, categoryCardSamples, categoryCardSources } from './categoryCardPageData'

const layouts = [
  { variant: 'image', title: 'Image cards' },
  { variant: 'tile', title: 'Icon tiles' },
  { variant: 'compact', title: 'Compact rows' },
] as const

export function CategoryCardPage() {
  const [searchParams] = useSearchParams()
  const category = categoryCardSamples.find(({ id }) => id === searchParams.get('category'))
  const previousCategory = useRef(category)
  const pageHeader = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (previousCategory.current !== category) {
      previousCategory.current = category
      pageHeader.current?.focus()
    }
  }, [category])

  return (
    <div className="space-y-8">
      <div ref={pageHeader} tabIndex={-1} className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-FocusStrokeColorOuter">
        <GalleryHeader
          title={category?.title ?? 'CategoryCard'}
          description={category?.description ?? 'Give shoppers a clear entry point to each product category.'}
          sources={category ? undefined : categoryCardSources}
        />
      </div>
      {category ? (
        <div className="max-w-sm space-y-3">
          <HyperlinkButton to="/patterns/category-card" className="px-0">Back to category examples</HyperlinkButton>
          <ProductCard {...category.product} variant="standard" />
        </div>
      ) : (
        <>
          {layouts.map(({ variant, title }) => (
            <section key={variant} aria-labelledby={`category-card-${variant}`} className="space-y-3">
              <h2 id={`category-card-${variant}`} className="typography-subtitle">{title}</h2>
              <ul className={variant === 'compact'
                ? 'grid max-w-md gap-2'
                : 'grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-4'}
              >
                {categoryCardSamples.map(({ id, title, description, Icon, product }) => {
                  const to = { search: `?category=${id}` }

                  return (
                    <li key={id} className="min-w-0">
                      {variant === 'image' ? (
                        <CategoryCard variant={variant} to={to} title={title} description={description} image={product.image.src} />
                      ) : (
                        <CategoryCard
                          variant={variant}
                          to={to}
                          title={title}
                          description={variant === 'tile' ? description : undefined}
                          icon={<Icon />}
                        />
                      )}
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
          <GalleryExample>{categoryCardExample}</GalleryExample>
        </>
      )}
    </div>
  )
}
