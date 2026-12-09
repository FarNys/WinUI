import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { motion, useReducedMotion } from 'motion/react'
import { useCallback, useId, useRef, type ReactNode } from 'react'
import { ArrowUpIcon } from '@/components/icons/ArrowUpIcon'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { ClockIcon } from '@/components/icons/ClockIcon'
import { DismissIcon } from '@/components/icons/DismissIcon'
import { FolderIcon } from '@/components/icons/FolderIcon'
import { PauseIcon } from '@/components/icons/PauseIcon'
import { PlayIcon } from '@/components/icons/PlayIcon'
import { RefreshIcon } from '@/components/icons/RefreshIcon'
import { Badge, type BadgeProps } from '@/components/primitives/Badge'
import { Button } from '@/components/primitives/Button'
import { ProgressBar } from '@/components/primitives/ProgressBar'
import { ScrollView } from '@/components/primitives/ScrollView'

export type TransferStatus = 'queued' | 'transferring' | 'paused' | 'failed' | 'completed' | 'canceled'

export type TransferItem = {
  id: string
  name: string
  sizeMb: number
  status: TransferStatus
  /** Percentage transferred, from 0 to 100. */
  progress: number
  error?: string
}

export type TransferQueueAction =
  | { type: 'pause' | 'resume' | 'retry' | 'cancel' | 'remove'; id: string }
  | { type: 'pause-all' | 'resume-all' | 'clear-finished' }

const queueStyles = cva('min-w-0 rounded-lg border border-CardStrokeColorDefault', {
  variants: {
    variant: {
      standard: 'bg-CardBackgroundFillColorDefault',
      compact: 'bg-SolidBackgroundFillColorTertiary shadow-sm',
      batch: 'bg-CardBackgroundFillColorDefault',
    },
  },
  defaultVariants: { variant: 'standard' },
})

const rowStyles = cva('grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto] items-start border-b border-DividerStrokeColorDefault last:border-b-0', {
  variants: {
    variant: {
      standard: 'gap-3 px-4 py-3',
      compact: 'gap-2 px-3 py-2',
      batch: 'gap-3 px-4 py-3',
    },
  },
})

type TransferQueueVariant = NonNullable<VariantProps<typeof queueStyles>['variant']>
type TransferDirection = 'upload' | 'download' | 'sync'

export type TransferQueueProps = {
  title: string
  location: string
  direction: TransferDirection
  variant?: TransferQueueVariant
  items: readonly TransferItem[]
  onAction: (action: TransferQueueAction) => void
  className?: string
}

const directionLabels = { upload: 'Uploading', download: 'Downloading', sync: 'Syncing' }
const statuses = {
  queued: { label: 'Queued', color: 'informative', icon: <ClockIcon /> },
  transferring: { label: 'Transferring', color: 'brand' },
  paused: { label: 'Paused', color: 'warning' },
  failed: { label: 'Failed', color: 'danger' },
  completed: { label: 'Completed', color: 'success', icon: <CheckIcon /> },
  canceled: { label: 'Canceled', color: 'informative' },
} satisfies Record<TransferStatus, { label: string; color: BadgeProps['color']; icon?: ReactNode }>

const rowActions = {
  queued: { type: 'resume', label: 'Start', icon: <PlayIcon /> },
  transferring: { type: 'pause', label: 'Pause', icon: <PauseIcon /> },
  paused: { type: 'resume', label: 'Resume', icon: <PlayIcon /> },
  failed: { type: 'retry', label: 'Retry', icon: <RefreshIcon /> },
  completed: { type: 'remove', label: 'Remove', icon: <DismissIcon /> },
  canceled: { type: 'remove', label: 'Remove', icon: <DismissIcon /> },
} as const

function isFinished(status: TransferStatus) {
  return status === 'completed' || status === 'canceled'
}

