import type { RadarChartProps } from '@/components/patterns/RadarChart'

export type RadarChartSample<Point extends object> = Omit<RadarChartProps<Point>, 'label' | 'className'> & {
  title: string
  description: string
}

export const radarChartSources = [
  { label: 'shadcn/ui Radar Charts', href: 'https://ui.shadcn.com/charts/radar' },
  { label: 'Recharts', href: 'https://recharts.github.io/en-US/api/RadarChart/' },
] as const

const skills = [
  { skill: 'Research', score: 3.8 },
  { skill: 'Design', score: 4.5 },
  { skill: 'Code', score: 4.1 },
  { skill: 'Testing', score: 3.2 },
  { skill: 'Writing', score: 3.6 },
]

export const skillsSample = {
  title: 'Team skills',
  description: 'Self-assessed skills on a 0–5 scale.',
  data: skills,
  axisKey: 'skill',
  series: [{ dataKey: 'score', label: 'Score' }],
  max: 5,
} satisfies RadarChartSample<(typeof skills)[number]>

const laptopScores = [
  { metric: 'Battery', travel: 94, studio: 64 },
  { metric: 'Speed', travel: 66, studio: 95 },
  { metric: 'Display', travel: 71, studio: 91 },
  { metric: 'Mobility', travel: 96, studio: 56 },
  { metric: 'Ports', travel: 55, studio: 87 },
  { metric: 'Audio', travel: 62, studio: 84 },
]

export const laptopSample = {
  title: 'Laptop comparison',
  description: 'Select a model to highlight its scores.',
  data: laptopScores,
  axisKey: 'metric',
  series: [
    { dataKey: 'travel', label: 'Travel model' },
    { dataKey: 'studio', label: 'Studio model', color: 'success', dashed: true },
  ],
  legendMode: 'highlight',
} satisfies RadarChartSample<(typeof laptopScores)[number]>

const serviceScores = [
  { metric: 'Uptime', score: 98 },
  { metric: 'Speed', score: 82 },
  { metric: 'Stability', score: 89 },
  { metric: 'Support', score: 73 },
  { metric: 'Recovery', score: 64 },
  { metric: 'Capacity', score: 78 },
]

export const serviceSample = {
  title: 'Service health',
  description: 'Dots mark scores on a circular grid.',
  data: serviceScores,
  axisKey: 'metric',
  series: [{ dataKey: 'score', label: 'Health score', color: 'success', filled: false }],
  grid: 'circle',
  showDots: true,
} satisfies RadarChartSample<(typeof serviceScores)[number]>

const auditScores = [
  { metric: 'Keyboard', current: 64, target: 95 },
  { metric: 'Contrast', current: 94, target: 90 },
  { metric: 'Labels', current: 72, target: 95 },
  { metric: 'Zoom', current: 86, target: 90 },
  { metric: 'Motion', current: 58, target: 85 },
]

export const auditSample = {
  title: 'Accessibility audit',
  description: 'Toggle current scores and dashed targets.',
  data: auditScores,
  axisKey: 'metric',
  series: [
    { dataKey: 'current', label: 'Current scores' },
    { dataKey: 'target', label: 'Targets', color: 'neutral', dashed: true, filled: false },
  ],
  legendMode: 'toggle',
} satisfies RadarChartSample<(typeof auditScores)[number]>

export const radarChartExample = `import { RadarChart } from '@/components/patterns/RadarChart'

const data = [
${auditScores.map(({ metric, current, target }) => `  { metric: '${metric}', current: ${current}, target: ${target} },`).join('\n')}
]

<RadarChart
  label="Accessibility audit"
  data={data}
  axisKey="metric"
  series={[
    { dataKey: 'current', label: 'Current scores' },
    { dataKey: 'target', label: 'Targets', color: 'neutral', dashed: true, filled: false },
  ]}
  legendMode="toggle"
/>`
