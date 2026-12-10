import { SourcesAndCitations } from '@/components/patterns/SourcesAndCitations'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { citationClaims, citationReferences, citationSources, citationsExample } from './sourcesAndCitationsPageData'

export function SourcesAndCitationsPage() {
  return (
    <div className="max-w-5xl space-y-8">
      <GalleryHeader
        title="Sources & Citations"
        description="Point readers to the evidence behind a claim. A numbered citation opens the relevant excerpt and links to the original source when a URL is available."
        sources={citationReferences}
      />

      <section aria-labelledby="citations-example" className="space-y-3">
        <h2 id="citations-example" className="typography-subtitle">An answer with citations</h2>
        <div className="max-w-3xl space-y-4 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4 forced-colors:border-SystemColorWindowTextColor sm:p-5">
          <SourcesAndCitations.Root sources={citationSources}>
            <div className="space-y-2 typography-body">
              {citationClaims.map(({ text, sourceId }) => (
                <p key={sourceId}>
                  {text}
                  <SourcesAndCitations.Citation sourceId={sourceId} />
                </p>
              ))}
            </div>
            <SourcesAndCitations.List />
          </SourcesAndCitations.Root>
        </div>
        <GalleryExample>{citationsExample}</GalleryExample>
      </section>
    </div>
  )
}