function DirectionIcon({ direction, className }: { direction: TransferDirection; className: string }) {
  if (direction === 'sync') return <RefreshIcon className={className} />
  return <ArrowUpIcon className={cn(className, direction === 'download' && 'rotate-180')} />
}

function TransferRow({ item, direction, variant, onAction, onRemove }: {
  item: TransferItem
  direction: TransferDirection
  variant: TransferQueueVariant
  onAction: TransferQueueProps['onAction']
  onRemove: () => void
}) {
  const primaryRef = useRef<HTMLButtonElement>(null)
  const cancelRef = useCallback((button: HTMLButtonElement | null) => {
    if (!button) return
    return () => {
      if (button === button.ownerDocument.activeElement) primaryRef.current?.focus()
    }
  }, [])
  const reducedMotion = useReducedMotion()
  const compact = variant === 'compact'
  const finished = isFinished(item.status)
  const status: { label: string; color: BadgeProps['color']; icon?: ReactNode } = statuses[item.status]
  const action = rowActions[item.status]
  const showProgress = !finished && item.status !== 'queued'
  const statusLabel = item.status === 'transferring' ? directionLabels[direction] : status.label

  return (
    <li className={rowStyles({ variant })}>
      <span className={cn('grid shrink-0 place-items-center rounded-md bg-ControlAltFillColorSecondary text-TextFillColorSecondary', compact ? 'size-7' : 'size-9')}>
        <DirectionIcon direction={direction} className="size-4" />
      </span>
      <div className="grid min-w-0 gap-1">
        <p className="typography-body-strong wrap-anywhere">{item.name}</p>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 typography-caption text-TextFillColorSecondary">
          <span>{item.sizeMb < 1 ? `${Math.round(item.sizeMb * 1000)} KB` : `${item.sizeMb} MB`}</span>
          <motion.span key={item.status} initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.083, ease: 'linear' }}>
            <Badge variant="tint" shape="rounded" size="xsmall" color={status.color} startIcon={status.icon}>
              {statusLabel}
            </Badge>
          </motion.span>
          {showProgress && item.status !== 'failed' && (
            <span className="tabular-nums" aria-hidden="true">{Math.floor(item.progress)}%</span>
          )}
        </div>
        {showProgress && (
          <ProgressBar
            aria-label={`Progress for ${item.name}`}
            value={item.progress}
            state={item.status === 'failed' ? 'error' : item.status === 'paused' ? 'paused' : 'running'}
            className="my-1"
          />
        )}
        {item.status === 'failed' && item.error && (
          <p className="typography-caption wrap-anywhere text-SystemFillColorCritical">{item.error}</p>
        )}
      </div>
      <div className="flex gap-0.5">
        <Button
          ref={primaryRef}
          variant="subtle"
          size="small"
          aria-label={`${action.label} ${item.name}`}
          title={action.label}
          icon={action.icon}
          onClick={() => {
            if (finished) onRemove()
            onAction({ type: action.type, id: item.id })
          }}
        />
        {!finished && (
          <Button
            ref={cancelRef}
            variant="subtle"
            size="small"
            aria-label={`Cancel ${item.name}`}
            title="Cancel"
            icon={<DismissIcon />}
            onClick={() => {
              primaryRef.current?.focus()
              onAction({ type: 'cancel', id: item.id })
            }}
          />
        )}
      </div>
    </li>
  )
}

