import { StatsCard, type StatsCardProps } from '@/components/patterns/StatsCard'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { statsCardExample, statsSamples } from './statsCardsPageData'

function StatsExamples({ id, title, cards }: { id: string; title: string; cards: readonly StatsCardProps[] }) {
  return (
    <section aria-labelledby={id} className="space-y-3">
      <h2 id={id} className="typography-subtitle">{title}</h2>
      <ul className="grid gap-3 @md:grid-cols-2 @3xl:grid-cols-4">
        {cards.map((card) => (
          <li key={card.label} className="min-w-0">
            <StatsCard {...card} className="h-full" />
          </li>
        ))}
      </ul>
    </section>
  )
}

const examples: { id: string; title: string; cards: StatsCardProps[] }[] = [
  { id: 'stats-simple', title: 'Simple', cards: statsSamples.map(({ label, value }) => ({ label, value })) },
  {
    id: 'stats-icon', title: 'With icons',
    cards: statsSamples.map(({ label, value, icon: Icon }) => ({ label, value, variant: 'icon', icon: <Icon /> })),
  },
  {
    id: 'stats-comparison', title: 'Period comparison',
    cards: statsSamples.map(({ label, value, change }) => ({ label, value, variant: 'comparison', change })),
  },
  {
    id: 'stats-progress', title: 'Goal progress',
    cards: statsSamples.map(({ label, value, progress }) => ({ label, value, variant: 'progress', progress })),
  },
  {
    id: 'stats-chart', title: 'With charts',
    cards: statsSamples.map(({ label, value, chart }) => ({ label, value, variant: 'chart', chart })),
  },
]

export function StatsCardsPage() {
  return (
    <div className="@container space-y-8">
      <GalleryHeader title="Stats Cards" description="Summarize key metrics, compare with a previous period, track a goal, or show a recent trend." />
      {examples.map((example) => <StatsExamples key={example.id} {...example} />)}
      <GalleryExample>{statsCardExample}</GalleryExample>
    </div>
  )
}
