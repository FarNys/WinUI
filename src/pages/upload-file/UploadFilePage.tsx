import { useState } from 'react'
import { UploadFile } from '@/components/patterns/UploadFile'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { uploadFileSamples, uploadFileSources, type UploadFileSample } from './uploadFilePageData'

function UploadFileDemo({ sample }: { sample: UploadFileSample }) {
  const [files, setFiles] = useState<File[]>([])
  const titleId = `${sample.id}-title`
  const span = sample.options.variant === 'compact' ? 'lg:col-span-2' : ''

  return (
    <section aria-labelledby={titleId} className={`grid min-w-0 grid-cols-1 content-start gap-3 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4 ${span}`}>
      <h2 id={titleId} className="typography-subtitle">{sample.title}</h2>
      <UploadFile {...sample.options} files={files} onFilesChange={setFiles} />
      <GalleryExample>{sample.example}</GalleryExample>
    </section>
  )
}

export function UploadFilePage() {
  return (
    <div className="space-y-6">
      <GalleryHeader
        title="UploadFile"
        description="Drag files into a dropzone or browse to select them. File selections stay in your browser in these examples."
        sources={uploadFileSources}
      />
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {uploadFileSamples.map(sample => (
          <UploadFileDemo key={sample.id} sample={sample} />
        ))}
      </div>
    </div>
  )
}
