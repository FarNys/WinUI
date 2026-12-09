import { motion } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { AppNotification } from '@/components/blocks/AppNotification'
import { Toast } from '@/components/blocks/Toast'
import { FolderIcon } from '@/components/icons/FolderIcon'
import { RefreshIcon } from '@/components/icons/RefreshIcon'
import { NotificationCenter } from '@/components/patterns/NotificationCenter'
import { Button } from '@/components/primitives/Button'
import { InfoBadge } from '@/components/primitives/InfoBadge'
import { InfoBar } from '@/components/primitives/InfoBar'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { exportNotification, notificationCenterExample, notificationSources, sampleNotifications } from './notificationPageData'

const archiveToastId = 'notification-pattern-report-archived'
const exportPopupId = 'notification-pattern-report-exported'

function NotificationExample({ id, title, description, children }: {
  id: string
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <section aria-labelledby={id} className="min-w-0 space-y-3">
      <div>
        <h2 id={id} className="typography-subtitle">{title}</h2>
        <p className="mt-1 typography-body text-TextFillColorSecondary">{description}</p>
      </div>
      {children}
    </section>
  )
}

const demoSurface = 'rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4'

function SyncStatusExample() {
  const [offline, setOffline] = useState(false)
  const simulateRef = useRef<HTMLButtonElement>(null)

  return (
    <NotificationExample
      id="notification-sync-status"
      title="Sync interruption"
      description="Keep a workspace warning visible until the connection returns."
    >
      <div className={demoSurface}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="typography-body-strong">Workspace sync</p>
            <p role="status" className="mt-1 flex items-center gap-2 typography-caption text-TextFillColorSecondary">
              <InfoBadge color={offline ? 'caution' : 'success'} />
              {offline ? 'Paused' : 'Connected'}
            </p>
          </div>
          <Button
            ref={simulateRef}
            size="small"
            aria-disabled={offline}
            className="aria-disabled:text-TextFillColorDisabled"
            onClick={() => setOffline(true)}
          >
            Simulate connection loss
          </Button>
        </div>
        <motion.div
          className={offline ? 'relative mt-3' : 'relative'}
          initial={false}
          animate={{ opacity: offline ? 1 : 0 }}
          transition={{ duration: 0.083, ease: 'linear' }}
        >
          <InfoBar
            open={offline}
            severity="warning"
            title="Sync paused"
            message="Your changes will sync when you reconnect."
            closable={false}
            action={(
              <Button size="small" startIcon={<RefreshIcon />} onClick={() => {
                setOffline(false)
                simulateRef.current?.focus()
              }}>
                Reconnect
              </Button>
            )}
          />
        </motion.div>
      </div>
    </NotificationExample>
  )
}

function ArchiveExample() {
  const [archived, setArchived] = useState(false)
  const archiveButtonRef = useRef<HTMLButtonElement>(null)
  const { show, dismiss } = Toast.useManager()

  useEffect(() => () => dismiss(archiveToastId), [dismiss])

  function toggleArchive() {
    if (archived) {
      setArchived(false)
      dismiss(archiveToastId)
      return
    }

    setArchived(true)
    show({
      id: archiveToastId,
      title: 'Report archived',
      body: 'The weekly report moved to Archive.',
      intent: 'success',
      dismissible: true,
      footerActions: [{
        label: 'Undo',
        onClick: (dismissToast) => {
          setArchived(false)
          dismissToast()
          archiveButtonRef.current?.focus()
        },
      }],
    })
  }

  return (
    <NotificationExample
      id="notification-archive"
      title="Archive with Undo"
      description="Confirm a completed action and let the user reverse it from the toast."
    >
      <div className={demoSurface}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-sm bg-SubtleFillColorSecondary text-TextFillColorSecondary">
              <FolderIcon />
            </span>
            <div>
              <p className="typography-body-strong">Weekly report</p>
              <p role="status" className="mt-1 typography-caption text-TextFillColorSecondary">{archived ? 'In Archive' : 'In Projects'}</p>
            </div>
          </div>
          <Button ref={archiveButtonRef} size="small" onClick={toggleArchive}>
            {archived ? 'Restore report' : 'Archive report'}
          </Button>
        </div>
      </div>
    </NotificationExample>
  )
}

function NotificationCenterExample() {
  const [items, setItems] = useState(sampleNotifications)
  const centerHeadingRef = useRef<HTMLHeadingElement>(null)
  const { show, dismiss } = AppNotification.useManager()

  useEffect(() => () => dismiss(exportPopupId), [dismiss])

  function simulateExport() {
    setItems((current) => [exportNotification, ...current.filter(({ id }) => id !== exportNotification.id)])
    show({
      id: exportPopupId,
      appName: 'Projects',
      title: exportNotification.title,
      message: exportNotification.message,
      actions: (dismissPopup) => (
        <Button size="small" onClick={() => {
          dismissPopup()
          centerHeadingRef.current?.focus()
        }}>
          View notifications
        </Button>
      ),
    })
  }

  return (
    <NotificationExample
      id="notification-center"
      title="Notification center"
      description="Keep a history of updates so users can return to them after the pop-up is dismissed."
    >
      <Button onClick={simulateExport}>Simulate completed export</Button>
      <NotificationCenter
        items={items}
        headingRef={centerHeadingRef}
        onReadChange={(id, read) => setItems((current) => current.map((item) => (
          item.id === id ? { ...item, read } : item
        )))}
        onMarkAllRead={() => setItems((current) => current.map((item) => ({ ...item, read: true })))}
      />
      <GalleryExample summary="Notification center React example">{notificationCenterExample}</GalleryExample>
    </NotificationExample>
  )
}

export function NotificationPage() {
  return (
    <div className="@container space-y-8">
      <GalleryHeader
        title="Notification"
        description="Explore inline status, feedback with Undo, and a notification history. Press F6 to reach an open pop-up with the keyboard."
        sources={notificationSources}
      />
      <div className="grid items-start gap-6 @min-[42rem]:grid-cols-2">
        <SyncStatusExample />
        <ArchiveExample />
      </div>
      <NotificationCenterExample />
    </div>
  )
}
