import { useState, type ReactNode } from 'react'
import { Card } from '@/components/blocks/Card'
import { HeatMapChart } from '@/components/patterns/HeatMapChart'
import { Button } from '@/components/primitives/Button'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import {
  buildSample,
  heatMapChartExample,
  heatMapChartSources,
  retentionSample,
  salesSample,
  trafficSample,
  trafficWeeks,
  type HeatMapSample,
} from './heatMapChartPageData'

function HeatMapCard({ title, description, label = title, actions, ...chart }: HeatMapSample & {
  label?: string
  actions?: ReactNode
}) {
  return (
    <Card>
      <Card.Content className="space-y-4">
        <div className="space-y-1">
          <h2 className="typography-body-large-strong">{title}</h2>
          <p className="text-TextFillColorSecondary">{description}</p>
        </div>
        <HeatMapChart {...chart} label={label} />
        {actions}
      </Card.Content>
    </Card>
  )
}

export function HeatMapChartPage() {
  const [week, setWeek] = useState<(typeof trafficWeeks)[number]>(trafficWeeks[0])

  return (
    <div className="space-y-8">
      <GalleryHeader
        title="HeatMap Chart"
        description="Use color intensity to compare values across two dimensions and spot clusters or gaps."
        sources={heatMapChartSources}
      />
      <div className="@container">
        <div className="grid gap-4 @min-[48rem]:grid-cols-2">
          <HeatMapCard
            {...trafficSample}
            label={week.chartLabel}
            rows={week.rows}
            actions={(
              <div role="group" aria-label="Support traffic week" className="flex w-fit max-w-full flex-wrap gap-0.5 rounded-md border border-ControlStrokeColorDefault bg-SubtleFillColorSecondary p-0.5">
                {trafficWeeks.map((option) => (
                  <Button
                    key={option.id}
                    size="small"
                    variant={week.id === option.id ? 'standard' : 'subtle'}
                    aria-pressed={week.id === option.id}
                    onClick={() => setWeek(option)}
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
            )}
          />
          <HeatMapCard {...retentionSample} />
          <HeatMapCard {...salesSample} />
          <HeatMapCard {...buildSample} />
        </div>
      </div>
      <GalleryExample>{heatMapChartExample}</GalleryExample>
    </div>
  )
}
