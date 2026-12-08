import { Card } from '@/components/blocks/Card'
import { PieChart } from '@/components/patterns/PieChart'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { interactivePieChart, pieChartExample, pieChartSamples, pieChartSources } from './pieChartPageData'

export function PieChartPage() {
  return (
    <div className="space-y-8">
      <GalleryHeader
        title="Pie Chart"
        description="Show how categories contribute to a whole, with an optional total or a selectable legend."
        sources={pieChartSources}
      />
      <Card>
        <Card.Content className="space-y-4">
          <div className="space-y-1">
            <h2 className="typography-subtitle">Interactive donut · Support channels</h2>
            <p className="text-TextFillColorSecondary">Select a channel in the legend to see its request count in the center. Select it again to restore the total.</p>
          </div>
          <PieChart {...interactivePieChart} />
        </Card.Content>
      </Card>
      <div className="@container">
        <div className="grid gap-4 @min-[42rem]:grid-cols-2">
          {pieChartSamples.map(({ title, description, chart }) => (
            <Card key={title}>
              <Card.Content className="flex h-full flex-col gap-4">
                <div className="space-y-1">
                  <h2 className="typography-body-large-strong">{title}</h2>
                  <p className="text-TextFillColorSecondary">{description}</p>
                </div>
                <PieChart {...chart} className="mt-auto" />
              </Card.Content>
            </Card>
          ))}
        </div>
      </div>
      <GalleryExample>{pieChartExample}</GalleryExample>
    </div>
  )
}
