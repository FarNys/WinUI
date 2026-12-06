import { GalleryHeader } from '@/pages/GalleryHeader'
import { Card } from '@/components/blocks/Card'
import { CodeExample } from '@/pages/CodeExample'
import { cardExample, cardSources, weeklyVisits } from './cardPageData'


export function CardPage() {
  return (
    <div className="space-y-10">
      <GalleryHeader
        title="Card"
        description={<>Group related content under a title. Set <code>padding="none"</code> on <code>Card.Content</code> to let media reach the card edges.</>}
        sources={cardSources}
      />

      <section aria-labelledby="card-examples">
        <h2 id="card-examples" className="mb-4 typography-subtitle">Content padding</h2>
        <div className="grid items-start gap-4 sm:grid-cols-2">
          <div className="min-w-0 space-y-2">
            <p className="typography-caption text-TextFillColorSecondary">Default padding</p>
            <Card>
              <Card.Title as="h3">Storage</Card.Title>
              <Card.Content>32 GB of 128 GB used.</Card.Content>
            </Card>
          </div>

          <div className="min-w-0 space-y-2">
            <p className="typography-caption text-TextFillColorSecondary">No content padding</p>
            <Card>
              <Card.Title as="h3">Weekly visits</Card.Title>
              <Card.Content padding="none" className="overflow-hidden rounded-b-[inherit]">
                <div
                  role="img"
                  aria-label={`Visits from Monday to Sunday: ${weeklyVisits.join(', ')}`}
                  className="grid h-28 grid-cols-7 items-end gap-1 bg-CardBackgroundFillColorSecondary"
                >
                  {weeklyVisits.map((visits) => (
                    <span
                      key={visits}
                      className="rounded-t-sm bg-AccentFillColorDefault forced-colors:bg-SystemColorHighlightColor"
                      style={{ height: `${visits}%` }}
                    />
                  ))}
                </div>
              </Card.Content>
            </Card>
          </div>
        </div>
      </section>

      <section aria-labelledby="card-code">
        <h2 id="card-code" className="mb-4 typography-subtitle">React example</h2>
        <CodeExample>{cardExample}</CodeExample>
      </section>
    </div>
  )
}
