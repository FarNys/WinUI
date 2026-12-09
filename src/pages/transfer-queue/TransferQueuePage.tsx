import { useEffect, useState } from 'react'
import { TransferQueue, type TransferItem, type TransferQueueAction } from '@/components/patterns/TransferQueue'
import { Button } from '@/components/primitives/Button'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { transferQueueExample, transferQueueSamples, transferQueueSources, type TransferQueueSample } from './transferQueuePageData'

function advanceTransfers(items: readonly TransferItem[]): readonly TransferItem[] {
  const hasActive = items.some(item => item.status === 'transferring')
  const nextId = hasActive ? undefined : items.find(item => item.status === 'queued')?.id

  return items.map(item => {
    if (item.id === nextId) return { ...item, status: 'transferring' }
    if (item.status !== 'transferring') return item

    const progress = Math.min(100, item.progress + 5)
    return { ...item, progress, status: progress === 100 ? 'completed' : 'transferring' }
  })
}

function applyAction(items: readonly TransferItem[], action: TransferQueueAction): readonly TransferItem[] {
  switch (action.type) {
    case 'pause-all':
      return items.map(item => item.status === 'transferring' || item.status === 'queued' ? { ...item, status: 'paused' } : item)
    case 'resume-all':
      return items.map(item => item.status === 'paused' ? { ...item, status: 'queued' } : item)
    case 'clear-finished':
      return items.filter(item => item.status !== 'completed' && item.status !== 'canceled')
    case 'remove':
      return items.filter(item => item.id !== action.id || (item.status !== 'completed' && item.status !== 'canceled'))
    default:
      return items.map(item => {
        if (item.id !== action.id || item.status === 'completed' || item.status === 'canceled') return item
        switch (action.type) {
          case 'pause': return item.status === 'transferring' ? { ...item, status: 'paused' } : item
          case 'resume': return item.status === 'queued' || item.status === 'paused' ? { ...item, status: 'transferring' } : item
          case 'retry': return item.status === 'failed' ? { ...item, status: 'transferring', progress: 0, error: undefined } : item
          case 'cancel': return { ...item, status: 'canceled' }
          default: return item
        }
      })
  }
}

function TransferQueueDemo({ sample }: { sample: TransferQueueSample }) {
  const [items, setItems] = useState(sample.items)
  const [running, setRunning] = useState(false)
  const canAdvance = items.some(item => item.status === 'transferring' || item.status === 'queued')
  const titleId = `${sample.id}-queue-example`

  useEffect(() => {
    if (!running || !canAdvance) return
    const timer = window.setInterval(() => setItems(advanceTransfers), 700)
    return () => window.clearInterval(timer)
  }, [running, canAdvance])

  function handleAction(action: TransferQueueAction) {
    setItems(current => applyAction(current, action))
    if (action.type === 'resume' || action.type === 'retry' || action.type === 'resume-all') setRunning(true)
  }

  function reset() {
    setRunning(false)
    setItems(sample.items)
  }

  return (
    <section aria-labelledby={titleId} className={sample.variant === 'batch' ? 'min-w-0 space-y-3 xl:col-span-2' : 'min-w-0 space-y-3'}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id={titleId} className="typography-subtitle">{sample.heading}</h2>
        <div className="flex flex-wrap gap-1">
          {sample.id !== 'download' && (
            <Button
              variant="subtle"
              size="small"
              aria-disabled={running || !canAdvance}
              className="aria-disabled:opacity-50"
              onClick={() => { if (!running && canAdvance) setRunning(true) }}
            >
              Run demo
            </Button>
          )}
          <Button variant="subtle" size="small" onClick={reset}>Reset demo</Button>
        </div>
      </div>
      <TransferQueue
        title={sample.title}
        direction={sample.direction}
        location={sample.location}
        variant={sample.variant}
        items={items}
        onAction={handleAction}
      />
    </section>
  )
}

export function TransferQueuePage() {
  return (
    <div className="space-y-6">
      <GalleryHeader
        title="Transfer Queue"
        description="Track file uploads, downloads, and sync jobs. The examples simulate transfer progress in your browser."
        sources={transferQueueSources}
      />
      <div className="grid grid-cols-1 items-start gap-x-6 gap-y-8 xl:grid-cols-2">
        {transferQueueSamples.map(sample => <TransferQueueDemo key={sample.id} sample={sample} />)}
      </div>
      <GalleryExample notes={<p>Pass transfer items from your application and handle queue commands in <code>onAction</code>.</p>}>
        {transferQueueExample}
      </GalleryExample>
    </div>
  )
}
