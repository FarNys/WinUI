import type { AreaChartProps } from '@/components/patterns/AreaChart'

export type AreaChartSample<Point extends object> = Omit<AreaChartProps<Point>, 'label' | 'className'> & {
  title: string
  description: string
}

export const areaChartSources = [
  { label: 'shadcn/ui Area Charts', href: 'https://ui.shadcn.com/charts/area' },
  { label: 'Recharts', href: 'https://recharts.github.io/en-US/api/AreaChart/' },
] as const

const downloads = [
  { month: 'Jan', count: 240 },
  { month: 'Feb', count: 310 },
  { month: 'Mar', count: 280 },
  { month: 'Apr', count: 460 },
  { month: 'May', count: 410 },
  { month: 'Jun', count: 560 },
  { month: 'Jul', count: 640 },
]

export const downloadsSample = {
  title: 'Monthly downloads',
  description: 'A gradient fill shows the volume of downloads from a zero baseline.',
  data: downloads,
  xKey: 'month',
  series: [{ dataKey: 'count', label: 'Downloads' }],
  curve: 'monotone',
} satisfies AreaChartSample<(typeof downloads)[number]>

const sessions = [
  { day: 'Mon', desktop: 82, mobile: 48 },
  { day: 'Tue', desktop: 94, mobile: 65 },
  { day: 'Wed', desktop: 77, mobile: 90 },
  { day: 'Thu', desktop: 109, mobile: 73 },
  { day: 'Fri', desktop: 121, mobile: 97 },
  { day: 'Sat', desktop: 68, mobile: 110 },
  { day: 'Sun', desktop: 61, mobile: 96 },
]

export const sessionsSample = {
  title: 'Sessions by device',
  description: 'Compare two overlapping areas. Select a device to highlight its series.',
  data: sessions,
  xKey: 'day',
  series: [
    { dataKey: 'desktop', label: 'Desktop' },
    { dataKey: 'mobile', label: 'Mobile', color: 'success' },
  ],
  legendMode: 'highlight',
} satisfies AreaChartSample<(typeof sessions)[number]>

const storage = [
  { month: 'Jan', documents: 18, media: 12, backups: 8 },
  { month: 'Feb', documents: 21, media: 15, backups: 9 },
  { month: 'Mar', documents: 24, media: 16, backups: 10 },
  { month: 'Apr', documents: 29, media: 21, backups: 12 },
  { month: 'May', documents: 27, media: 25, backups: 16 },
  { month: 'Jun', documents: 31, media: 29, backups: 18 },
]

export const storageSample = {
  title: 'Storage by file type',
  description: 'The stack shows total storage. Toggle file types to see how they contribute.',
  data: storage,
  xKey: 'month',
  series: [
    { dataKey: 'documents', label: 'Documents' },
    { dataKey: 'media', label: 'Media', color: 'success' },
    { dataKey: 'backups', label: 'Backups', color: 'caution' },
  ],
  stacked: true,
  legendMode: 'toggle',
  formatValue: (value) => `${value} GB`,
} satisfies AreaChartSample<(typeof storage)[number]>

const capacity = [
  { month: 'Jan', seats: 25 },
  { month: 'Feb', seats: 25 },
  { month: 'Mar', seats: 40 },
  { month: 'Apr', seats: 40 },
  { month: 'May', seats: 35 },
  { month: 'Jun', seats: 50 },
  { month: 'Jul', seats: 50 },
]

export const capacitySample = {
  title: 'Licensed seats',
  description: 'A stepped area keeps the seat count steady until the next plan change.',
  data: capacity,
  xKey: 'month',
  series: [{ dataKey: 'seats', label: 'Seats', color: 'neutral' }],
  curve: 'stepAfter',
} satisfies AreaChartSample<(typeof capacity)[number]>

export const areaChartExample = `import { AreaChart } from '@/components/patterns/AreaChart'

const data = [
${storage.map(({ month, documents, media, backups }) => `  { month: '${month}', documents: ${documents}, media: ${media}, backups: ${backups} },`).join('\n')}
]

<AreaChart
  label="Storage by file type"
  data={data}
  xKey="month"
  series={[
    { dataKey: 'documents', label: 'Documents' },
    { dataKey: 'media', label: 'Media', color: 'success' },
    { dataKey: 'backups', label: 'Backups', color: 'caution' },
  ]}
  stacked
  legendMode="toggle"
  formatValue={(value) => \`\${value} GB\`}
/>`
