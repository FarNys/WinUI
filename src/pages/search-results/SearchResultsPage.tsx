import { SearchResults } from '@/components/patterns/SearchResults'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import {
  gallerySearchIndex,
  searchResultsExample,
  searchResultsSamples,
  searchResultsSources,
} from './searchResultsPageData'

export function SearchResultsPage() {
  return (
    <div className="@container space-y-8">
      <GalleryHeader
        title="Search Results"
        description="Search across content types, narrow the results, and recover from a misspelled query."
        sources={searchResultsSources}
      />
      <div className="grid grid-cols-1 items-start gap-x-4 gap-y-6 @min-[44rem]:grid-cols-2">
        {searchResultsSamples.map(({ title, ...sample }) => (
          <section key={title} className="min-w-0 space-y-3 first:col-span-full">
            <h2 className="typography-subtitle">{title}</h2>
            <SearchResults {...sample} groups={gallerySearchIndex} />
          </section>
        ))}
      </div>
      <GalleryExample>{searchResultsExample}</GalleryExample>
    </div>
  )
}
