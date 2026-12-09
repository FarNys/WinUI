import type { NotificationCenterItem } from '@/components/patterns/NotificationCenter'

export const notificationSources = [
  { label: 'Windows notification guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/notifications/app-notifications/app-notifications-ux-guidance' },
]

export const sampleNotifications: readonly NotificationCenterItem[] = [
  { id: 'review', title: 'Review requested', message: 'Avery asked you to review the project brief.', source: 'Projects', read: false },
  { id: 'sync', title: 'Project files synced', message: 'Your workspace is up to date.', source: 'Sync', read: false },
  { id: 'access', title: 'Access granted', message: 'You can now open the Shared Reports folder.', source: 'Files', read: true },
]

export const exportNotification: NotificationCenterItem = {
  id: 'export',
  title: 'Report export complete',
  message: 'The weekly report was exported as a PDF.',
  source: 'Reports',
  read: false,
}

export const teamNotifications: readonly (NotificationCenterItem & { sender: string })[] = [
  { id: 'mention', sender: 'Mina Rahimi', title: 'Mina mentioned you', message: 'Can you review the new navigation?', source: 'Design review', read: false },
  { id: 'file', sender: 'Avery Chen', title: 'Avery shared a file', message: 'The updated brand guide is ready.', source: 'Brand refresh', read: false },
  { id: 'reply', sender: 'Jordan Lee', title: 'Jordan replied', message: 'I’ve added the mobile layouts.', source: 'Project chat', read: true },
]

export const operationsNotifications = [
  { id: 'backup', severity: 'caution', title: 'Backup delayed', message: 'Database backup is waiting to retry.', source: 'Backups', read: false },
  { id: 'deploy', severity: 'success', title: 'Deployment complete', message: 'The web service is running the new release.', source: 'Deployments', read: true },
  { id: 'checks', severity: 'informational', title: 'Maintenance scheduled', message: 'API maintenance starts tonight at 22:00.', source: 'Maintenance', read: true },
] satisfies readonly (NotificationCenterItem & { severity: 'success' | 'caution' | 'informational' })[]

export const notificationCenterExample = `import { useState } from 'react'
import { Avatar } from '@/components/primitives/Avatar'
import { NotificationCenter, type NotificationCenterItem } from '@/components/patterns/NotificationCenter'

const initialItems: NotificationCenterItem[] = [
  {
    id: 'report',
    title: 'Mina mentioned you',
    message: 'Can you review the new navigation?',
    source: 'Design review',
    read: false,
    leading: <Avatar size="small" name="Mina Rahimi" />,
  },
]

export function TeamInbox() {
  const [items, setItems] = useState(initialItems)

  return (
    <header className="flex items-center justify-between gap-3">
      <span>Design Studio</span>
      <NotificationCenter
        variant="cards"
        items={items}
        onReadChange={(id, read) => setItems((current) => current.map((item) => (
          item.id === id ? { ...item, read } : item
        )))}
        onMarkAllRead={() => setItems((current) => current.map((item) => ({ ...item, read: true })))}
      />
    </header>
  )
}`
