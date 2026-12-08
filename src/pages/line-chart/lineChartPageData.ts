import type { LineChartProps } from '@/components/patterns/LineChart'

type ChartPoint = {
  period: string
  value: number | null
  resolved?: number
}

export const lineChartSources = [
  { label: 'shadcn/ui Chart', href: 'https://ui.shadcn.com/docs/components/base/chart' },
  { label: 'Recharts', href: 'https://recharts.org/en-US/api/LineChart' },
] as const

export const requestRanges = [
  { label: '4 weeks', weeks: 4 },
  { label: '8 weeks', weeks: 8 },
  { label: '12 weeks', weeks: 12 },
] as const

export const requestVolumeChart = {
  label: 'Weekly support requests',
  xKey: 'period',
  legendMode: 'highlight',
  series: [
    { dataKey: 'value', label: 'Web portal' },
    { dataKey: 'email', label: 'Email', color: 'success', dashed: true },
    { dataKey: 'chat', label: 'Live chat', color: 'caution' },
  ],
  curve: 'monotone',
  data: [
    { period: 'Sep 7', value: 28, email: 24, chat: 12 },
    { period: 'Sep 14', value: 36, email: 21, chat: 15 },
    { period: 'Sep 21', value: 31, email: 30, chat: 17 },
    { period: 'Sep 28', value: 43, email: 33, chat: 13 },
    { period: 'Oct 5', value: 52, email: 27, chat: 19 },
    { period: 'Oct 12', value: 48, email: 35, chat: 22 },
    { period: 'Oct 19', value: 61, email: 32, chat: 20 },
    { period: 'Oct 26', value: 57, email: 43, chat: 26 },
    { period: 'Nov 2', value: 68, email: 41, chat: 34 },
    { period: 'Nov 9', value: 51, email: 39, chat: 29 },
    { period: 'Nov 16', value: 63, email: 47, chat: 31 },
    { period: 'Nov 23', value: 76, email: 44, chat: 37 },
  ],
} satisfies LineChartProps<ChartPoint & { email: number; chat: number }>

const ticketBacklogData = [
  { week: 'Oct 5', critical: 9, high: 28, normal: 48, low: 21, untriaged: 13 },
  { week: 'Oct 12', critical: 12, high: 35, normal: 44, low: 26, untriaged: 19 },
  { week: 'Oct 19', critical: 8, high: 31, normal: 53, low: 30, untriaged: 15 },
  { week: 'Oct 26', critical: 16, high: 41, normal: 61, low: 33, untriaged: 21 },
  { week: 'Nov 2', critical: 14, high: 37, normal: 56, low: 28, untriaged: 25 },
  { week: 'Nov 9', critical: 10, high: 34, normal: 49, low: 26, untriaged: 18 },
  { week: 'Nov 16', critical: 17, high: 43, normal: 58, low: 32, untriaged: 22 },
  { week: 'Nov 23', critical: 13, high: 39, normal: 54, low: 35, untriaged: 16 },
]

export const ticketBacklogChart = {
  label: 'Weekly ticket backlog by priority',
  data: ticketBacklogData,
  xKey: 'week',
  legendMode: 'toggle',
  series: [
    { dataKey: 'critical', label: 'Critical', color: 'critical' },
    { dataKey: 'high', label: 'High', color: 'caution' },
    { dataKey: 'normal', label: 'Normal', color: 'accent' },
    { dataKey: 'low', label: 'Low', color: 'success', dashed: true },
    { dataKey: 'untriaged', label: 'Untriaged', color: 'neutral', dashed: true },
  ],
} satisfies LineChartProps<(typeof ticketBacklogData)[number]>

const retentionData = [
  { period: 'Jan', value: 68 },
  { period: 'Feb', value: 71 },
  { period: 'Mar', value: 76 },
  { period: 'Apr', value: 74 },
  { period: 'May', value: 81 },
  { period: 'Jun', value: 85 },
]

const ticketData = [
  { period: 'Oct 5', value: 36, resolved: 29 },
  { period: 'Oct 12', value: 45, resolved: 35 },
  { period: 'Oct 19', value: 40, resolved: 42 },
  { period: 'Oct 26', value: 53, resolved: 38 },
  { period: 'Nov 2', value: 49, resolved: 47 },
  { period: 'Nov 9', value: 58, resolved: 54 },
]

export const lineChartSamples: readonly {
  title: string
  description: string
  chart: LineChartProps<ChartPoint>
}[] = [
  {
    title: 'Customer retention',
    description: 'A single line shows the share of customers returning each month.',
    chart: {
      label: 'Monthly customer retention',
      data: retentionData,
      xKey: 'period',
      series: [{ dataKey: 'value', label: 'Retention' }],
      curve: 'monotone',
      formatValue: (value) => `${value}%`,
    },
  },
  {
    title: 'Opened and resolved tickets',
    description: 'Select a legend item to hide or show its series.',
    chart: {
      label: 'Weekly opened and resolved tickets',
      data: ticketData,
      xKey: 'period',
      legendMode: 'toggle',
      series: [
        { dataKey: 'value', label: 'Opened' },
        { dataKey: 'resolved', label: 'Resolved', color: 'success', dashed: true },
      ],
    },
  },
  {
    title: 'API response time',
    description: 'Each dot is a daily reading. The gap marks a missing measurement.',
    chart: {
      label: 'Daily API response time',
      data: [
        { period: 'Mon', value: 146 },
        { period: 'Tue', value: 171 },
        { period: 'Wed', value: 158 },
        { period: 'Thu', value: null },
        { period: 'Fri', value: 213 },
        { period: 'Sat', value: 183 },
        { period: 'Sun', value: 190 },
      ],
      xKey: 'period',
      series: [{ dataKey: 'value', label: 'Response time', color: 'caution' }],
      showDots: true,
      formatValue: (value) => `${value} ms`,
    },
  },
  {
    title: 'Reserved capacity',
    description: 'A step line holds the seat count steady between plan changes.',
    chart: {
      label: 'Monthly reserved capacity in seats',
      data: [
        { period: 'Jan', value: 40 },
        { period: 'Feb', value: 40 },
        { period: 'Mar', value: 64 },
        { period: 'Apr', value: 64 },
        { period: 'May', value: 56 },
        { period: 'Jun', value: 80 },
        { period: 'Jul', value: 80 },
      ],
      xKey: 'period',
      series: [{ dataKey: 'value', label: 'Reserved seats', color: 'neutral' }],
      curve: 'stepAfter',
    },
  },
]

export const lineChartExample = `import { LineChart } from '@/components/patterns/LineChart'

const data = [
${ticketData.map(({ period, value, resolved }) => `  { period: '${period}', value: ${value}, resolved: ${resolved} },`).join('\n')}
]

<LineChart
  label="Weekly opened and resolved tickets"
  data={data}
  xKey="period"
  series={[
    { dataKey: 'value', label: 'Opened' },
    { dataKey: 'resolved', label: 'Resolved', color: 'success', dashed: true },
  ]}
  legendMode="toggle"
/>`
