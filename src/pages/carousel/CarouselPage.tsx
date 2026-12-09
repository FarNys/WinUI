import { Carousel, type CarouselProps } from '@/components/patterns/Carousel'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { carouselExample, carouselSamples, carouselSources, templateCollections } from './carouselPageData'

function CarouselSample({ description, ...carousel }: CarouselProps & { description: string }) {
  return (
    <div className="min-w-0 space-y-3">
      <div>
        <h2 className="typography-subtitle">{carousel.label}</h2>
        <p className="mt-1 typography-body text-TextFillColorSecondary">{description}</p>
      </div>
      <Carousel {...carousel} />
    </div>
  )
}

export function CarouselPage() {
  const [featured, ...alternatives] = carouselSamples

  return (
    <div className="max-w-5xl space-y-8">
      <GalleryHeader
        title="Carousel"
        description="Browse images or sets of cards with arrows, touch gestures, and direct slide selection. Image examples can also advance automatically."
        sources={carouselSources}
      />
      <CarouselSample {...featured} />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,21rem),1fr))] gap-6">
        {alternatives.map((sample) => <CarouselSample key={sample.variant} {...sample} />)}
      </div>
      <CarouselSample
        variant="cards"
        label="Card collection"
        description="Browse a page of related templates at a time."
        slides={templateCollections.map(({ id, title, cards }) => ({
          id,
          title,
          content: (
            <ul className="grid grid-cols-2 gap-2 p-2 sm:gap-3 sm:p-3">
              {cards.map(({ title: cardTitle, description, icon: Icon }) => (
                <li key={cardTitle} className="min-w-0 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-3 sm:p-4">
                  <span className="mb-3 inline-flex size-9 items-center justify-center rounded-md bg-AccentFillColorDefault/10 text-AccentTextFillColorPrimary">
                    <Icon className="size-5" />
                  </span>
                  <h3 className="typography-body-strong wrap-anywhere">{cardTitle}</h3>
                  <p className="mt-1 typography-body text-TextFillColorSecondary wrap-anywhere">{description}</p>
                </li>
              ))}
            </ul>
          ),
        }))}
      />
      <GalleryExample>{carouselExample}</GalleryExample>
    </div>
  )
}
