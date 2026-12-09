import { useState } from 'react'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { GridIcon } from '@/components/icons/GridIcon'
import { StatusIcon } from '@/components/icons/StatusIcon'
import { NotificationCenter, type NotificationCenterItem } from '@/components/patterns/NotificationCenter'
import { Avatar } from '@/components/primitives/Avatar'
import { Badge } from '@/components/primitives/Badge'
import { Button } from '@/components/primitives/Button'
import { InfoBadge } from '@/components/primitives/InfoBadge'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { exportNotification, notificationCenterExample, notificationSources, operationsNotifications, sampleNotifications, teamNotifications } from './notificationPageData'

const demoSurface = 'min-w-0 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault'

function useNotificationItems(initialItems: readonly NotificationCenterItem[]) {
  const [items, setItems] = useState(initialItems)

  function onReadChange(id: string, read: boolean) {
    setItems((current) => current.map((item) => item.id === id ? { ...item, read } : item))
  }

  function onMarkAllRead() {
    setItems((current) => current.map((item) => item.read ? item : { ...item, read: true }))
  }

  return { items, setItems, onReadChange, onMarkAllRead }
}

function WorkspaceExample() {
  const { setItems, ...notifications } = useNotificationItems(sampleNotifications)

  function simulateExport() {
    setItems((current) => [exportNotification, ...current.filter(({ id }) => id !== exportNotification.id)])
  }

  return (
    <section aria-labelledby="workspace-notifications" className="space-y-3">
      <h2 id="workspace-notifications" className="typography-subtitle">Workspace</h2>
      <div className={demoSurface}>
        <header className="flex min-h-14 items-center justify-between gap-3 rounded-t-lg border-b border-DividerStrokeColorDefault bg-SolidBackgroundFillColorBase px-4 py-2">
          <p className="typography-body-strong">Workspace</p>
          <NotificationCenter {...notifications} />
        </header>
        <div className="flex flex-wrap items-center justify-between gap-3 p-4">
          <p className="typography-body text-TextFillColorSecondary">Weekly report</p>
          <Button size="small" onClick={simulateExport}>Simulate completed export</Button>
        </div>
      </div>
    </section>
  )
}

const teamItems = teamNotifications.map(({ sender, ...item }) => ({
  ...item,
  leading: <Avatar size="small" name={sender} />,
}))

function TeamInboxExample() {
  const { items, onReadChange, onMarkAllRead } = useNotificationItems(teamItems)

  return (
    <section aria-labelledby="team-notifications" className="min-w-0 space-y-3">
      <h2 id="team-notifications" className="typography-subtitle">Team inbox</h2>
      <div className={demoSurface}>
        <header className="flex min-h-16 items-center justify-between gap-3 rounded-lg bg-SystemFillColorAttentionBackground px-4 py-3">
          <div className="flex min-w-0 items-center gap-2">
            <Avatar size="small" shape="rounded" name="Design Studio" aria-hidden="true" />
            <p className="typography-body-strong wrap-anywhere">Design Studio</p>
          </div>
          <NotificationCenter variant="cards" items={items} onReadChange={onReadChange} onMarkAllRead={onMarkAllRead} />
        </header>
      </div>
    </section>
  )
}

const operationIcons = {
  success: <CheckIcon />,
  caution: <StatusIcon symbol="warning" />,
  informational: <StatusIcon symbol="information" />,
}

const operationItems = operationsNotifications.map(({ severity, ...item }) => ({
  ...item,
  leading: <InfoBadge color={severity} icon={operationIcons[severity]} />,
}))

function OperationsExample() {
  const { items, onReadChange, onMarkAllRead } = useNotificationItems(operationItems)

  return (
    <section aria-labelledby="operations-notifications" className="min-w-0 space-y-3">
      <h2 id="operations-notifications" className="typography-subtitle">Operations</h2>
      <div className={demoSurface}>
        <header className="flex min-h-16 flex-wrap items-center justify-between gap-3 rounded-lg bg-SolidBackgroundFillColorBaseAlt px-4 py-3">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <GridIcon className="size-4 shrink-0 text-TextFillColorSecondary" />
            <p className="typography-body-strong">Monitoring</p>
            <Badge variant="outline" color="informative" shape="rounded" size="xsmall">Production</Badge>
          </div>
          <NotificationCenter variant="compact" items={items} onReadChange={onReadChange} onMarkAllRead={onMarkAllRead} />
        </header>
      </div>
    </section>
  )
}

export function NotificationPage() {
  return (
    <div className="@container space-y-8">
      <GalleryHeader
        title="Notification"
        description="Open the bell in each header to see how different apps display recent notifications."
        sources={notificationSources}
      />
      <WorkspaceExample />
      <div className="grid items-start gap-6 @min-[42rem]:grid-cols-2">
        <TeamInboxExample />
        <OperationsExample />
      </div>
      <GalleryExample summary="Header notifications React example">{notificationCenterExample}</GalleryExample>
    </div>
  )
}
