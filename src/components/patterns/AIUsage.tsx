import { useState } from 'react'
import { Card } from '@/components/blocks/Card'
import { Select } from '@/components/blocks/Select'
import { Badge } from '@/components/primitives/Badge'
import { Button } from '@/components/primitives/Button'
import { InfoBar } from '@/components/primitives/InfoBar'
import { BarChart } from './BarChart'
import { StatsCard } from './StatsCard'

export type UsagePoint = {
  day: string
  tokens: number
  requests: number
  cost: number
}

export type UsagePeriod = {
  label: string
  range: string
  points: readonly UsagePoint[]
}

export type ModelUsage = Pick<UsagePoint, 'tokens' | 'requests'> & { name: string }

const number = new Intl.NumberFormat('en-US')
const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 })
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })
const percent = new Intl.NumberFormat('en-US', { style: 'percent', maximumFractionDigits: 1 })
const requestSeries = [{ dataKey: 'requests', label: 'Requests' }] as const
const modelMetrics = [{ key: 'tokens', label: 'Tokens' }, { key: 'requests', label: 'Requests' }] as const

function UsageBar({ share, tone = 'default' }: { share: number; tone?: 'default' | 'warning' | 'critical' }) {
  return (
    <div aria-hidden="true" className="h-1 rounded-full bg-ControlAltFillColorQuarternary forced-colors:bg-SystemColorGrayTextColor">
      <div
        data-tone={tone}
        className="h-full rounded-full bg-AccentFillColorDefault data-[tone=warning]:bg-SystemFillColorCaution data-[tone=critical]:bg-SystemFillColorCritical motion-safe:transition-[width] motion-safe:duration-[167ms] forced-colors:bg-SystemColorHighlightColor"
        style={{ width: `${Math.min(share, 1) * 100}%` }}
      />
    </div>
  )
}

export function UsageOverview({ periods }: { periods: readonly [UsagePeriod, ...UsagePeriod[]] }) {
  const [selectedPeriod, setSelectedPeriod] = useState(periods[0].label)
  const { range, points, label } = periods.find((period) => period.label === selectedPeriod) ?? periods[0]
  const totals = points.reduce(
    (total, point) => ({
      tokens: total.tokens + point.tokens,
      requests: total.requests + point.requests,
      cost: total.cost + point.cost,
    }),
    { tokens: 0, requests: 0, cost: 0 },
  )

  return (
    <Card>
      <Card.Content className="space-y-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="typography-body-large-strong">Workspace activity</h3>
            <p className="mt-1 typography-caption text-TextFillColorSecondary">{range}</p>
          </div>
          <Select.Root
            items={periods.map((period) => ({ value: period.label, label: period.label }))}
            value={label}
            onValueChange={(value) => { if (value !== null) setSelectedPeriod(value) }}
          >
            <Select.Trigger aria-label="Reporting period" className="w-auto min-w-32" />
            <Select.Content align="end">
              {periods.map((period) => <Select.Item key={period.label} value={period.label}>{period.label}</Select.Item>)}
            </Select.Content>
          </Select.Root>
        </div>
        <div className="grid gap-2 @min-[34rem]:grid-cols-3">
          <StatsCard label="Total tokens" value={number.format(totals.tokens)} className="bg-SolidBackgroundFillColorQuarternary" />
          <StatsCard label="Requests" value={number.format(totals.requests)} className="bg-SolidBackgroundFillColorQuarternary" />
          <StatsCard label="Estimated cost" value={currency.format(totals.cost)} className="bg-SolidBackgroundFillColorQuarternary" />
        </div>
        <div className="rounded-lg border border-CardStrokeColorDefault p-3 sm:p-4">
          <h4 className="mb-3 typography-body-strong">Requests over time</h4>
          <BarChart label={`Daily requests for ${range}`} data={points} categoryKey="day" series={requestSeries} formatValue={compact.format} />
        </div>
      </Card.Content>
    </Card>
  )
}

export function UsageBudget({ spent, limit, cycle }: { spent: number; limit: number; cycle: string }) {
  const used = spent / limit
  const reached = spent >= limit
  const over = spent > limit
  const approaching = used >= 0.8
  const badgeColor = reached ? 'danger' : approaching ? 'warning' : 'success'
  const status = over ? 'Over budget' : reached ? 'Budget reached' : approaching ? 'Near limit' : 'On track'
  const balance = currency.format(Math.abs(limit - spent))

  return (
    <Card className="h-full">
      <Card.Content className="space-y-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="typography-body-large-strong">Monthly budget</h3>
            <p className="mt-1 typography-caption text-TextFillColorSecondary">{cycle}</p>
          </div>
          <Badge size="xsmall" color={badgeColor} variant="tint">{status}</Badge>
        </div>
        <div className="space-y-3 rounded-lg border border-CardStrokeColorDefault bg-SolidBackgroundFillColorQuarternary p-4">
          <p className="flex flex-wrap items-baseline gap-x-2 tabular-nums">
            <span className="typography-title">{currency.format(spent)}</span>
            <span className="text-TextFillColorSecondary">of {currency.format(limit)}</span>
          </p>
          <div
            role="meter"
            aria-label="Monthly budget used"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.min(used * 100, 100)}
            aria-valuetext={`${percent.format(used)} used`}
          >
            <UsageBar share={used} tone={reached ? 'critical' : approaching ? 'warning' : 'default'} />
          </div>
          <p className="flex flex-wrap justify-between gap-2 typography-caption text-TextFillColorSecondary tabular-nums">
            <span>{percent.format(used)} used</span>
            <span>{balance} {over ? 'over budget' : 'remaining'}</span>
          </p>
        </div>
        <InfoBar
          open={approaching}
          closable={false}
          severity={reached ? 'error' : 'warning'}
          message={reached ? 'Review usage before running more requests.' : 'Review usage to stay within this month’s budget.'}
        />
      </Card.Content>
    </Card>
  )
}

export function UsageByModel({ models, period }: { models: readonly ModelUsage[]; period: string }) {
  const [metric, setMetric] = useState<'tokens' | 'requests'>('tokens')
  const total = models.reduce((sum, model) => sum + model[metric], 0)
  const ranked = models.toSorted((first, second) => second[metric] - first[metric])

  return (
    <Card className="h-full">
      <Card.Content className="space-y-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="typography-body-large-strong">Model breakdown</h3>
            <p className="mt-1 typography-caption text-TextFillColorSecondary">{period}</p>
          </div>
          <div role="group" aria-label="Model usage metric" className="flex flex-wrap gap-1">
            {modelMetrics.map(({ key, label }) => (
              <Button key={key} size="small" variant={metric === key ? 'accent' : 'subtle'} aria-pressed={metric === key} onClick={() => setMetric(key)}>
                {label}
              </Button>
            ))}
          </div>
        </div>
        {ranked.length === 0 ? (
          <p className="text-TextFillColorSecondary">No model usage for this period.</p>
        ) : (
          <ol aria-label={`Models ranked by ${metric}`} className="space-y-4">
            {ranked.map((model) => {
              const share = total > 0 ? model[metric] / total : 0

              return (
                <li key={model.name} className="space-y-2">
                  <div className="flex flex-wrap justify-between gap-x-3 gap-y-1">
                    <span className="typography-body-strong wrap-anywhere">{model.name}</span>
                    <span className="typography-caption text-TextFillColorSecondary tabular-nums">
                      {number.format(model[metric])} {metric} · {percent.format(share)}
                    </span>
                  </div>
                  <UsageBar share={share} />
                </li>
              )
            })}
          </ol>
        )}
      </Card.Content>
    </Card>
  )
}
