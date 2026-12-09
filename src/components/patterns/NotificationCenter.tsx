import { cn } from 'cn'
import { useId, useRef, type ReactNode } from 'react'
import { Popover } from '@/components/blocks/Popover'
import { BellIcon } from '@/components/icons/BellIcon'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { UndoIcon } from '@/components/icons/UndoIcon'
import { Button } from '@/components/primitives/Button'
import { InfoBadge } from '@/components/primitives/InfoBadge'

export type NotificationCenterItem = {
  id: string
  title: string
  message: string
  source: string
  read: boolean
  leading?: ReactNode
}

const appearances = {
  standard: {
    panel: 'w-96',
    list: 'divide-y divide-DividerStrokeColorDefault',
    row: 'px-4 py-3',
    unread: 'bg-SubtleFillColorSecondary',
  },
  cards: {
    panel: 'w-[26rem]',
    list: 'space-y-2 p-3',
    row: 'rounded-md border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-3 @max-[20rem]:grid @max-[20rem]:grid-cols-[auto_minmax(0,1fr)]',
    unread: 'bg-SystemFillColorAttentionBackground',
  },
  compact: {
    panel: 'w-80',
    list: 'divide-y divide-DividerStrokeColorDefault',
    row: 'items-center px-3 py-2',
    unread: 'bg-SubtleFillColorSecondary',
  },
} as const

type NotificationCenterProps = {
  items: readonly NotificationCenterItem[]
  onReadChange: (id: string, read: boolean) => void
  onMarkAllRead: () => void
  open?: boolean
  onOpenChange?: (open: boolean) => void
  variant?: keyof typeof appearances
}

export function NotificationCenter({ items, onReadChange, onMarkAllRead, open, onOpenChange, variant = 'standard' }: NotificationCenterProps) {
  const triggerId = useId()
  const titleRef = useRef<HTMLHeadingElement>(null)
  const unreadCount = items.filter(({ read }) => !read).length
  const styles = appearances[variant]
  const triggerLabel = unreadCount ? `Notifications, ${unreadCount} unread` : 'Notifications'

  return (
    <Popover.Root open={open} onOpenChange={onOpenChange} triggerId={triggerId}>
      <span className="relative inline-flex shrink-0">
        <Popover.Trigger
          id={triggerId}
          render={variant === 'cards' ? (
            <Button startIcon={<BellIcon />} aria-label={triggerLabel}>
              Notifications
            </Button>
          ) : (
            <Button
              variant={variant === 'compact' ? 'standard' : 'subtle'}
              size={variant === 'compact' ? 'medium' : 'large'}
              icon={<BellIcon />}
              aria-label={triggerLabel}
              className={variant === 'standard' ? '[&>[data-slot=button-icon]]:size-5' : undefined}
            />
          )}
        />
        {unreadCount > 0 && (
          <InfoBadge aria-hidden="true" value={unreadCount} className="pointer-events-none absolute -end-1 top-0" />
        )}
      </span>
      <Popover.Content
        align="end"
        sideOffset={8}
        collisionAvoidance={{ side: 'flip', align: 'shift', fallbackAxisSide: 'none' }}
        initialFocus={titleRef}
        className={cn(styles.panel, '@container max-h-[min(19rem,var(--available-height))] bg-SolidBackgroundFillColorQuarternary')}
        contentClassName="p-0"
      >
        <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-2 rounded-t-lg border-b border-DividerStrokeColorDefault bg-SolidBackgroundFillColorQuarternary px-4 py-3">
          <Popover.Title ref={titleRef} tabIndex={-1} className="typography-subtitle focus:outline-none">Notifications</Popover.Title>
          <span role="status" className="sr-only">{unreadCount} unread</span>
          {items.length > 0 && (
            <Button
              variant="subtle"
              size="small"
              aria-disabled={unreadCount === 0}
              className="aria-disabled:text-TextFillColorDisabled"
              onClick={() => { if (unreadCount) onMarkAllRead() }}
            >
              Mark all as read
            </Button>
          )}
        </div>
        {items.length > 0 ? (
          <ul aria-label="Notification history" className={styles.list}>
            {items.map(({ id, title, message, source, read, leading }) => {
              const action = read ? 'Mark unread' : 'Mark as read'
              const actionLabel = `${action}: ${title}`
              const actionProps = {
                variant: 'subtle',
                size: 'xsmall',
                className: cn(
                  'shrink-0 [scroll-margin-block-start:5rem]',
                  variant === 'cards' && '@max-[20rem]:col-start-2 @max-[20rem]:justify-self-end',
                ),
                'aria-label': actionLabel,
                onClick: () => onReadChange(id, !read),
              } as const

              return (
                <li
                  key={id}
                  className={cn('flex min-w-0 items-start gap-2 motion-safe:transition-colors motion-safe:duration-[83ms]', styles.row, !read && styles.unread)}
                >
                  {leading && <span aria-hidden="true" className="shrink-0">{leading}</span>}
                  <div className={cn('min-w-0 flex-1 wrap-anywhere', variant === 'cards' && '@max-[20rem]:col-start-2')}>
                    <p className="flex items-baseline gap-2 typography-body-strong">
                      <span className="inline-flex w-1 shrink-0 self-start pt-2" aria-hidden="true">{!read && <InfoBadge />}</span>
                      {title}
                    </p>
                    <p className={cn('ps-3 text-TextFillColorSecondary', variant === 'compact' ? 'typography-caption' : 'typography-body')}>{message}</p>
                    {variant !== 'compact' && <p className="mt-1 ps-3 typography-caption text-TextFillColorSecondary">{source}</p>}
                  </div>
                  {variant === 'compact' ? (
                    <Button {...actionProps} title={action} icon={read ? <UndoIcon /> : <CheckIcon />} />
                  ) : (
                    <Button {...actionProps}>{action}</Button>
                  )}
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="px-4 py-5 typography-body text-TextFillColorSecondary">No notifications yet.</p>
        )}
      </Popover.Content>
    </Popover.Root>
  )
}
