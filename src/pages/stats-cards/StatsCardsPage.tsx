import { cn } from 'cn'
import { StatsCard, type StatsCardProps } from '@/components/patterns/StatsCard'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { statsCardExample, statsSamples } from './statsCardsPageData'

type StatsExample = {
  id: string
  title: string
  context: string
  cards: readonly StatsCardProps[]
  grouped?: boolean
  stackOnMobile?: boolean
}

function StatsExamples({ id, title, context, cards, grouped, stackOnMobile }: StatsExample) {
  return (
    <section aria-labelledby={id} className="space-y-3">
      <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h2 id={id} className="typography-subtitle">{title}</h2>
        <p className="typography-caption text-TextFillColorSecondary">{context}</p>
      </header>
      <ul className={cn(
        'grid @3xl:grid-cols-4',
        stackOnMobile ? '@md:grid-cols-2' : '@xs:grid-cols-2',
        grouped ? 'gap-px overflow-clip rounded-lg border border-CardStrokeColorDefault bg-DividerStrokeColorDefault' : 'gap-3 @md:gap-4',
      )}>
        {cards.map((card) => (
          <li key={card.label} className={cn('min-w-0', grouped && 'bg-SolidBackgroundFillColorBase')}>
            <StatsCard {...card} className={cn('h-full', grouped && 'rounded-none border-0 bg-transparent')} />
          </li>
        ))}
      </ul>
    </section>
  )
}

const examples: StatsExample[] = [
  {
    id: 'stats-simple', title: 'Overview', context: 'This week', grouped: true,
    cards: statsSamples.map(({ label, value }) => ({ label, value })),
  },
  {
    id: 'stats-icon', title: 'With icons', context: 'This week',
    cards: statsSamples.map(({ label, value, icon: Icon }) => ({ label, value, variant: 'icon', icon: <Icon /> })),
  },
  {
    id: 'stats-comparison', title: 'Period comparison', context: 'This week vs. last week',
    cards: statsSamples.map(({ label, value, change }) => ({ label, value, variant: 'comparison', change })),
  },
  {
    id: 'stats-progress', title: 'Goal progress', context: 'Weekly targets',
    cards: statsSamples.map(({ label, value, progress }) => ({ label, value, variant: 'progress', progress })),
  },
  {
    id: 'stats-chart', title: 'With charts', context: 'Weekly history and goal attainment', stackOnMobile: true,
    cards: statsSamples.map(({ label, value, chart }) => ({ label, value, variant: 'chart', chart })),
  },
]

export function StatsCardsPage() {
  return (
    <div className="@container space-y-8">
      <GalleryHeader title="Stats Cards" description="Five ways to show the same weekly metrics, from a quick overview to charts for trends and goals." />
      {examples.map((example) => <StatsExamples key={example.id} {...example} />)}
      <GalleryExample>{statsCardExample}</GalleryExample>
    </div>
  )
}
