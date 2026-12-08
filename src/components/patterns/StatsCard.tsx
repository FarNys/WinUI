import { cn } from 'cn'
import type { ReactNode } from 'react'
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Card } from '@/components/blocks/Card'
import { Badge } from '@/components/primitives/Badge'
import { ProgressBar } from '@/components/primitives/ProgressBar'

type StatsChartData = {
  points: readonly { period: string; value: number }[]
  range: string
  formatValue?: (value: number) => string
}

type StatsCardVariant =
  | { variant?: 'simple' }
  | { variant: 'icon'; icon: ReactNode }
  | { variant: 'comparison'; change: { value: string; period: string; tone: 'positive' | 'negative' | 'neutral' } }
  | { variant: 'progress'; progress: { value: number; goal: string } }
  | { variant: 'chart'; chart: StatsChartData }

export type StatsCardProps = StatsCardVariant & {
  label: string
  value: string
  className?: string
}

const changeColors = { positive: 'success', negative: 'danger', neutral: 'informative' } as const
const accent = 'var(--color-AccentFillColorDefault)'
const numberFormat = new Intl.NumberFormat()

function StatsSparkline({ label, points, range, formatValue = numberFormat.format }: StatsChartData & { label: string }) {
  if (points.length === 0) {
    return <p className="typography-caption text-TextFillColorSecondary">No trend data available.</p>
  }

  return (
    <figure className="min-w-0 space-y-2">
      <div className="h-16 border-b border-DividerStrokeColorDefault [&_.recharts-surface:focus-visible]:rounded-sm [&_.recharts-surface:focus-visible]:outline-2 [&_.recharts-surface:focus-visible]:-outline-offset-2 [&_.recharts-surface:focus-visible]:outline-FocusStrokeColorOuter">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <AreaChart
            data={points}
            title={`${label} trend, ${range.toLowerCase()}`}
            accessibilityLayer
            baseValue="dataMin"
            margin={{ top: 6, right: 4, bottom: 1, left: 4 }}
          >
            <XAxis dataKey="period" hide />
            <YAxis domain={['auto', 'auto']} hide />
            <Tooltip
              isAnimationActive={false}
              cursor={{ stroke: 'var(--color-ControlStrongStrokeColorDefault)', strokeDasharray: '3 4' }}
              content={({ active, label: period, payload }) => {
                const reading = payload[0]?.value
                if (!active || typeof reading !== 'number') return null

                return (
                  <div className="rounded-md border border-SurfaceStrokeColorFlyout bg-SolidBackgroundFillColorBase px-2 py-1 typography-caption shadow-md" role="status">
                    <p className="text-TextFillColorSecondary">{period}</p>
                    <p className="font-semibold tabular-nums">{formatValue(reading)}</p>
                  </div>
                )
              }}
            />
            <Area
              dataKey="value"
              type="monotone"
              stroke={accent}
              strokeWidth={2}
              fill={accent}
              fillOpacity={0.14}
              dot={points.length === 1}
              isAnimationActive="auto"
              animationDuration={250}
              animationEasing="ease-out"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <figcaption className="typography-caption text-TextFillColorSecondary">{range}</figcaption>
    </figure>
  )
}

export function StatsCard(props: StatsCardProps) {
  const { label, value, variant, className } = props

  return (
    <Card className={cn('flex flex-col gap-3 p-4', className)}>
      <div className="flex items-center gap-3">
        {variant === 'icon' && (
          <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-lg border border-CardStrokeColorDefault bg-SubtleFillColorSecondary text-AccentTextFillColorPrimary [&>svg]:size-5">
            {props.icon}
          </span>
        )}
        <dl className="min-w-0 space-y-1 wrap-anywhere">
          <dt className="typography-body text-TextFillColorSecondary">{label}</dt>
          <dd className="typography-title tabular-nums">{value}</dd>
        </dl>
      </div>

      {variant === 'comparison' && (
        <div className="mt-auto flex flex-wrap items-center gap-x-2 gap-y-1">
          <Badge color={changeColors[props.change.tone]} size="xsmall" variant="tint">{props.change.value}</Badge>
          <span className="typography-caption text-TextFillColorSecondary">{props.change.period}</span>
        </div>
      )}

      {variant === 'progress' && (
        <div className="mt-auto space-y-2">
          <div className="flex flex-wrap justify-between gap-x-2 gap-y-1 typography-caption text-TextFillColorSecondary">
            <span>Goal {props.progress.goal}</span>
            <span className="tabular-nums">{props.progress.value}%</span>
          </div>
          <ProgressBar value={props.progress.value} aria-label={`${label} progress toward ${props.progress.goal}`} />
        </div>
      )}

      {variant === 'chart' && <StatsSparkline label={label} {...props.chart} />}
    </Card>
  )
}
