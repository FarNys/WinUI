import { createElement } from 'react'
import { AddFolderIcon } from '@/components/icons/AddFolderIcon'
import { CalendarIcon } from '@/components/icons/CalendarIcon'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { FolderIcon } from '@/components/icons/FolderIcon'
import { PlayIcon } from '@/components/icons/PlayIcon'
import { RefreshIcon } from '@/components/icons/RefreshIcon'
import { UndoIcon } from '@/components/icons/UndoIcon'
import type { RecentActivityInboxProps, RecentActivityListProps, RecentActivityTimelineProps } from '@/components/patterns/RecentActivity'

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

export const workspaceEvents = [
  {
    id: 'folder-created',
    title: 'Project folder created',
    description: 'Design system · Release assets',
    time: { label: '10:34 AM', dateTime: '2026-12-09T10:34:00' },
    icon: createElement(AddFolderIcon, { className: 'size-4' }),
  },
  {
    id: 'files-synced',
    title: 'Workspace files synced',
    description: 'Design system · 12 files updated',
    time: { label: '9:50 AM', dateTime: '2026-12-09T09:50:00' },
    icon: createElement(RefreshIcon, { className: 'size-4' }),
  },
  {
    id: 'review-scheduled',
    title: 'Design review scheduled',
    description: 'Release planning · Dec 11',
    time: { label: 'Dec 8', dateTime: '2026-12-08T15:40:00' },
    icon: createElement(CalendarIcon),
  },
  {
    id: 'folder-archived',
    title: 'Drafts folder archived',
    description: 'Onboarding · November drafts',
    time: { label: 'Dec 8', dateTime: '2026-12-08T13:15:00' },
    icon: createElement(FolderIcon),
  },
] satisfies RecentActivityListProps['items']

export const deploymentHistory = [
  {
    id: 'dec-9',
    label: 'December 9',
    items: [
      {
        id: 'deploy-succeeded',
        title: 'Deployment succeeded',
        description: 'Production · Version 2.4.1',
        time: { label: '10:48 AM', dateTime: '2026-12-09T10:48:00' },
        icon: createElement(CheckIcon, { className: 'text-SystemFillColorSuccess' }),
      },
      {
        id: 'rollout-started',
        title: 'Rollout started',
        description: 'Production · Version 2.4.1',
        time: { label: '10:42 AM', dateTime: '2026-12-09T10:42:00' },
        icon: createElement(PlayIcon, { className: 'size-4 text-AccentTextFillColorPrimary' }),
      },
    ],
  },
  {
    id: 'dec-8',
    label: 'December 8',
    items: [
      {
        id: 'deploy-rolled-back',
        title: 'Deployment rolled back',
        description: 'Production · Version 2.3.8 restored',
        time: { label: '4:26 PM', dateTime: '2026-12-08T16:26:00' },
        icon: createElement(UndoIcon, { className: 'size-4 text-SystemFillColorCaution' }),
      },
    ],
  },
] satisfies RecentActivityTimelineProps['groups']

export const workspaceEventsExample = `import { AddFolderIcon } from '@/components/icons/AddFolderIcon'
import { CalendarIcon } from '@/components/icons/CalendarIcon'
import { RecentActivityList } from '@/components/patterns/RecentActivity'

<RecentActivityList
  title="Workspace events"
  items={[
    {
      id: 'folder-created',
      title: 'Project folder created',
      description: 'Design system · Release assets',
      time: { label: '10:34 AM', dateTime: '2026-12-09T10:34:00' },
      icon: <AddFolderIcon className="size-4" />,
    },
    {
      id: 'review-scheduled',
      title: 'Design review scheduled',
      description: 'Release planning · Dec 11',
      time: { label: 'Dec 8', dateTime: '2026-12-08T15:40:00' },
      icon: <CalendarIcon />,
    },
  ]}
/>`

export const deploymentHistoryExample = `import { CheckIcon } from '@/components/icons/CheckIcon'
import { PlayIcon } from '@/components/icons/PlayIcon'
import { RecentActivityTimeline } from '@/components/patterns/RecentActivity'

<RecentActivityTimeline
  title="Deployment history"
  groups={[
    {
      id: 'dec-9',
      label: 'December 9',
      items: [
        {
          id: 'deploy-succeeded',
          title: 'Deployment succeeded',
          description: 'Production · Version 2.4.1',
          time: { label: '10:48 AM', dateTime: '2026-12-09T10:48:00' },
          icon: <CheckIcon className="text-SystemFillColorSuccess" />,
        },
        {
          id: 'rollout-started',
          title: 'Rollout started',
          description: 'Production · Version 2.4.1',
          time: { label: '10:42 AM', dateTime: '2026-12-09T10:42:00' },
          icon: <PlayIcon className="size-4 text-AccentTextFillColorPrimary" />,
        },
      ],
    },
  ]}
/>`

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
