import type { RadialChartProps } from '@/components/patterns/RadialChart'

export const radialChartSources = [
  { label: 'shadcn/ui Radial Charts', href: 'https://ui.shadcn.com/charts/radial' },
  { label: 'Recharts', href: 'https://recharts.github.io/en-US/api/RadialBarChart/' },
] as const

export const formatPercent = (value: number) => `${value}%`

export const milestoneChart = {
  label: 'Milestone completion',
  data: [{ id: 'completed', label: 'Completed', value: 75 }],
  formatValue: formatPercent,
} satisfies RadialChartProps

export const storagePools = [
  { id: 'projects', label: 'Projects', used: 72, capacity: 100 },
  { id: 'media', label: 'Media', used: 182, capacity: 200 },
  { id: 'backups', label: 'Backups', used: 220, capacity: 500 },
] as const

const readinessData = [
  { id: 'testing', label: 'Testing', value: 84, color: 'accent' },
  { id: 'security', label: 'Security', value: 96, color: 'success' },
  { id: 'docs', label: 'Docs', value: 62, color: 'caution' },
] as const

export const readinessChart = {
  label: 'Release readiness across three workstreams',
  data: readinessData,
  legendMode: 'highlight',
  summary: { value: '3', label: 'Workstreams' },
  formatValue: formatPercent,
} satisfies RadialChartProps

const effortData = [
  { id: 'focus', label: 'Focus work', value: 18, color: 'accent' },
  { id: 'meetings', label: 'Meetings', value: 9, color: 'neutral' },
  { id: 'admin', label: 'Admin', value: 5, color: 'success' },
] as const

export const effortChart = {
  label: 'Project hours by activity',
  layout: 'stacked',
  data: effortData,
  formatValue: (value) => `${value} h`,
  summary: {
    value: `${effortData.reduce((sum, { value }) => sum + value, 0)} h`,
    label: 'Logged this week',
  },
} satisfies RadialChartProps

export const radialChartExample = `import { RadialChart } from '@/components/patterns/RadialChart'

<RadialChart
  label="Release readiness across three workstreams"
  data={[
${readinessData.map(({ id, label, value, color }) => `    { id: '${id}', label: '${label}', value: ${value}, color: '${color}' },`).join('\n')}
  ]}
  legendMode="highlight"
  summary={{ value: '3', label: 'Workstreams' }}
  formatValue={(value) => \`\${value}%\`}
/>`
