import { useState } from 'react'
import { Card } from '@/components/blocks/Card'
import { RadialChart } from '@/components/patterns/RadialChart'
import { Button } from '@/components/primitives/Button'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import {
  effortChart,
  formatPercent,
  milestoneChart,
  radialChartExample,
  radialChartSources,
  readinessChart,
  storagePools,
} from './radialChartPageData'

export function RadialChartPage() {
  const [pool, setPool] = useState<(typeof storagePools)[number]>(storagePools[0])
  const utilization = Math.round(pool.used / pool.capacity * 100)

  return (
    <div className="space-y-8">
      <GalleryHeader
        title="Radial Chart"
        description="Show progress toward a target, compare values on concentric rings, or show how categories make up a total."
        sources={radialChartSources}
      />
      <div className="@container">
        <div className="grid gap-4 @min-[40rem]:grid-cols-2">
          <Card>
            <Card.Content className="flex h-full flex-col gap-4">
              <div className="space-y-1">
                <h2 className="typography-body-large-strong">Milestone progress</h2>
                <p className="text-TextFillColorSecondary">18 of 24 tasks are complete.</p>
              </div>
              <RadialChart {...milestoneChart} className="my-auto py-2" />
            </Card.Content>
          </Card>
          <Card>
            <Card.Content className="flex h-full flex-col gap-4">
              <div className="space-y-1">
                <h2 className="typography-body-large-strong">Storage capacity</h2>
                <p className="text-TextFillColorSecondary">Switch storage pools to compare usage.</p>
              </div>
              <RadialChart
                label="Storage utilization"
                shape="semicircle"
                data={[{ id: 'used', label: 'Used', value: utilization }]}
                summary={{ value: formatPercent(utilization), label: `${pool.used} of ${pool.capacity} GB` }}
                className="my-auto py-2"
              />
              <div role="group" aria-label="Storage pool" className="flex w-fit max-w-full flex-wrap gap-0.5 rounded-md border border-ControlStrokeColorDefault bg-SubtleFillColorSecondary p-0.5">
                {storagePools.map((option) => (
                  <Button
                    key={option.id}
                    size="small"
                    variant={pool.id === option.id ? 'standard' : 'subtle'}
                    aria-pressed={pool.id === option.id}
                    onClick={() => setPool(option)}
                  >
                    {option.label}
                  </Button>
                ))}
              </div>
            </Card.Content>
          </Card>
          <Card>
            <Card.Content className="flex h-full flex-col gap-4">
              <div className="space-y-1">
                <h2 className="typography-body-large-strong">Release readiness</h2>
                <p className="text-TextFillColorSecondary">Select a workstream to highlight its ring.</p>
              </div>
              <RadialChart {...readinessChart} />
            </Card.Content>
          </Card>
          <Card>
            <Card.Content className="flex h-full flex-col gap-4">
              <div className="space-y-1">
                <h2 className="typography-body-large-strong">Project effort</h2>
                <p className="text-TextFillColorSecondary">Hours logged by activity this week.</p>
              </div>
              <RadialChart {...effortChart} />
            </Card.Content>
          </Card>
        </div>
      </div>
      <GalleryExample>{radialChartExample}</GalleryExample>
    </div>
  )
}
