import type { BarChartProps } from '@/components/patterns/BarChart'

type TicketCount = {
  category: string
  count?: number
  opened?: number
  resolved?: number
  portal?: number
  email?: number
  chat?: number
}

type BarChartSample = {
  description: string
  chart: BarChartProps<TicketCount>
}

export const barChartSources = [
  { label: 'Recharts BarChart', href: 'https://recharts.github.io/en-US/api/BarChart/' },
  { label: 'shadcn/ui Chart', href: 'https://ui.shadcn.com/docs/components/base/chart' },
] as const

export const barChartSamples: readonly BarChartSample[] = [
  {
    description: 'Compare how many support tickets arrived each day.',
    chart: {
      label: 'Daily ticket volume',
      categoryKey: 'category',
      series: [{ dataKey: 'count', label: 'New tickets' }],
      data: [
        { category: 'Mon', count: 42 },
        { category: 'Tue', count: 56 },
        { category: 'Wed', count: 48 },
        { category: 'Thu', count: 72 },
        { category: 'Fri', count: 61 },
        { category: 'Sat', count: 29 },
        { category: 'Sun', count: 24 },
      ],
    },
  },
  {
    description: 'Compare both counts month by month. Select a series to highlight it.',
    chart: {
      label: 'Opened and resolved tickets',
      categoryKey: 'category',
      legendMode: 'highlight',
      series: [
        { dataKey: 'opened', label: 'Opened' },
        { dataKey: 'resolved', label: 'Resolved', color: 'success' },
      ],
      data: [
        { category: 'Jul', opened: 112, resolved: 97 },
        { category: 'Aug', opened: 128, resolved: 119 },
        { category: 'Sep', opened: 105, resolved: 113 },
        { category: 'Oct', opened: 146, resolved: 132 },
        { category: 'Nov', opened: 158, resolved: 151 },
      ],
    },
  },
  {
    description: 'See how each channel contributes to the total. Select a channel to include or exclude it.',
    chart: {
      label: 'Requests by channel',
      categoryKey: 'category',
      stacked: true,
      legendMode: 'toggle',
      series: [
        { dataKey: 'portal', label: 'Web portal' },
        { dataKey: 'email', label: 'Email', color: 'neutral' },
        { dataKey: 'chat', label: 'Live chat', color: 'success' },
      ],
      data: [
        { category: 'Jul', portal: 48, email: 33, chat: 31 },
        { category: 'Aug', portal: 61, email: 41, chat: 26 },
        { category: 'Sep', portal: 47, email: 29, chat: 29 },
        { category: 'Oct', portal: 74, email: 34, chat: 38 },
        { category: 'Nov', portal: 78, email: 39, chat: 41 },
      ],
    },
  },
  {
    description: 'Rank ticket topics and leave space for longer category names.',
    chart: {
      label: 'Most reported topics',
      categoryKey: 'category',
      orientation: 'horizontal',
      series: [{ dataKey: 'count', label: 'Tickets' }],
      data: [
        { category: 'Account access', count: 64 },
        { category: 'Billing', count: 49 },
        { category: 'Setup', count: 37 },
        { category: 'Integrations', count: 26 },
        { category: 'Notifications', count: 18 },
      ],
    },
  },
]

export function barChartExample({ label, data, categoryKey, series, orientation, stacked, legendMode }: BarChartSample['chart']) {
  return [
    "import { BarChart } from '@/components/patterns/BarChart'",
    '',
    'const data = [',
    ...data.map((point) => `  ${JSON.stringify(point)},`),
    ']',
    '',
    'export function Example() {',
    '  return (',
    '    <BarChart',
    `      label=${JSON.stringify(label)}`,
    '      data={data}',
    `      categoryKey=${JSON.stringify(categoryKey)}`,
    '      series={[',
    ...series.map((item) => `        ${JSON.stringify(item)},`),
    '      ]}',
    ...(orientation ? [`      orientation="${orientation}"`] : []),
    ...(stacked ? ['      stacked'] : []),
    ...(legendMode ? [`      legendMode="${legendMode}"`] : []),
    '    />',
    '  )',
    '}',
  ].join('\n')
}
