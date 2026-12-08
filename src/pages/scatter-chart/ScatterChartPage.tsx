import { Card } from '@/components/blocks/Card'
import { ScatterChart } from '@/components/patterns/ScatterChart'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import {
  environmentSample,
  scatterChartExample,
  scatterChartSamples,
  scatterChartSources,
  type ScatterChartSample,
} from './scatterChartPageData'

function ScatterChartCard({ title, description, chart }: ScatterChartSample) {
  return (
    <Card>
      <Card.Content className="flex h-full flex-col gap-4">
        <div className="space-y-1">
          <h2 className="typography-body-large-strong">{title}</h2>
          <p className="text-TextFillColorSecondary">{description}</p>
        </div>
        <ScatterChart {...chart} className="mt-auto" />
      </Card.Content>
    </Card>
  )
}

export function ScatterChartPage() {
  return (
    <div className="space-y-8">
      <GalleryHeader
        title="Scatter Chart"
        description="Plot individual observations on two numeric axes to see relationships, clusters, and outliers."
        sources={scatterChartSources}
      />
      <ScatterChartCard {...environmentSample} />
      <div className="@container">
        <div className="grid gap-4 @min-[42rem]:grid-cols-2">
          {scatterChartSamples.map((sample) => <ScatterChartCard key={sample.title} {...sample} />)}
        </div>
      </div>
      <GalleryExample notes={<p>Set <code>sizeLabel</code> and give each point a <code>size</code> to display a bubble chart.</p>}>
        {scatterChartExample}
      </GalleryExample>
    </div>
  )
}
