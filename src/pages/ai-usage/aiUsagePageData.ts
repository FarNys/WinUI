import type { ModelUsage, UsagePeriod } from '@/components/patterns/AIUsage'

export const usagePeriods = [
  {
    label: 'Nov 23–29',
    range: 'November 23–29, 2026',
    points: [
      { day: 'Mon', tokens: 210000, requests: 145, cost: 7.56 },
      { day: 'Tue', tokens: 282000, requests: 188, cost: 10.15 },
      { day: 'Wed', tokens: 248000, requests: 160, cost: 8.93 },
      { day: 'Thu', tokens: 356000, requests: 215, cost: 12.82 },
      { day: 'Fri', tokens: 391000, requests: 224, cost: 14.08 },
      { day: 'Sat', tokens: 163000, requests: 132, cost: 5.86 },
      { day: 'Sun', tokens: 150000, requests: 104, cost: 5.40 },
    ],
  },
  {
    label: 'Nov 16–22',
    range: 'November 16–22, 2026',
    points: [
      { day: 'Mon', tokens: 148000, requests: 110, cost: 5.33 },
      { day: 'Tue', tokens: 224000, requests: 150, cost: 8.06 },
      { day: 'Wed', tokens: 275000, requests: 179, cost: 9.90 },
      { day: 'Thu', tokens: 308000, requests: 195, cost: 11.09 },
      { day: 'Fri', tokens: 289000, requests: 184, cost: 10.40 },
      { day: 'Sat', tokens: 169000, requests: 129, cost: 6.08 },
      { day: 'Sun', tokens: 110000, requests: 90, cost: 3.96 },
    ],
  },
] as const satisfies readonly [UsagePeriod, ...UsagePeriod[]]

export const usageModels = [
  { name: 'Atlas Pro', tokens: 972000, requests: 420 },
  { name: 'Atlas Mini', tokens: 558000, requests: 630 },
  { name: 'Atlas Embed', tokens: 270000, requests: 118 },
] satisfies readonly ModelUsage[]

export const budget = { limit: 250, cycle: 'November 2026' }

export const budgetScenarios = [
  { label: 'On track', spent: 142.80 },
  { label: 'Near limit', spent: 221.40 },
  { label: 'Over budget', spent: 274.60 },
] as const

export const aiUsageSources = [
  { label: 'Usage reporting reference', href: 'https://help.openai.com/en/articles/10478918-reviewing-api-usage-and-costs' },
]

export const overviewExample = `import { UsageOverview } from '@/components/patterns/AIUsage'

<UsageOverview periods={[
  {
    label: 'Nov 23–24',
    range: 'November 23–24, 2026',
    points: [
      { day: 'Mon', tokens: 210000, requests: 145, cost: 7.56 },
      { day: 'Tue', tokens: 282000, requests: 188, cost: 10.15 },
    ],
  },
  {
    label: 'Nov 16–17',
    range: 'November 16–17, 2026',
    points: [
      { day: 'Mon', tokens: 148000, requests: 110, cost: 5.33 },
      { day: 'Tue', tokens: 224000, requests: 150, cost: 8.06 },
    ],
  },
]} />`

export const budgetExample = `import { UsageBudget } from '@/components/patterns/AIUsage'

<UsageBudget spent={221.40} limit={250} cycle="November 2026" />`

export const modelsExample = `import { UsageByModel } from '@/components/patterns/AIUsage'

<UsageByModel
  period="November 23–29, 2026"
  models={[
    { name: 'Atlas Pro', tokens: 972000, requests: 420 },
    { name: 'Atlas Mini', tokens: 558000, requests: 630 },
    { name: 'Atlas Embed', tokens: 270000, requests: 118 },
  ]}
/>`
