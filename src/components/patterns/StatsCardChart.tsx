import { useId } from 'react'
import {
  Area, Bar, ComposedChart, Dot, Line, PolarAngleAxis, RadialBar, RadialBarChart,
  Rectangle, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'

type TrendData = {
  type?: 'area' | 'line' | 'bar'
  points: readonly { period: string; value: number }[]
  range: string
  formatValue?: (value: number) => string
}

type RingData = {
  type: 'ring'
  value: number
  goal: number
  formatValue?: (value: number) => string
}

export type StatsChartData = TrendData | RingData

const accent = 'var(--color-AccentFillColorDefault)'
const paper = 'var(--color-SolidBackgroundFillColorBase)'
const motion = { isAnimationActive: 'auto', animationDuration: 250, animationEasing: 'ease-out' } as const
const accentDot = { r: 4, fill: accent, stroke: paper, strokeWidth: 2 }
const numberFormat = new Intl.NumberFormat()
const percentFormat = new Intl.NumberFormat(undefined, { style: 'percent', maximumFractionDigits: 0 })
const caption = 'flex flex-wrap justify-between gap-x-2 gap-y-1 typography-caption text-TextFillColorSecondary'
const captionValue = 'font-semibold text-TextFillColorPrimary'

function StatsTrend({ label, type = 'area', points, range, formatValue = numberFormat.format }: TrendData & { label: string }) {
  const fillId = useId()
  const lastIndex = points.length - 1
  const firstPoint = points[0]
  const latestPoint = points[lastIndex]

  if (!firstPoint || !latestPoint) {
    return <p className="typography-caption text-TextFillColorSecondary">No trend data available.</p>
  }

  return (
    <figure className="min-w-0 space-y-2">
      <div className="h-20 rounded-sm border-b border-DividerStrokeColorDefault [&_.recharts-surface:focus-visible]:rounded-sm [&_.recharts-surface:focus-visible]:outline-2 [&_.recharts-surface:focus-visible]:-outline-offset-2 [&_.recharts-surface:focus-visible]:outline-FocusStrokeColorOuter">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <ComposedChart
            data={points}
            title={`${label} trend, ${range}`}
            accessibilityLayer
            margin={{ top: 8, right: 8, bottom: 4, left: 8 }}
          >
            {type === 'area' && (
              <defs>
                <linearGradient id={fillId} x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor={accent} stopOpacity={0.3} />
                  <stop offset="100%" stopColor={accent} stopOpacity={0.06} />
                </linearGradient>
              </defs>
            )}
            <XAxis dataKey="period" hide />
            <YAxis domain={type === 'bar' ? [0, 'auto'] : ['auto', 'auto']} hide />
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
            {type === 'area' && (
              <Area
                dataKey="value"
                baseValue="dataMin"
                stroke={accent}
                strokeWidth={2}
                fill={`url(#${fillId})`}
                fillOpacity={1}
                dot={({ index, cx, cy }) => index === lastIndex ? <Dot key={index} cx={cx} cy={cy} {...accentDot} /> : null}
                activeDot={accentDot}
                {...motion}
              />
            )}
            {type === 'line' && (
              <Line
                dataKey="value"
                stroke={accent}
                strokeWidth={2}
                dot={({ index, cx, cy }) => index === lastIndex
                  ? <Dot key={index} cx={cx} cy={cy} {...accentDot} />
                  : <Dot key={index} cx={cx} cy={cy} r={2.5} fill={paper} stroke={accent} strokeWidth={1.5} />}
                activeDot={accentDot}
                {...motion}
              />
            )}
            {type === 'bar' && (
              <Bar
                dataKey="value"
                maxBarSize={24}
                fill={accent}
                shape={({ x, y, width, height, index }) => (
                  <Rectangle x={x} y={y} width={width} height={height} radius={2} fill={accent} fillOpacity={index === lastIndex ? 1 : 0.48} />
                )}
                {...motion}
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>
      <figcaption className={caption}>
        <span>{firstPoint.period}</span>
        {lastIndex > 0 && <span className={captionValue}>{latestPoint.period}</span>}
      </figcaption>
    </figure>
  )
}

function StatsGoalRing({ label, value, goal, formatValue = numberFormat.format }: RingData & { label: string }) {
  if (!Number.isFinite(goal) || goal <= 0 || !Number.isFinite(value) || value < 0) {
    return <p className="typography-caption text-TextFillColorSecondary">No goal data available.</p>
  }

  const fraction = value / goal
  const percent = percentFormat.format(fraction)
  const formattedGoal = formatValue(goal)

  return (
    <figure aria-label={`${label}, ${percent} of weekly goal ${formattedGoal}`} className="min-w-0 space-y-2">
      <div className="h-20 border-b border-DividerStrokeColorDefault">
        <div aria-hidden="true" className="relative mx-auto grid size-[76px] place-items-center">
          <RadialBarChart
            width={76}
            height={76}
            data={[{ fraction: Math.min(fraction, 1) }]}
            margin={{ top: 0, bottom: 0, left: 0, right: 0 }}
            innerRadius="72%"
            outerRadius="96%"
            startAngle={90}
            endAngle={-270}
            accessibilityLayer={false}
          >
            <PolarAngleAxis type="number" domain={[0, 1]} tick={false} axisLine={false} />
            <RadialBar dataKey="fraction" cornerRadius={4} fill={accent} background={{ fill: 'var(--color-ControlAltFillColorTertiary)' }} {...motion} />
          </RadialBarChart>
          <span className="pointer-events-none absolute typography-body-strong tabular-nums">{percent}</span>
        </div>
      </div>
      <figcaption className={caption}>
        <span>Weekly goal</span>
        <span className={captionValue}>{formattedGoal}</span>
      </figcaption>
    </figure>
  )
}

export function StatsCardChart({ label, chart }: { label: string; chart: StatsChartData }) {
  return chart.type === 'ring' ? <StatsGoalRing label={label} {...chart} /> : <StatsTrend label={label} {...chart} />
}
