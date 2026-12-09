import type { NotificationCenterItem } from '@/components/patterns/NotificationCenter'

export const notificationSources = [
  { label: 'WinUI InfoBar guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/infobar' },
  { label: 'Fluent toast guidance', href: 'https://fluent2.microsoft.design/components/web/react/core/toast/usage' },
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

export const notificationCenterExample = `import { useState } from 'react'
import { NotificationCenter, type NotificationCenterItem } from '@/components/patterns/NotificationCenter'

const initialItems: NotificationCenterItem[] = [
  {
    id: 'report',
    title: 'Report export complete',
    message: 'The weekly report was exported as a PDF.',
    source: 'Reports',
    read: false,
  },
]

export function ReportsInbox() {
  const [items, setItems] = useState(initialItems)

  return (
    <NotificationCenter
      items={items}
      onReadChange={(id, read) => setItems((current) => current.map((item) => (
        item.id === id ? { ...item, read } : item
      )))}
      onMarkAllRead={() => setItems((current) => current.map((item) => ({ ...item, read: true })))}
    />
  )
}`
