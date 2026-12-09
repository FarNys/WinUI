export const expandableCardSources = [
  { label: 'Windows connected animation', href: 'https://learn.microsoft.com/en-us/windows/apps/design/motion/connected-animation' },
] as const

export const orderSample = {
  title: 'Order #1042',
  summary: '3 items · $84.00',
  status: 'Delivered',
  items: [
    { name: 'Field notebook', quantity: 2, price: '$36.00' },
    { name: 'Desk organizer', quantity: 1, price: '$48.00' },
  ],
  total: '$84.00',
  delivery: { title: 'Delivered on December 4', description: 'Left at the front desk via standard shipping.' },
} as const

export const notificationSample = {
  title: 'Notifications',
  summary: 'Workspace activity and reminders',
  preferences: [
    { id: 'email-digest', label: 'Email digest', description: 'Get a weekly roundup of activity.', defaultChecked: true },
    { id: 'push-alerts', label: 'Push alerts', description: 'Get notified when someone mentions you.', defaultChecked: false },
    { id: 'task-reminders', label: 'Task reminders', description: 'Get a reminder before an assigned task is due.', defaultChecked: true },
  ],
} as const

export const releaseSample = {
  title: 'Release notes',
  summary: '3 improvements to your workspace',
  version: 'v2.8',
  changes: [
    { title: 'Pinned folders', description: 'Pin frequently used folders so they stay at the top of the sidebar.' },
    { title: 'Recent documents in search', description: 'Open your recent documents from search before you start typing.' },
    { title: 'Remembered sidebar width', description: 'Resize the sidebar once and the workspace remembers it the next time you open it.' },
  ],
} as const

export const expandableCardExample = `import { ExpandableCard } from '@/components/patterns/ExpandableCard'
import { FolderIcon } from '@/components/icons/FolderIcon'
import { Badge } from '@/components/primitives/Badge'

export function WorkspaceRelease() {
  return (
    <ExpandableCard
      title="Release notes"
      summary="2 improvements to your workspace"
      icon={<FolderIcon />}
      indicator={<Badge variant="tint" size="xsmall">v2.8</Badge>}
    >
      <ul className="list-disc space-y-2 ps-5 typography-body">
        <li>Pin frequently used folders to the sidebar.</li>
        <li>Open your recent documents directly from search.</li>
      </ul>
    </ExpandableCard>
  )
}`
