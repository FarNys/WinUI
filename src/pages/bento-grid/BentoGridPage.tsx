import alpineCover from '@/assets/media/alpine-still.webp'
import { Card } from '@/components/blocks/Card'
import { CalendarIcon } from '@/components/icons/CalendarIcon'
import { BentoGrid } from '@/components/patterns/BentoGrid'
import { HyperlinkButton } from '@/components/primitives/HyperlinkButton'
import { ProgressBar } from '@/components/primitives/ProgressBar'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { bentoGridExample, bentoGridSources, galleryTiles, tripStops, weeklyActivity } from './bentoGridPageData'

const completedTasks = weeklyActivity.reduce((sum, { completed }) => sum + completed, 0)
const chartMaximum = Math.max(...weeklyActivity.map(({ completed }) => completed))

function ProjectOverview() {
  return (
    <BentoGrid columns={3}>
      <BentoGrid.Tile wide tall className="flex flex-col">
        <Card.Title as="h3">Weekly activity</Card.Title>
        <Card.Content className="flex flex-1 flex-col justify-between gap-4">
          <div>
            <p className="typography-title-large tabular-nums">{completedTasks}</p>
            <p className="text-TextFillColorSecondary">Tasks completed this week</p>
          </div>
          <ul role="list" aria-label="Tasks completed by day" className="grid grid-cols-5 gap-2">
            {weeklyActivity.map(({ day, shortDay, completed }) => (
              <li key={day} className="min-w-0 text-center typography-caption tabular-nums">
                <span className="sr-only">{day}, {completed} completed</span>
                <div aria-hidden="true" className="flex h-24 flex-col items-center justify-end gap-1">
                  <span>{completed}</span>
                  <span
                    className="w-3/4 max-w-12 rounded-t-sm bg-AccentFillColorDefault forced-colors:bg-SystemColorHighlightColor"
                    style={{ height: `${completed / chartMaximum * 72}px` }}
                  />
                </div>
                <span aria-hidden="true" className="mt-1 block text-TextFillColorSecondary">{shortDay}</span>
              </li>
            ))}
          </ul>
        </Card.Content>
      </BentoGrid.Tile>
      <BentoGrid.Tile>
        <Card.Title as="h3">Sprint progress</Card.Title>
        <Card.Content className="space-y-2">
          <p className="typography-title tabular-nums">75%</p>
          <ProgressBar value={75} aria-label="Sprint progress" />
          <p className="text-TextFillColorSecondary">9 of 12 sprint tasks complete</p>
        </Card.Content>
      </BentoGrid.Tile>
      <BentoGrid.Tile>
        <Card.Title as="h3">Next milestone</Card.Title>
        <Card.Content className="flex items-center gap-3">
          <CalendarIcon className="shrink-0 text-AccentTextFillColorPrimary" />
          <div>
            <p className="typography-body-strong">Design review</p>
            <p className="text-TextFillColorSecondary">Friday at 10:00 AM</p>
          </div>
        </Card.Content>
      </BentoGrid.Tile>
    </BentoGrid>
  )
}

function ComponentGuide() {
  return (
    <BentoGrid columns={4}>
      {galleryTiles.map(({ title, description, link, to, icon: Icon, wide }) => (
        <BentoGrid.Tile key={title} wide={wide} className="flex flex-col">
          <Card.Title as="h3" className="flex items-center gap-2">
            <Icon className="size-5 shrink-0 text-AccentTextFillColorPrimary" />
            {title}
          </Card.Title>
          <Card.Content className="flex flex-1 flex-col justify-between gap-2">
            <p className="text-TextFillColorSecondary">{description}</p>
            <HyperlinkButton to={to} size="small" className="self-start px-0 text-start">
              {link}
            </HyperlinkButton>
          </Card.Content>
        </BentoGrid.Tile>
      ))}
    </BentoGrid>
  )
}

function TripPlanner() {
  return (
    <BentoGrid columns={3}>
      <BentoGrid.Tile wide>
        <img src={alpineCover} alt="A snow-covered peak reflected in an alpine lake at dusk" className="h-44 w-full rounded-t-[calc(var(--radius-lg)-1px)] object-cover" />
        <Card.Title as="h3" className="typography-subtitle">An alpine day trip</Card.Title>
        <Card.Content className="text-TextFillColorSecondary">
          Follow the lakeshore trail to a quiet lunch spot above the water.
        </Card.Content>
      </BentoGrid.Tile>
      <BentoGrid.Tile>
        <Card.Title as="h3">Itinerary</Card.Title>
        <Card.Content>
          <ol role="list" className="divide-y divide-CardStrokeColorDefault">
            {tripStops.map(({ time, label }) => (
              <li key={time} className="flex gap-3 py-3 first:pt-0 last:pb-0">
                <time dateTime={time} className="shrink-0 typography-body-strong tabular-nums text-AccentTextFillColorPrimary">{time}</time>
                <span>{label}</span>
              </li>
            ))}
          </ol>
        </Card.Content>
      </BentoGrid.Tile>
      <BentoGrid.Tile>
        <Card.Title as="h3">Trail distance</Card.Title>
        <Card.Content>
          <p className="typography-title tabular-nums">6.4 km</p>
          <p className="text-TextFillColorSecondary">Round trip</p>
        </Card.Content>
      </BentoGrid.Tile>
      <BentoGrid.Tile wide>
        <Card.Title as="h3">What to pack</Card.Title>
        <Card.Content>
          <ul className="flex flex-wrap gap-2" role="list">
            {['Water', 'Rain shell', 'Lunch', 'Offline map'].map((item) => (
              <li key={item} className="rounded-sm bg-SubtleFillColorSecondary px-2 py-1 typography-caption">
                {item}
              </li>
            ))}
          </ul>
        </Card.Content>
      </BentoGrid.Tile>
    </BentoGrid>
  )
}

export function BentoGridPage() {
  return (
    <div className="space-y-12">
      <GalleryHeader
        title="BentoGrid"
        description="Arrange cards of different sizes in a responsive grid. Give the main card more space while keeping supporting details nearby."
        sources={bentoGridSources}
      />
      <section aria-labelledby="bento-project-title" className="space-y-3">
        <h2 id="bento-project-title" className="typography-subtitle">Project overview</h2>
        <ProjectOverview />
      </section>
      <section aria-labelledby="bento-components-title" className="space-y-3">
        <h2 id="bento-components-title" className="typography-subtitle">Component guide</h2>
        <ComponentGuide />
      </section>
      <section aria-labelledby="bento-trip-title" className="space-y-3">
        <h2 id="bento-trip-title" className="typography-subtitle">Trip planner</h2>
        <TripPlanner />
      </section>
      <GalleryExample notes="Use wide to span two columns and tall to span two rows on wide layouts. Tiles stack in reading order when space is limited.">
        {bentoGridExample}
      </GalleryExample>
    </div>
  )
}
