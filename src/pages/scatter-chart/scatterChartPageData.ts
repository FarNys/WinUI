import type { ScatterChartProps } from '@/components/patterns/ScatterChart'

export const scatterChartSources = [
  { label: 'Recharts ScatterChart', href: 'https://recharts.github.io/en-US/api/ScatterChart/' },
  { label: 'Recharts ZAxis', href: 'https://recharts.github.io/en-US/api/ZAxis/' },
] as const

export type ScatterChartSample = {
  title: string
  description: string
  chart: ScatterChartProps
}

const production = [
  { label: 'Run P1', x: 120, y: 112 },
  { label: 'Run P2', x: 180, y: 132 },
  { label: 'Run P3', x: 240, y: 126 },
  { label: 'Run P4', x: 300, y: 156 },
  { label: 'Run P5', x: 360, y: 148 },
  { label: 'Run P6', x: 420, y: 185 },
  { label: 'Run P7', x: 480, y: 207 },
  { label: 'Run P8', x: 540, y: 220 },
]

const staging = [
  { label: 'Run S1', x: 130, y: 148 },
  { label: 'Run S2', x: 200, y: 174 },
  { label: 'Run S3', x: 260, y: 183 },
  { label: 'Run S4', x: 320, y: 201 },
  { label: 'Run S5', x: 385, y: 235 },
  { label: 'Run S6', x: 445, y: 221 },
  { label: 'Run S7', x: 505, y: 266 },
  { label: 'Run S8', x: 565, y: 282 },
]

export const environmentSample = {
  title: 'Latency by environment',
  description: 'Compare load tests on a shared scale. Select a legend item to hide or show its environment.',
  chart: {
    label: 'Latency by environment',
    xLabel: 'Requests per second',
    yLabel: 'p95 latency (ms)',
    legendMode: 'toggle',
    series: [
      { key: 'production', label: 'Production', data: production },
      { key: 'staging', label: 'Staging', data: staging, color: 'caution', shape: 'diamond' },
    ],
  },
} satisfies ScatterChartSample

export const scatterChartSamples = [
  {
    title: 'Request volume and response time',
    description: 'Each point represents one day. Friday had the slowest response despite moderate traffic.',
    chart: {
      label: 'Request volume and response time',
      xLabel: 'Requests (thousands)',
      yLabel: 'Median response time (ms)',
      series: [{
        key: 'daily',
        label: 'Daily measurements',
        data: [
          { label: 'Monday', x: 9.2, y: 112 },
          { label: 'Tuesday', x: 10.1, y: 127 },
          { label: 'Wednesday', x: 11.4, y: 144 },
          { label: 'Thursday', x: 12.3, y: 141 },
          { label: 'Friday', x: 10.7, y: 213 },
          { label: 'Saturday', x: 5.2, y: 96 },
          { label: 'Sunday', x: 5.8, y: 106 },
        ],
      }],
    },
  },
  {
    title: 'Regional delivery performance',
    description: 'Bubble area represents shipments in each region. Position shows delivery time and on-time rate.',
    chart: {
      label: 'Regional delivery performance',
      xLabel: 'Median delivery time (days)',
      yLabel: 'On-time delivery (%)',
      sizeLabel: 'Shipments',
      series: [{
        key: 'regions',
        label: 'Regions',
        color: 'success',
        data: [
          { label: 'North', x: 2.2, y: 96, size: 2450 },
          { label: 'South', x: 3.1, y: 91, size: 1520 },
          { label: 'East', x: 2.6, y: 94, size: 3100 },
          { label: 'West', x: 3.6, y: 89, size: 2080 },
          { label: 'Central', x: 2.9, y: 95, size: 960 },
          { label: 'Coastal', x: 4.1, y: 87, size: 650 },
        ],
      }],
    },
  },
] satisfies readonly ScatterChartSample[]

export const scatterChartExample = `import { ScatterChart } from '@/components/patterns/ScatterChart'

const production = [
  { label: 'Run P1', x: 120, y: 112 },
  { label: 'Run P2', x: 180, y: 132 },
]
const staging = [
  { label: 'Run S1', x: 130, y: 148 },
  { label: 'Run S2', x: 200, y: 174 },
]

<ScatterChart
  label="Latency by environment"
  xLabel="Requests per second"
  yLabel="p95 latency (ms)"
  legendMode="toggle"
  series={[
    { key: 'production', label: 'Production', data: production },
    { key: 'staging', label: 'Staging', data: staging, color: 'caution', shape: 'diamond' },
  ]}
/>`
