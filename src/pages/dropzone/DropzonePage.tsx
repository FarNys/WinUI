import { useState } from 'react'
import { Dropzone, type DropzoneProps, type DropzoneSelection } from '@/components/blocks/Dropzone'
import { InfoBar } from '@/components/primitives/InfoBar'
import { GalleryLayout } from '@/pages/GalleryLayout'
import { dropzoneExample, dropzoneSamples, dropzoneSource } from './dropzonePageData'

function DropzoneSample({ label, props }: { label: string; props: Omit<DropzoneProps, 'onFilesSelect'> }) {
  const [selection, setSelection] = useState<DropzoneSelection>()
  const names = selection?.files.map(file => file.name).join(', ')
  const error = selection?.errors.join(' ')

  return (
    <section aria-label={label} className="grid min-w-0 grid-cols-1 gap-3 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4">
      <h2 className="typography-subtitle">{label}</h2>
      <Dropzone {...props} onFilesSelect={setSelection} />
      <p role="status" className={names ? 'typography-body wrap-anywhere' : 'sr-only'}>{names}</p>
      <InfoBar open={Boolean(error)} severity="error" closable={false} message={error} />
    </section>
  )
}

export function DropzonePage() {
  return (
    <GalleryLayout
      title="Dropzone"
      description="Let people drop local files or select them through the file picker. Set file types, size limits, and whether to accept multiple files."
      source={dropzoneSource}
      sourceLabel="Windows drag and drop"
      example={dropzoneExample}
    >
      <div className="grid grid-cols-1 gap-4">
        {dropzoneSamples.map(sample => <DropzoneSample key={sample.label} {...sample} />)}
      </div>
    </GalleryLayout>
  )
}
