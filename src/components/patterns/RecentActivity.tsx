import { cva } from 'class-variance-authority'
import { motion, useReducedMotion } from 'motion/react'
import { useId, useRef, useState, type ReactNode } from 'react'
import { Card } from '@/components/blocks/Card'
import { Timeline } from '@/components/blocks/Timeline'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { ClockIcon } from '@/components/icons/ClockIcon'
import { Avatar } from '@/components/primitives/Avatar'
import { Button } from '@/components/primitives/Button'
import { InfoBadge } from '@/components/primitives/InfoBadge'
import { ScrollView } from '@/components/primitives/ScrollView'

export type RecentActivityEntry = {
  id: string
  title: string
  description?: string
  time: { label: string; dateTime: string }
  actor?: { name: string; photo?: string }
  icon?: ReactNode
}

export type RecentActivityGroup = {
  id: string
  label: string
  items: readonly RecentActivityEntry[]
}

type ActivityCardProps = { title?: string; className?: string }

export type RecentActivityListProps = ActivityCardProps & {
  /** Supply events in the order they should appear. */
  items: readonly RecentActivityEntry[]
}

export type RecentActivityTimelineProps = ActivityCardProps & {
  groups: readonly RecentActivityGroup[]
}

export type RecentActivityInboxProps = ActivityCardProps & {
  items: readonly (RecentActivityEntry & { unread?: boolean })[]
  onMarkAllRead: () => void
}

const rowStyles = cva('relative flex items-start gap-3 px-4 py-3 typography-body', {
  variants: {
    unread: {
      true: 'bg-AccentFillColorDefault/7',
      false: '',
    },
  },
})

function ActivityRows({ items }: { items: RecentActivityInboxProps['items'] }) {
  return (
    <ol role="list" className="divide-y divide-DividerStrokeColorDefault">
      {items.map(({ id, title, description, time, actor, icon, unread }) => (
        <li key={id} className={rowStyles({ unread: Boolean(unread) })}>
          {actor ? (
            <Avatar aria-hidden="true" name={actor.name} src={actor.photo} size="medium" />
          ) : (
            <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-lg border border-CardStrokeColorDefault bg-SubtleFillColorSecondary text-TextFillColorSecondary">
              {icon ?? <ClockIcon />}
            </span>
          )}
          <div className="min-w-0 flex-1 wrap-anywhere">
            <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <p className="typography-body-strong">
                {unread && <><InfoBadge className="me-2" /><span className="sr-only">Unread: </span></>}
                {title}
              </p>
              <time dateTime={time.dateTime} className="typography-caption text-TextFillColorSecondary">{time.label}</time>
            </div>
            {description && <p className="mt-1 typography-caption text-TextFillColorSecondary">{description}</p>}
          </div>
        </li>
      ))}
    </ol>
  )
}

function ActivityEmpty({ children }: { children: ReactNode }) {
  return <p className="px-4 py-6 typography-body text-TextFillColorSecondary">{children}</p>
}

export function RecentActivityList({ title = 'Recent activity', items, className }: RecentActivityListProps) {
  const headingId = useId()

  return (
    <Card role="region" aria-labelledby={headingId} className={className}>
      <Card.Title id={headingId} className="border-b border-DividerStrokeColorDefault py-3 typography-subtitle">{title}</Card.Title>
      <ScrollView orientation="vertical" aria-label="Recent entries" className="max-h-80 rounded-b-lg">
        {items.length > 0 ? <ActivityRows items={items} /> : <ActivityEmpty>No activity yet.</ActivityEmpty>}
      </ScrollView>
    </Card>
  )
}

