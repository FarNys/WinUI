import { cn } from 'cn'
import { useId, type Ref } from 'react'
import { Button } from '@/components/primitives/Button'
import { InfoBadge } from '@/components/primitives/InfoBadge'
import { ScrollView } from '@/components/primitives/ScrollView'

export type NotificationCenterItem = {
  id: string
  title: string
  message: string
  source: string
  read: boolean
}

type NotificationCenterProps = {
  items: readonly NotificationCenterItem[]
  onReadChange: (id: string, read: boolean) => void
  onMarkAllRead: () => void
  headingRef?: Ref<HTMLHeadingElement>
}

export function NotificationCenter({ items, onReadChange, onMarkAllRead, headingRef }: NotificationCenterProps) {
  const headingId = useId()
  const unreadCount = items.filter(({ read }) => !read).length

  return (
    <section aria-labelledby={headingId} className="min-w-0 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-CardStrokeColorDefault px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <h3 ref={headingRef} id={headingId} tabIndex={-1} className="rounded-sm typography-body-strong focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">
            Notifications
          </h3>
          <span role="status" className="inline-flex items-center gap-1">
            <InfoBadge value={unreadCount} color={unreadCount ? 'attention' : 'informational'} />
            <span className="typography-caption text-TextFillColorSecondary">unread</span>
          </span>
        </div>
        <Button
          variant="subtle"
          size="small"
          aria-disabled={unreadCount === 0}
          className="aria-disabled:text-TextFillColorDisabled"
          onClick={() => { if (unreadCount) onMarkAllRead() }}
        >
          Mark all as read
        </Button>
      </header>
      {items.length > 0 ? (
        <ScrollView orientation="vertical" aria-label="Notification history" className="max-h-60 rounded-b-lg">
          <ul className="divide-y divide-CardStrokeColorDefault">
            {items.map(({ id, title, message, source, read }) => (
              <li
                key={id}
                className={cn(
                  'flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3 motion-safe:transition-colors motion-safe:duration-[83ms]',
                  !read && 'bg-SubtleFillColorSecondary',
                )}
              >
                <div className="min-w-0 flex-[1_1_12rem] wrap-anywhere">
                  <p className="flex items-center gap-2 typography-body-strong">
                    <span className="inline-flex w-2 shrink-0" aria-hidden="true">{!read && <InfoBadge />}</span>
                    <span>{title}</span>
                  </p>
                  <p className="ps-4 typography-body text-TextFillColorSecondary">{message}</p>
                  <p className="mt-1 ps-4 typography-caption text-TextFillColorSecondary">{source}</p>
                </div>
                <Button
                  variant="subtle"
                  size="small"
                  className="ms-4"
                  aria-label={`${read ? 'Mark unread' : 'Mark as read'}: ${title}`}
                  onClick={() => onReadChange(id, !read)}
                >
                  {read ? 'Mark unread' : 'Mark as read'}
                </Button>
              </li>
            ))}
          </ul>
        </ScrollView>
      ) : (
        <p className="px-4 py-5 typography-body text-TextFillColorSecondary">No notifications yet.</p>
      )}
    </section>
  )
}
