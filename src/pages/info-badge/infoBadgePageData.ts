import type { InfoBadgeColor } from "@/components/primitives/InfoBadge";

export const infoBadgeColors = [
  { label: "Attention", color: "attention" },
  { label: "Informational", color: "informational" },
  { label: "Success", color: "success" },
  { label: "Caution", color: "caution" },
  { label: "Critical", color: "critical" },
] as const satisfies readonly { label: string; color: InfoBadgeColor }[];

export const infoBadgeSource =
  "https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/InfoBadge/InfoBadgePage.xaml";

export const infoBadgeExample = `import { CheckIcon } from '@/components/icons/CheckIcon'
import { Button } from '@/components/primitives/Button'
import { InfoBadge } from '@/components/primitives/InfoBadge'

<InfoBadge aria-label="New updates" />
<InfoBadge color="success" icon={<CheckIcon />} aria-label="Sync complete" />

<Button onClick={openInbox} aria-label={\`Inbox, \${unreadCount} unread messages\`}>
  Inbox
  {unreadCount > 0 && <InfoBadge value={unreadCount} aria-hidden="true" />}
</Button>`;