export function TransferQueue({ title, location, direction, variant = 'standard', items, onAction, className }: TransferQueueProps) {
  const titleId = useId()
  const titleRef = useRef<HTMLHeadingElement>(null)
  const compact = variant === 'compact'
  const batch = variant === 'batch'
  const counts = { queued: 0, transferring: 0, paused: 0, failed: 0, completed: 0, canceled: 0 }
  let totalSize = 0
  let transferredSize = 0

  for (const item of items) {
    counts[item.status]++
    if (item.status !== 'canceled') {
      totalSize += item.sizeMb
      transferredSize += item.sizeMb * (item.status === 'completed' ? 100 : item.progress)
    }
  }

  const totalProgress = totalSize > 0 ? Math.round(transferredSize / totalSize) : 0
  const summary = Object.entries({
    active: counts.transferring,
    queued: counts.queued,
    paused: counts.paused,
    failed: counts.failed,
    complete: counts.completed,
    canceled: counts.canceled,
  }).filter(([, count]) => count > 0).map(([label, count]) => `${count} ${label}`).join(' · ')
  const canPause = counts.transferring + counts.queued > 0
  const canResume = counts.paused > 0
  const canClear = counts.completed + counts.canceled > 0

  return (
    <section aria-labelledby={titleId} className={cn(queueStyles({ variant }), className)}>
      <header className={cn('flex flex-wrap items-center justify-between gap-3 border-b border-DividerStrokeColorDefault', compact ? 'px-3 py-2' : 'p-4')}>
        <div className="flex min-w-0 items-center gap-3">
          <span className={cn('grid shrink-0 place-items-center rounded-md bg-SubtleFillColorSecondary text-AccentTextFillColorPrimary', compact ? 'size-8' : 'size-10')}>
            <DirectionIcon direction={direction} className="size-5" />
          </span>
          <div className="min-w-0">
            <h3 id={titleId} ref={titleRef} tabIndex={-1} className={cn('rounded-sm wrap-anywhere focus-visible:outline-2 focus-visible:outline-FocusStrokeColorOuter', compact ? 'typography-body-strong' : 'typography-subtitle')}>
              {title}
            </h3>
            <p className="typography-caption wrap-anywhere text-TextFillColorSecondary">{location}</p>
          </div>
        </div>
        {batch && (
          <Button
            size="small"
            aria-disabled={!canPause && !canResume}
            className="aria-disabled:opacity-50"
            startIcon={canPause ? <PauseIcon /> : <PlayIcon />}
            onClick={() => {
              if (canPause || canResume) onAction({ type: canPause ? 'pause-all' : 'resume-all' })
            }}
          >
            {canPause ? 'Pause all' : 'Resume all'}
          </Button>
        )}
      </header>

      {batch && totalSize > 0 && (
        <div className="grid gap-2 border-b border-DividerStrokeColorDefault bg-ControlAltFillColorSecondary p-4">
          <div className="flex items-center justify-between gap-2 typography-body-strong">
            <span>Batch progress</span>
            <span className="tabular-nums" aria-hidden="true">{totalProgress}%</span>
          </div>
          <ProgressBar aria-label="Batch progress" value={totalProgress} state={counts.failed && !canPause ? 'error' : !canPause && canResume ? 'paused' : 'running'} />
        </div>
      )}

      {items.length > 0 ? (
        <ScrollView orientation="vertical" aria-label={`${title} files`} className={compact ? 'max-h-60' : 'max-h-72'}>
          <ul className="m-0 list-none p-0" role="list">
            {items.map(item => (
              <TransferRow key={item.id} item={item} direction={direction} variant={variant} onAction={onAction} onRemove={() => titleRef.current?.focus()} />
            ))}
          </ul>
        </ScrollView>
      ) : (
        <div className="grid min-h-28 place-content-center justify-items-center gap-2 p-4 text-TextFillColorSecondary">
          <FolderIcon className="size-6" />
          <p className="typography-body">No transfers in the queue</p>
        </div>
      )}

      <footer className={cn('flex min-h-12 flex-wrap items-center justify-between gap-2 border-t border-DividerStrokeColorDefault py-2', compact ? 'px-3' : 'px-4')}>
        <p role="status" className="typography-caption text-TextFillColorSecondary">{summary || '0 transfers'}</p>
        <Button
          variant="subtle"
          size="small"
          aria-disabled={!canClear}
          className="aria-disabled:opacity-50"
          onClick={() => { if (canClear) onAction({ type: 'clear-finished' }) }}
        >
          Clear finished
        </Button>
      </footer>
    </section>
  )
}
