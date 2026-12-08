import type { HeatMapChartProps } from '@/components/patterns/HeatMapChart'

export type HeatMapSample = Omit<HeatMapChartProps, 'label' | 'className'> & {
  title: string
  description: string
}

export const heatMapChartSources = [
  { label: 'Color scales', href: 'https://learn.microsoft.com/en-us/office/dev/add-ins/excel/excel-add-ins-conditional-formatting#color-scale' },
] as const

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const

export const trafficSample = {
  title: 'Support traffic',
  description: 'Incoming requests by day and hour.',
  rowHeading: 'Time',
  columns: days,
  domain: [0, 40],
} as const

export const trafficWeeks = [
  {
    id: 'this-week',
    label: 'This week',
    chartLabel: 'Support requests this week',
    rows: [
      { label: '08:00', values: [9, 12, 14, 11, 10, 4, 3] },
      { label: '10:00', values: [24, 33, 38, 29, 22, 8, 6] },
      { label: '12:00', values: [19, 26, 34, 28, 17, 7, 5] },
      { label: '14:00', values: [28, 35, 40, 37, 26, 11, 9] },
      { label: '16:00', values: [21, 28, 30, 25, 16, 5, 3] },
      { label: '18:00', values: [7, 11, 13, 10, 6, 2, 0] },
    ],
  },
  {
    id: 'last-week',
    label: 'Last week',
    chartLabel: 'Support requests last week',
    rows: [
      { label: '08:00', values: [6, 8, 10, 8, 7, 3, 1] },
      { label: '10:00', values: [18, 19, 24, 32, 27, 6, 5] },
      { label: '12:00', values: [13, 17, 21, 26, 21, 8, 4] },
      { label: '14:00', values: [20, 23, 28, 34, 32, 10, 6] },
      { label: '16:00', values: [15, 16, 21, 27, 18, 6, 2] },
      { label: '18:00', values: [4, 7, 10, 13, 8, 2, 1] },
    ],
  },
] as const

const cohortRows = [
  { label: 'Oct 5', values: [100, 79, 65, 53, 42] },
  { label: 'Oct 12', values: [100, 83, 68, 58, 46] },
  { label: 'Oct 19', values: [100, 87, 73, 62, 51] },
  { label: 'Oct 26', values: [100, 81, 69, 60, null] },
  { label: 'Nov 2', values: [100, 86, 74, null, null] },
  { label: 'Nov 9', values: [100, 88, null, null, null] },
] as const

export const retentionSample = {
  title: 'Cohort retention',
  description: 'Share of users who returned after joining.',
  rowHeading: 'Joined',
  columns: ['Start', 'Week 1', 'Week 2', 'Week 3', 'Week 4'],
  rows: cohortRows,
  domain: [0, 100],
  color: 'success',
  formatValue: (value) => `${value}%`,
} satisfies HeatMapSample

export const salesSample = {
  title: 'Sales vs. target',
  description: 'Percentage above or below target by region.',
  rowHeading: 'Region',
  columns: ['Aug', 'Sep', 'Oct', 'Nov'],
  rows: [
    { label: 'North', values: [4, 8, 13, 15] },
    { label: 'South', values: [-12, -9, -5, 2] },
    { label: 'East', values: [0, 6, 10, 8] },
    { label: 'West', values: [7, 1, -6, -13] },
    { label: 'Central', values: [-8, -3, 5, 12] },
  ],
  domain: [-15, 15],
  midpoint: 0,
  formatValue: (value) => `${value > 0 ? '+' : ''}${value}%`,
} satisfies HeatMapSample

export const buildSample = {
  title: 'Build duration',
  description: 'Minutes spent in each pipeline stage.',
  rowHeading: 'Stage',
  columns: days.slice(0, 5),
  rows: [
    { label: 'Install', values: [3, 4, 3, 5, 4] },
    { label: 'Compile', values: [8, 10, 9, 12, 10] },
    { label: 'Unit tests', values: [6, 7, 8, 6, 7] },
    { label: 'E2E tests', values: [16, 18, 14, 21, 17] },
    { label: 'Package', values: [4, 4, 5, 5, 4] },
  ],
  domain: [0, 24],
} satisfies HeatMapSample

export const heatMapChartExample = `import { HeatMapChart } from '@/components/patterns/HeatMapChart'

<HeatMapChart
  label="Cohort retention"
  rowHeading="Joined"
  columns={['Start', 'Week 1', 'Week 2', 'Week 3', 'Week 4']}
  rows={[
${cohortRows.map(({ label, values }) => `    { label: '${label}', values: [${values.map((value) => value ?? 'null').join(', ')}] },`).join('\n')}
  ]}
  domain={[0, 100]}
  color="success"
  formatValue={(value) => \`\${value}%\`}
/>`
