import type { TransferQueueProps } from '@/components/patterns/TransferQueue'

export type TransferQueueSample = Omit<TransferQueueProps, 'onAction' | 'className'> & {
  id: string
  heading: string
}

export const transferQueueSources = [
  { label: 'WinUI Gallery ProgressBar', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/ProgressBar/ProgressBarPage.xaml' },
  { label: 'Windows progress controls', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/progress-controls' },
]

export const transferQueueSamples: readonly TransferQueueSample[] = [
  {
    id: 'upload',
    heading: 'Upload queue',
    title: 'Project uploads',
    direction: 'upload',
    location: 'Shared workspace / Brand refresh',
    items: [
      { id: 'brand-kit', name: 'Brand kit.fig', sizeMb: 48, status: 'transferring', progress: 42 },
      { id: 'product-shots', name: 'Product shots.zip', sizeMb: 124, status: 'queued', progress: 0 },
      { id: 'usage-guide', name: 'Usage guide.pdf', sizeMb: 2.4, status: 'completed', progress: 100 },
    ],
  },
  {
    id: 'download',
    heading: 'Compact download panel',
    title: 'Downloads',
    direction: 'download',
    variant: 'compact',
    location: 'Saved to your Downloads folder',
    items: [
      { id: 'offline-maps', name: 'Offline maps.zip', sizeMb: 246, status: 'paused', progress: 68 },
      { id: 'color-profile', name: 'Color profiles.zip', sizeMb: 18.5, status: 'failed', progress: 24, error: 'Connection lost. Try again.' },
      { id: 'release-notes', name: 'Release notes.pdf', sizeMb: 0.84, status: 'completed', progress: 100 },
    ],
  },
  {
    id: 'sync',
    heading: 'Batch sync',
    title: 'Studio archive',
    direction: 'sync',
    variant: 'batch',
    location: 'Local archive → Team drive',
    items: [
      { id: 'interviews', name: 'Interview recordings.zip', sizeMb: 486, status: 'transferring', progress: 32 },
      { id: 'exports', name: 'Illustration exports.zip', sizeMb: 84, status: 'queued', progress: 0 },
      { id: 'transcript', name: 'Interview transcript.docx', sizeMb: 0.36, status: 'queued', progress: 0 },
      { id: 'research', name: 'Research notes.pdf', sizeMb: 3.2, status: 'completed', progress: 100 },
      { id: 'prototype', name: 'Prototype captures.zip', sizeMb: 96, status: 'completed', progress: 100 },
    ],
  },
]

export const transferQueueExample = `import { TransferQueue, type TransferQueueProps } from '@/components/patterns/TransferQueue'

type SyncPanelProps = Pick<TransferQueueProps, 'items' | 'onAction'>

export function SyncPanel({ items, onAction }: SyncPanelProps) {
  return (
    <TransferQueue
      title="Studio archive"
      location="Local archive → Team drive"
      direction="sync"
      variant="batch"
      items={items}
      onAction={onAction}
    />
  )
}`
