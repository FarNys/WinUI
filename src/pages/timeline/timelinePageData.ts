type TimelineEntry = {
  title: string
  date: string
  dateTime: string
  description: string
}

export const timelineSources = [{ label: 'ReUI Timeline', href: 'https://reui.io/components/timeline' }]

export const releaseEvents: readonly TimelineEntry[] = [
  { title: 'Release notes published', date: 'May 14, 10:30 AM', dateTime: '2026-05-14T10:30', description: 'The changelog is available to everyone in the workspace.' },
  { title: 'Update rolled out', date: 'May 13, 9:00 AM', dateTime: '2026-05-13T09:00', description: 'Version 2.4 reached all workspaces.' },
  { title: 'Build approved', date: 'May 12, 4:15 PM', dateTime: '2026-05-12T16:15', description: 'The release team signed off after validation.' },
]

export const releaseMilestones: readonly TimelineEntry[] = [
  { title: 'Build', date: 'May 11', dateTime: '2026-05-11', description: 'Package the update.' },
  { title: 'Validation', date: 'May 12', dateTime: '2026-05-12', description: 'Run release checks.' },
  { title: 'Rollout', date: 'May 13', dateTime: '2026-05-13', description: 'Deploy to workspaces.' },
  { title: 'Release notes', date: 'May 14', dateTime: '2026-05-14', description: 'Publish the changelog.' },
]

export const timelineExample = `import { Timeline } from '@/components/blocks/Timeline'
import { ScrollView } from '@/components/primitives/ScrollView'

export function ReleaseMilestones() {
  return (
    <ScrollView orientation="horizontal" aria-label="Release milestones">
      <Timeline.Root orientation="horizontal" animated className="min-w-[30rem] pb-3">
        <Timeline.Item status="completed">
          <Timeline.Date dateTime="2026-05-11">May 11</Timeline.Date>
          <Timeline.Title>Build</Timeline.Title>
          <Timeline.Content>Package the update.</Timeline.Content>
        </Timeline.Item>
        <Timeline.Item status="current">
          <Timeline.Date dateTime="2026-05-12">May 12</Timeline.Date>
          <Timeline.Title>Validation</Timeline.Title>
          <Timeline.Content>Run release checks.</Timeline.Content>
        </Timeline.Item>
        <Timeline.Item status="upcoming">
          <Timeline.Date dateTime="2026-05-13">May 13</Timeline.Date>
          <Timeline.Title>Rollout</Timeline.Title>
          <Timeline.Content>Deploy to workspaces.</Timeline.Content>
        </Timeline.Item>
      </Timeline.Root>
    </ScrollView>
  )
}`
