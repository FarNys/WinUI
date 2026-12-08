import { useState } from 'react'
import { Card } from '@/components/blocks/Card'
import { LineChart } from '@/components/patterns/LineChart'
import { Button } from '@/components/primitives/Button'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import {
  lineChartExample,
  lineChartSamples,
  lineChartSources,
  requestRanges,
  requestVolumeChart,
  ticketBacklogChart,
} from './lineChartPageData'

export function LineChartPage() {
  const [weeks, setWeeks] = useState<(typeof requestRanges)[number]['weeks']>(8)

  return (
    <div className="space-y-8">
      <GalleryHeader
        title="Line Chart"
        description="Show how values change over time, from a single trend to a comparison of multiple series."
        sources={lineChartSources}
      />
      <Card>
        <Card.Content className="space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <h2 className="typography-subtitle">Support request volume</h2>
              <p className="text-TextFillColorSecondary">Change the range or select a channel to highlight it.</p>
            </div>
            <div role="group" aria-label="Time range" className="flex flex-wrap gap-0.5 rounded-md border border-ControlStrokeColorDefault bg-SubtleFillColorSecondary p-0.5">
              {requestRanges.map(({ label, weeks: rangeWeeks }) => (
                <Button
                  key={rangeWeeks}
                  type="button"
                  size="small"
                  variant={weeks === rangeWeeks ? 'standard' : 'subtle'}
                  aria-pressed={weeks === rangeWeeks}
                  onClick={() => setWeeks(rangeWeeks)}
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>
          <LineChart {...requestVolumeChart} label={`Weekly support requests, last ${weeks} weeks`} data={requestVolumeChart.data.slice(-weeks)} />
        </Card.Content>
      </Card>
      <Card>
        <Card.Content className="space-y-4">
          <div className="space-y-1">
            <h2 className="typography-subtitle">Ticket backlog by priority</h2>
            <p className="text-TextFillColorSecondary">Select a legend item to hide or show its weekly ticket counts.</p>
          </div>
          <LineChart {...ticketBacklogChart} />
        </Card.Content>
      </Card>
      <div className="@container">
        <div className="grid gap-4 @min-[42rem]:grid-cols-2">
          {lineChartSamples.map(({ title, description, chart }) => (
            <Card key={title}>
              <Card.Content className="flex h-full flex-col gap-4">
                <div className="space-y-1">
                  <h2 className="typography-body-large-strong">{title}</h2>
                  <p className="text-TextFillColorSecondary">{description}</p>
                </div>
                <LineChart {...chart} className="mt-auto" />
              </Card.Content>
            </Card>
          ))}
        </div>
      </div>
      <GalleryExample
        notes={<p>Charts with multiple series show a static legend by default. Use <code>toggle</code> to hide or show series and <code>highlight</code> to emphasize one series.</p>}
      >
        {lineChartExample}
      </GalleryExample>
    </div>
  )
}
