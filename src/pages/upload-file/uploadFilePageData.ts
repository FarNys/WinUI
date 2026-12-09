import type { UploadFileProps } from '@/components/patterns/UploadFile'

type UploadFileOptions = Omit<UploadFileProps, 'files' | 'onFilesChange'>

export type UploadFileSample = {
  id: string
  title: string
  options: UploadFileOptions
  example: string
}

export const uploadFileSources = [
  { label: 'WinUI Gallery file picker', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/StoragePickers/StoragePickersPage.xaml.cs' },
  { label: 'Windows drag and drop', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/data/drag-and-drop' },
]

function uploadFileExample(options: UploadFileOptions) {
  const props = [
    'files={files}',
    'onFilesChange={setFiles}',
    `extensions={${JSON.stringify(options.extensions)}}`,
    `maxFileSize={${options.maxFileSize}}`,
    options.maxFiles && `maxFiles={${options.maxFiles}}`,
    options.variant && `variant="${options.variant}"`,
    options.browseLabel && `browseLabel="${options.browseLabel}"`,
    options.showImagePreviews && 'showImagePreviews',
  ].filter(Boolean).map(prop => `      ${prop}`).join('\n')

  return `import { useState } from 'react'
import { UploadFile } from '@/components/patterns/UploadFile'

function Example() {
  const [files, setFiles] = useState<File[]>([])

  return (
    <UploadFile
${props}
    />
  )
}`
}

const sampleOptions: readonly Omit<UploadFileSample, 'example'>[] = [
  {
    id: 'pdf',
    title: 'Single PDF',
    options: { extensions: ['.pdf'], maxFileSize: 10_000_000, browseLabel: 'Choose PDF' },
  },
  {
    id: 'images',
    title: 'Images with previews',
    options: {
      extensions: ['.jpg', '.jpeg', '.png', '.webp'],
      maxFileSize: 5_000_000,
      maxFiles: 4,
      browseLabel: 'Choose images',
      showImagePreviews: true,
    },
  },
  {
    id: 'attachments',
    title: 'Multiple attachments',
    options: {
      extensions: ['.pdf', '.docx', '.txt', '.zip'],
      maxFileSize: 10_000_000,
      maxFiles: 5,
      variant: 'compact',
      browseLabel: 'Choose attachments',
    },
  },
]

export const uploadFileSamples: readonly UploadFileSample[] = sampleOptions.map(sample => ({
  ...sample,
  example: uploadFileExample(sample.options),
}))
