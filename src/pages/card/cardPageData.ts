export const weeklyVisits = [36, 54, 44, 72, 62, 88, 76] as const

export const cardSources = [
  { label: 'WinUI Gallery', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/SampleSupport/SamplePages/CardPage.xaml' },
  { label: 'Fluent Card guidance', href: 'https://fluent2.microsoft.design/components/web/react/core/card/usage' },
] as const

export const cardExample = `import type { ReactNode } from 'react'
import { Card } from '@/components/blocks/Card'

export function VisitsCard({ chart }: { chart: ReactNode }) {
  return (
    <Card>
      <Card.Title>Weekly visits</Card.Title>
      <Card.Content padding="none">
        {chart}
      </Card.Content>
    </Card>
  )
}`
