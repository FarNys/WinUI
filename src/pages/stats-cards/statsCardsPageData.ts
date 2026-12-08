import type { ComponentType } from 'react'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { ClockIcon } from '@/components/icons/ClockIcon'
import { GridIcon } from '@/components/icons/GridIcon'
import { PersonIcon } from '@/components/icons/PersonIcon'

const numbers = new Intl.NumberFormat('en-US')
const changePercent = new Intl.NumberFormat('en-US', {
  style: 'percent',
  maximumFractionDigits: 1,
  signDisplay: 'exceptZero',
})

function formatDuration(seconds: number) {
  return `${Math.floor(seconds / 60)}m ${seconds % 60}s`
}

const periods = ['5 weeks ago', '4 weeks ago', '3 weeks ago', '2 weeks ago', 'Last week', 'This week'] as const
type WeeklyMetric = {
  label: string
  icon: ComponentType
  readings: readonly [number, number, number, number, number, number]
  goal: number
  formatValue?: (value: number) => string
}

const metrics: readonly WeeklyMetric[] = [
  { label: 'Page views', icon: GridIcon, readings: [35100, 39140, 37500, 42840, 44200, 48562], goal: 60000 },
  { label: 'Active users', icon: PersonIcon, readings: [7820, 8150, 8025, 8950, 9100, 8624], goal: 10000 },
  { label: 'Conversions', icon: CheckIcon, readings: [1085, 1150, 1220, 1170, 1280, 1392], goal: 1500 },
  { label: 'Avg. session', icon: ClockIcon, readings: [172, 184, 176, 198, 204, 204], goal: 240, formatValue: formatDuration },
]

export const statsSamples = metrics.map(({ label, icon, readings, goal, formatValue = numbers.format }) => {
  const [, , , , previous, current] = readings
  const relativeChange = (current - previous) / previous
  const tone = current > previous ? 'positive' : current < previous ? 'negative' : 'neutral'

  return {
    label,
    icon,
    value: formatValue(current),
    change: { value: changePercent.format(relativeChange), tone, period: 'vs. last week' },
    progress: { value: Math.round(current / goal * 100), goal: formatValue(goal) },
    chart: {
      points: readings.map((value, index) => ({ period: periods[index], value })),
      range: 'Last 6 weeks',
      formatValue,
    },
  }
})

export const statsCardExample = `import { PersonIcon } from '@/components/icons/PersonIcon'
import { StatsCard } from '@/components/patterns/StatsCard'

export function StatCardExamples() {
  return (
    <>
      <StatsCard label="Page views" value="48,562" />

      <StatsCard variant="icon" label="Active users" value="8,624" icon={<PersonIcon />} />

      <StatsCard
        variant="comparison"
        label="Conversions"
        value="1,392"
        change={{ value: '+8.8%', tone: 'positive', period: 'vs. last week' }}
      />

      <StatsCard
        variant="progress"
        label="Page views"
        value="48,562"
        progress={{ value: 81, goal: '60,000' }}
      />

      <StatsCard
        variant="chart"
        label="Active users"
        value="8,624"
        chart={{
          range: 'Last 3 weeks',
          points: [
            { period: '2 weeks ago', value: 8950 },
            { period: 'Last week', value: 9100 },
            { period: 'This week', value: 8624 },
          ],
        }}
      />
    </>
  )
}`
