import { Card } from '@/components/blocks/Card'
import { AreaChart } from '@/components/patterns/AreaChart'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import {
  areaChartExample,
  areaChartSources,
  capacitySample,
  downloadsSample,
  sessionsSample,
  storageSample,
  type AreaChartSample,
} from './areaChartPageData'

function AreaChartCard<Point extends object>({ title, description, ...chart }: AreaChartSample<Point>) {
  return (
    <Card>
      <Card.Content className="flex h-full flex-col gap-4">
        <div className="space-y-1">
          <h2 className="typography-body-large-strong">{title}</h2>
          <p className="text-TextFillColorSecondary">{description}</p>
        </div>
        <AreaChart {...chart} label={title} className="mt-auto" />
      </Card.Content>
    </Card>
  )
}

export function AreaChartPage() {
  return (
    <div className="space-y-8">
      <GalleryHeader
        title="Area Chart"
        description="Show how quantities change over time, compare trends, or show how categories add up to a total."
        sources={areaChartSources}
      />
      <div className="@container">
        <div className="grid gap-4 @min-[42rem]:grid-cols-2">
          <AreaChartCard {...downloadsSample} />
          <AreaChartCard {...sessionsSample} />
          <AreaChartCard {...storageSample} />
          <AreaChartCard {...capacitySample} />
        </div>
      </div>
      <GalleryExample summary="React example · Stacked area">
        {areaChartExample}
      </GalleryExample>
    </div>
  )
}
