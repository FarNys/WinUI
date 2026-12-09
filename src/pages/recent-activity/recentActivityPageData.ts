import type { RecentActivityInboxProps, RecentActivityTimelineProps } from '@/components/patterns/RecentActivity'

export const activityInboxItems = [
  {
    id: 'publish',
    title: 'Avery published a new library version',
    description: 'Design system · Version 2.4',
    time: { label: '10:42 AM', dateTime: '2026-12-09T10:42:00' },
    actor: { name: 'Avery Morgan' },
    unread: true,
  },
  {
    id: 'feedback',
    title: 'Jordan requested feedback',
    description: 'Onboarding · Welcome screen',
    time: { label: '10:18 AM', dateTime: '2026-12-09T10:18:00' },
    actor: { name: 'Jordan Lee' },
    unread: true,
  },
  {
    id: 'handoff',
    title: 'Sam completed the dashboard handoff',
    description: 'Dashboard · Developer handoff',
    time: { label: '9:54 AM', dateTime: '2026-12-09T09:54:00' },
    actor: { name: 'Sam Rivera' },
    unread: false,
  },
  {
    id: 'checklist',
    title: 'Morgan updated the release checklist',
    description: 'Release planning · Accessibility review',
    time: { label: '9:20 AM', dateTime: '2026-12-09T09:20:00' },
    actor: { name: 'Morgan Ellis' },
    unread: true,
  },
  {
    id: 'report',
    title: 'Taylor shared the sprint report',
    description: 'Planning · Sprint 18',
    time: { label: 'Dec 8', dateTime: '2026-12-08T16:30:00' },
    actor: { name: 'Taylor Chen' },
    unread: false,
  },
  {
    id: 'approved',
    title: 'Avery approved the navigation updates',
    description: 'Design system · Navigation',
    time: { label: 'Dec 8', dateTime: '2026-12-08T15:15:00' },
    actor: { name: 'Avery Morgan' },
    unread: false,
  },
] satisfies RecentActivityInboxProps['items']

export const recentUpdates = activityInboxItems.slice(0, 3).map(({ id, title, description, time, actor }) => ({
  id, title, description, time, actor,
}))

export const activityTimelineGroups = [
  {
    id: 'dec-9',
    label: 'December 9',
    items: [
      {
        id: 'release',
        title: 'Version 2.4 published',
        time: { label: '10:42 AM', dateTime: '2026-12-09T10:42:00' },
      },
      {
        id: 'review',
        title: 'Accessibility review completed',
        time: { label: '9:28 AM', dateTime: '2026-12-09T09:28:00' },
      },
    ],
  },
  {
    id: 'dec-8',
    label: 'December 8',
    items: [
      {
        id: 'navigation',
        title: 'Navigation updates approved',
        time: { label: '3:15 PM', dateTime: '2026-12-08T15:15:00' },
      },
    ],
  },
] satisfies RecentActivityTimelineProps['groups']

export const activityListExample = `import { RecentActivityList } from '@/components/patterns/RecentActivity'

<RecentActivityList
  title="Recent updates"
  items={[
    {
      id: 'publish',
      title: 'Avery published a new library version',
      description: 'Design system · Version 2.4',
      actor: { name: 'Avery Morgan' },
      time: { label: '10:42 AM', dateTime: '2026-12-09T10:42:00' },
    },
  ]}
/>`

export const activityTimelineExample = `import { RecentActivityTimeline } from '@/components/patterns/RecentActivity'

<RecentActivityTimeline
  title="Workspace timeline"
  groups={[
    {
      id: 'dec-9',
      label: 'December 9',
      items: [
        {
          id: 'release',
          title: 'Version 2.4 published',
          time: { label: '10:42 AM', dateTime: '2026-12-09T10:42:00' },
        },
      ],
    },
  ]}
/>`

export const activityInboxExample = `import { useState } from 'react'
import { RecentActivityInbox } from '@/components/patterns/RecentActivity'

export function TeamInbox() {
  const [items, setItems] = useState([
    {
      id: 'feedback',
      title: 'Jordan requested feedback',
      time: { label: '10:18 AM', dateTime: '2026-12-09T10:18:00' },
      actor: { name: 'Jordan Lee' },
      unread: true,
    },
  ])

  return (
    <RecentActivityInbox
      title="Team inbox"
      items={items}
      onMarkAllRead={() => setItems(current => current.map(item => ({ ...item, unread: false })))}
    />
  )
}`