export function RecentActivityTimeline({ title = 'Activity timeline', groups, className }: RecentActivityTimelineProps) {
  const headingId = useId()
  const populatedGroups = groups.filter(({ items }) => items.length > 0)

  return (
    <Card role="region" aria-labelledby={headingId} className={className}>
      <Card.Title id={headingId} className="border-b border-DividerStrokeColorDefault py-3 typography-subtitle">{title}</Card.Title>
      <ScrollView orientation="vertical" aria-label="Timeline entries" className="max-h-96 rounded-b-lg">
        {populatedGroups.length > 0 ? (
          <div className="space-y-4 p-4">
            {populatedGroups.map(({ id, label, items }) => (
              <div key={id}>
                <h3 className="mb-3 flex items-center gap-3 typography-body-strong text-TextFillColorSecondary after:h-px after:flex-1 after:bg-DividerStrokeColorDefault">{label}</h3>
                <Timeline.Root aria-label={label}>
                  {items.map(({ id: itemId, title: itemTitle, description, time, icon }) => (
                    <Timeline.Item key={itemId} indicator={icon}>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <p className="typography-body-strong">{itemTitle}</p>
                        <Timeline.Date dateTime={time.dateTime}>{time.label}</Timeline.Date>
                      </div>
                      {description && <Timeline.Content className="typography-caption">{description}</Timeline.Content>}
                    </Timeline.Item>
                  ))}
                </Timeline.Root>
              </div>
            ))}
          </div>
        ) : <ActivityEmpty>No activity yet.</ActivityEmpty>}
      </ScrollView>
    </Card>
  )
}

export function RecentActivityInbox({ title = 'Activity inbox', items, onMarkAllRead, className }: RecentActivityInboxProps) {
  const headingId = useId()
  const entriesId = useId()
  const viewportRef = useRef<HTMLDivElement>(null)
  const [unreadOnly, setUnreadOnly] = useState(false)
  const reduceMotion = useReducedMotion()
  const unreadItems = items.filter(({ unread }) => unread)
  const visibleItems = unreadOnly ? unreadItems : items
  const hasUnread = unreadItems.length > 0

  function changeFilter(nextUnreadOnly: boolean) {
    if (nextUnreadOnly === unreadOnly) return
    setUnreadOnly(nextUnreadOnly)
    viewportRef.current?.scrollTo({ top: 0 })
  }

  return (
    <Card role="region" aria-labelledby={headingId} className={className}>
      <header className="space-y-3 border-b border-DividerStrokeColorDefault p-4">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div>
            <h2 id={headingId} className="typography-subtitle wrap-anywhere">{title}</h2>
            <p role="status" className="mt-1 typography-caption text-TextFillColorSecondary">{unreadItems.length} unread</p>
          </div>
          <Button
            size="small"
            variant="subtle"
            startIcon={<CheckIcon />}
            aria-disabled={!hasUnread}
            className="aria-disabled:[--button-hover-fill:transparent] aria-disabled:[--button-pressed-fill:transparent] aria-disabled:[--button-text:var(--color-TextFillColorDisabled)]"
            onClick={() => { if (hasUnread) onMarkAllRead() }}
          >
            Mark all as read
          </Button>
        </div>
        <div role="group" aria-label="Filter activity" className="flex flex-wrap gap-2">
          <Button size="small" variant={unreadOnly ? 'subtle' : 'standard'} aria-pressed={!unreadOnly} aria-controls={entriesId} onClick={() => changeFilter(false)}>
            All activity
          </Button>
          <Button size="small" variant={unreadOnly ? 'standard' : 'subtle'} aria-pressed={unreadOnly} aria-controls={entriesId} onClick={() => changeFilter(true)}>
            Unread only
          </Button>
        </div>
      </header>
      <ScrollView ref={viewportRef} id={entriesId} orientation="vertical" aria-label="Inbox entries" className="max-h-72 rounded-b-lg">
        <motion.div
          key={`${unreadOnly}-${visibleItems.length === 0}`}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.083, ease: 'linear' }}
        >
          {visibleItems.length > 0 ? (
            <ActivityRows items={visibleItems} />
          ) : <ActivityEmpty>{unreadOnly ? 'No unread activity.' : 'No activity yet.'}</ActivityEmpty>}
        </motion.div>
      </ScrollView>
    </Card>
  )
}
