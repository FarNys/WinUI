import { cn } from 'cn'
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart as RechartsRadarChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import { ChartLegend } from './ChartLegend'
import { useChartLegend, type ChartLegendMode } from './useChartLegend'

const seriesColors = {
  accent: 'var(--color-AccentFillColorDefault)',
  neutral: 'var(--color-TextFillColorSecondary)',
  success: 'var(--color-SystemFillColorSuccess)',
  caution: 'var(--color-SystemFillColorCaution)',
  critical: 'var(--color-SystemFillColorCritical)',
} as const

type RadarSeries<Key extends string> = {
  dataKey: Key
  label: string
  color?: keyof typeof seriesColors
  filled?: boolean
  dashed?: boolean
}

type KeysMatching<Point, Value> = Extract<{
  [Key in keyof Point]-?: Point[Key] extends Value ? Key : never
}[keyof Point], string>

export type RadarChartProps<Point extends object> = {
  label: string
  data: readonly Point[]
  axisKey: KeysMatching<Point, string>
  series: readonly RadarSeries<KeysMatching<Point, number>>[]
  max?: number
  grid?: 'polygon' | 'circle'
  legendMode?: ChartLegendMode
  showDots?: boolean
  formatValue?: (value: number) => string
  className?: string
}

const numberFormat = new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 })
const panelColor = 'var(--color-SolidBackgroundFillColorBase)'
const axisTick = { fill: 'var(--color-TextFillColorSecondary)', fontSize: 12 }
const scaleTick = { ...axisTick, fontSize: 10, stroke: panelColor, strokeWidth: 3, paintOrder: 'stroke' }
const chartMargin = { top: 8, right: 4, bottom: 8, left: 4 }

function SeriesMark({ color, dashed }: { color: string; dashed?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn('w-4 shrink-0 border-t-2', dashed && 'border-dashed')}
      style={{ borderColor: color }}
    />
  )
}

export function RadarChart<Point extends object>({
  label,
  data,
  axisKey,
  series,
  max = 100,
  grid = 'polygon',
  legendMode = 'static',
  showDots = false,
  formatValue = (value) => numberFormat.format(value),
  className,
}: RadarChartProps<Point>) {
  const legend = useChartLegend(legendMode, series.map(({ dataKey }) => dataKey))
  const chartSeries = series.map(({ color = 'accent', ...item }) => ({
    ...item,
    color: seriesColors[color],
    state: legend.getState(item.dataKey),
  }))
  const visibleSeries = chartSeries.filter(({ state }) => state !== 'hidden')
  const hasData = data.length >= 3 && chartSeries.length > 0

  return (
    <figure aria-label={label} className={cn('@container min-w-0 space-y-3', className)}>
      <div className="h-[min(16rem,calc(100cqw_-_2rem))] min-w-0 [&_.recharts-surface:focus-visible]:rounded-sm [&_.recharts-surface:focus-visible]:outline-2 [&_.recharts-surface:focus-visible]:-outline-offset-2 [&_.recharts-surface:focus-visible]:outline-FocusStrokeColorOuter">
        {!hasData || visibleSeries.length === 0 ? (
          <p role="status" className="grid h-full place-items-center px-3 text-center typography-body text-TextFillColorSecondary">
            {hasData ? 'Select a series in the legend to show it.' : 'At least three dimensions and one series are needed.'}
          </p>
        ) : (
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <RechartsRadarChart data={data} title={label} accessibilityLayer outerRadius="68%" margin={chartMargin}>
              <PolarGrid gridType={grid} stroke="var(--color-ControlStrokeColorSecondary)" />
              <PolarAngleAxis dataKey={axisKey} tick={axisTick} tickSize={8} tickLine={false} axisLine={false} />
              <PolarRadiusAxis
                angle={68}
                domain={[0, max]}
                tickCount={5}
                axisLine={false}
                tick={scaleTick}
                tickFormatter={(value: number) => value === 0 ? '' : numberFormat.format(value)}
              />
              <Tooltip
                cursor={false}
                isAnimationActive={false}
                content={({ active, label: dimension, payload }) => {
                  if (!active || payload.length === 0) return null

                  return (
                    <div className="max-w-56 space-y-2 rounded-md border border-SurfaceStrokeColorFlyout bg-SolidBackgroundFillColorBase px-3 py-2 typography-caption shadow-md" role="status">
                      <p className="font-semibold">{dimension}</p>
                      <dl className="space-y-1">
                        {visibleSeries.map(({ dataKey, label: seriesLabel, color, dashed }) => {
                          const value = payload.find((entry) => entry.dataKey === dataKey)?.value

                          return (
                            <div key={dataKey} className="flex items-center justify-between gap-4">
                              <dt className="flex items-center gap-2 text-TextFillColorSecondary">
                                <SeriesMark color={color} dashed={dashed} />
                                {seriesLabel}
                              </dt>
                              <dd className="font-semibold tabular-nums">{typeof value === 'number' ? formatValue(value) : 'No reading'}</dd>
                            </div>
                          )
                        })}
                      </dl>
                    </div>
                  )
                }}
              />
              {visibleSeries.map(({ dataKey, label: seriesLabel, color, filled = true, dashed, state }) => (
                <Radar
                  key={dataKey}
                  dataKey={dataKey}
                  name={seriesLabel}
                  className={cn(
                    '[&.recharts-radar]:motion-safe:transition-opacity [&.recharts-radar]:motion-safe:duration-100',
                    state === 'muted' && '[&.recharts-radar]:opacity-30',
                  )}
                  stroke={color}
                  strokeWidth={state === 'highlighted' ? 3 : 2}
                  strokeDasharray={dashed ? '5 4' : undefined}
                  strokeLinejoin="round"
                  fill={filled ? color : 'none'}
                  fillOpacity={0.16}
                  dot={showDots ? { r: 3, fill: panelColor, stroke: color, strokeWidth: 2 } : false}
                  activeDot={state === 'muted' ? false : { r: 4, fill: color, stroke: panelColor, strokeWidth: 2 }}
                  isAnimationActive="auto"
                  animationDuration={250}
                  animationEasing="ease-out"
                />
              ))}
            </RechartsRadarChart>
          </ResponsiveContainer>
        )}
      </div>
      <ChartLegend
        mode={legendMode}
        items={chartSeries.map(({ dataKey, label: seriesLabel, color, dashed, state }) => ({
          key: dataKey,
          label: seriesLabel,
          marker: <SeriesMark color={color} dashed={dashed} />,
          state,
        }))}
        onSelect={legend.select}
      />
    </figure>
  )
}
