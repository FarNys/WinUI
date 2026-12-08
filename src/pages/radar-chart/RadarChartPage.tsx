import { Card } from '@/components/blocks/Card'
import { RadarChart } from '@/components/patterns/RadarChart'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import {
  auditSample,
  laptopSample,
  radarChartExample,
  radarChartSources,
  serviceSample,
  skillsSample,
  type RadarChartSample,
} from './radarChartPageData'

function RadarChartCard<Point extends object>({ title, description, ...chart }: RadarChartSample<Point>) {
  return (
    <Card>
      <Card.Content className="space-y-4">
        <div className="space-y-1">
          <h2 className="typography-body-large-strong">{title}</h2>
          <p className="text-TextFillColorSecondary">{description}</p>
        </div>
        <RadarChart {...chart} label={title} />
      </Card.Content>
    </Card>
  )
}

export function RadarChartPage() {
  return (
    <div className="space-y-8">
      <GalleryHeader
        title="Radar Chart"
        description="Compare profiles across several dimensions on a shared scale."
        sources={radarChartSources}
      />
      <div className="@container">
        <div className="grid gap-4 @min-[42rem]:grid-cols-2">
          <RadarChartCard {...skillsSample} />
          <RadarChartCard {...laptopSample} />
          <RadarChartCard {...serviceSample} />
          <RadarChartCard {...auditSample} />
        </div>
      </div>
      <GalleryExample>{radarChartExample}</GalleryExample>
    </div>
  )
}
