import { BarChart } from '@/components/patterns/BarChart'
import { Card } from '@/components/blocks/Card'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { barChartExample, barChartSamples, barChartSources } from './barChartPageData'

export function BarChartPage() {
  return (
    <div className="space-y-8">
      <GalleryHeader
        title="Bar Chart"
        description="Compare values across categories with single, grouped, stacked, and horizontal bars."
        sources={barChartSources}
      />
      <div className="@container">
        <div className="grid gap-4 @min-[42rem]:grid-cols-2">
          {barChartSamples.map(({ description, chart }) => (
            <Card key={chart.label}>
              <Card.Content className="flex h-full flex-col gap-4">
                <div className="space-y-1">
                  <h2 className="typography-body-large-strong">{chart.label}</h2>
                  <p className="text-TextFillColorSecondary">{description}</p>
                </div>
                <BarChart {...chart} className="mt-auto" />
                <GalleryExample>{barChartExample(chart)}</GalleryExample>
              </Card.Content>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
