import type { PieChartProps } from '@/components/patterns/PieChart'

export const pieChartSources = [
  { label: 'shadcn/ui Pie Charts', href: 'https://ui.shadcn.com/charts/pie' },
  { label: 'Recharts', href: 'https://recharts.github.io/en-US/api/Pie/' },
] as const

const supportChannels = [
  { id: 'portal', label: 'Web portal', value: 224, color: 'accent' },
  { id: 'email', label: 'Email', value: 132, color: 'success' },
  { id: 'chat', label: 'Live chat', value: 86, color: 'caution' },
  { id: 'phone', label: 'Phone', value: 38, color: 'neutral' },
] as const satisfies PieChartProps['data']

export const interactivePieChart = {
  label: 'Support requests by channel',
  data: supportChannels,
  variant: 'donut',
  legendMode: 'highlight',
  totalLabel: 'Total requests',
} satisfies PieChartProps

export const pieChartSamples = [
  {
    title: 'Simple pie · Traffic sources',
    description: 'Compare each source’s share of website visits.',
    chart: {
      label: 'Website visits by traffic source',
      data: [
        { id: 'search', label: 'Search', value: 480, color: 'accent' },
        { id: 'direct', label: 'Direct', value: 320, color: 'success' },
        { id: 'referral', label: 'Referral', value: 140, color: 'caution' },
        { id: 'social', label: 'Social', value: 60, color: 'neutral' },
      ],
    },
  },
  {
    title: 'Donut with total · Storage usage',
    description: 'See the space used by each file type and the total in the center.',
    chart: {
      label: 'Storage usage by file type',
      variant: 'donut',
      totalLabel: 'Used storage',
      data: [
        { id: 'video', label: 'Video', value: 48, color: 'accent' },
        { id: 'photos', label: 'Photos', value: 28, color: 'success' },
        { id: 'documents', label: 'Documents', value: 16, color: 'caution' },
        { id: 'other', label: 'Other', value: 8, color: 'neutral' },
      ],
      formatValue: (value) => `${value} GB`,
    },
  },
] satisfies readonly { title: string; description: string; chart: PieChartProps }[]

export const pieChartExample = `import { PieChart } from '@/components/patterns/PieChart'

const data = [
${supportChannels.map(({ id, label, value, color }) => `  { id: '${id}', label: '${label}', value: ${value}, color: '${color}' },`).join('\n')}
] as const

<PieChart label="Support requests by channel" data={data} />

<PieChart
  label="Support requests by channel"
  data={data}
  variant="donut"
  totalLabel="Total requests"
/>

<PieChart
  label="Support requests by channel"
  data={data}
  variant="donut"
  legendMode="highlight"
  totalLabel="Total requests"
/>`
