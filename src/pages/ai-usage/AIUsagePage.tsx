import { useState } from 'react'
import { Select } from '@/components/blocks/Select'
import { UsageBudget, UsageByModel, UsageOverview } from '@/components/patterns/AIUsage'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import {
  aiUsageSources,
  budget,
  budgetExample,
  budgetScenarios,
  modelsExample,
  overviewExample,
  usageModels,
  usagePeriods,
} from './aiUsagePageData'

export function AIUsagePage() {
  const [scenario, setScenario] = useState<(typeof budgetScenarios)[number]['label']>(budgetScenarios[0].label)
  const { spent } = budgetScenarios.find(({ label }) => label === scenario) ?? budgetScenarios[0]

  return (
    <div className="@container max-w-5xl space-y-8">
      <GalleryHeader
        title="AI Usage"
        description="Track requests, token usage, and costs, and show how close a workspace is to its budget. These examples use sample data."
        sources={aiUsageSources}
      />
      <section aria-labelledby="usage-overview" className="space-y-3">
        <h2 id="usage-overview" className="typography-subtitle">Usage overview</h2>
        <UsageOverview periods={usagePeriods} />
        <GalleryExample>{overviewExample}</GalleryExample>
      </section>
      <div className="grid gap-x-4 gap-y-8 @min-[50rem]:grid-cols-2">
        <section aria-labelledby="usage-budget" className="flex min-w-0 flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="usage-budget" className="typography-subtitle">Budget and limits</h2>
            <Select.Root
              items={budgetScenarios.map(({ label }) => ({ value: label, label }))}
              value={scenario}
              onValueChange={(value) => { if (value !== null) setScenario(value) }}
            >
              <Select.Trigger aria-label="Budget scenario" className="w-auto min-w-32" />
              <Select.Content align="end">
                {budgetScenarios.map(({ label }) => <Select.Item key={label} value={label}>{label}</Select.Item>)}
              </Select.Content>
            </Select.Root>
          </div>
          <div className="grow">
            <UsageBudget {...budget} spent={spent} />
          </div>
          <GalleryExample>{budgetExample}</GalleryExample>
        </section>
        <section aria-labelledby="usage-models" className="flex min-w-0 flex-col gap-3">
          <h2 id="usage-models" className="flex min-h-control-medium items-center typography-subtitle">Usage by model</h2>
          <div className="grow">
            <UsageByModel models={usageModels} period={usagePeriods[0].range} />
          </div>
          <GalleryExample>{modelsExample}</GalleryExample>
        </section>
      </div>
    </div>
  )
}
