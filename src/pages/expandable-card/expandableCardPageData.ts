export const expandableCardSources = [
  { label: 'WinUI Gallery Expander', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/Expander/ExpanderPage.xaml' },
  { label: 'Windows settings guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/design/app-settings/guidelines-for-app-settings' },
] as const

export const orderSample = {
  title: 'Order #1042',
  description: '3 items · $84.00',
  status: 'Delivered',
  details: [
    { label: '2 × Field notebook', value: '$36.00' },
    { label: '1 × Desk organizer', value: '$48.00' },
    { label: 'Delivered on', value: 'December 4' },
  ],
} as const

export const notificationSample = {
  title: 'Notifications',
  description: 'Choose which updates reach you.',
  preferences: [
    { id: 'email-digest', label: 'Email digest', description: 'Get a weekly roundup of activity.', defaultChecked: true },
    { id: 'push-alerts', label: 'Push alerts', description: 'Get notified when someone mentions you.', defaultChecked: false },
  ],
} as const

export const releaseSample = {
  title: 'Release notes',
  description: 'Updates to the workspace.',
  version: 'v2.8',
  changes: [
    'Pin frequently used folders to the sidebar.',
    'Find recently opened documents from search.',
    'Keep your sidebar width between sessions.',
  ],
} as const

export const expandableCardExample = `import { ExpandableCard } from '@/components/patterns/ExpandableCard'
import { BellIcon } from '@/components/icons/BellIcon'
import { ToggleSwitch } from '@/components/primitives/ToggleSwitch'

export function NotificationPreferences() {
  return (
    <ExpandableCard defaultOpen>
      <ExpandableCard.Trigger icon={<BellIcon />} description="Choose which updates reach you.">
        Notifications
      </ExpandableCard.Trigger>
      <ExpandableCard.Panel>
        <ToggleSwitch defaultChecked>Email digest</ToggleSwitch>
      </ExpandableCard.Panel>
    </ExpandableCard>
  )
}`
