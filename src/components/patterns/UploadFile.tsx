import { cn } from 'cn'
import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import { Dropzone, type DropzoneProps, type DropzoneSelection } from '@/components/blocks/Dropzone'
import { formatFileExtensions, formatFileSize } from '@/components/blocks/Dropzone/fileSelection'
import { AttachIcon } from '@/components/icons/AttachIcon'
import { DismissIcon } from '@/components/icons/DismissIcon'
import { Button } from '@/components/primitives/Button'
import { InfoBar } from '@/components/primitives/InfoBar'

export type UploadFileProps = Pick<DropzoneProps, 'variant'> & {
  files: readonly File[]
  onFilesChange: (files: File[]) => void
  /** Accepted extensions, including the leading dot. */
  extensions: readonly string[]
  /** Per-file size limit in bytes. */
  maxFileSize: number
  maxFiles?: number
  browseLabel?: string
  showImagePreviews?: boolean
}

function fileKey(file: File) {
  return JSON.stringify([file.name, file.size, file.lastModified])
}

function ImagePreview({ file }: { file: File }) {
  const [preview, setPreview] = useState<{ file: File; url: string }>()

  useEffect(() => {
    const url = URL.createObjectURL(file)
    const image = new Image()
    let active = true
    image.src = url
    void image.decode().then(() => {
      if (active) setPreview({ file, url })
    }, () => {
      // Keep the file icon visible if the image cannot be decoded.
    })

    return () => {
      active = false
      URL.revokeObjectURL(url)
    }
  }, [file])

  return (
    <div className="relative grid aspect-[4/3] place-items-center rounded-t-lg border-b border-CardStrokeColorDefault bg-SubtleFillColorSecondary text-TextFillColorSecondary">
      {preview?.file === file ? (
        <img src={preview.url} alt="" className="absolute inset-0 size-full rounded-t-lg object-cover" />
      ) : <AttachIcon />}
    </div>
  )
}

export function UploadFile({
  files,
  onFilesChange,
  extensions,
  maxFileSize,
  maxFiles = 1,
  variant = 'standard',
  browseLabel = 'Browse files',
  showImagePreviews = false,
}: UploadFileProps) {
  const browseRef = useRef<HTMLButtonElement>(null)
  const [error, setError] = useState('')
  const [announcement, setAnnouncement] = useState('')
  const reducedMotion = useReducedMotion()
  const multiple = maxFiles > 1
  const formats = formatFileExtensions(extensions)
  const sizeLimit = formatFileSize(maxFileSize)
  const limits = multiple ? `Up to ${maxFiles} files, ${sizeLimit} each` : `Up to ${sizeLimit}`

  function addFiles(selection: DropzoneSelection) {
    const nextFiles = multiple ? [...files] : []
    const selectedKeys = new Set(nextFiles.map(fileKey))
    const errors = new Set(selection.errors)
    const previousCount = nextFiles.length

    for (const file of selection.files) {
      const key = fileKey(file)
      if (selectedKeys.has(key)) {
        errors.add('Some files are already selected.')
      } else if (nextFiles.length >= maxFiles) {
        errors.add(`You can select up to ${maxFiles} files.`)
      } else {
        nextFiles.push(file)
        selectedKeys.add(key)
      }
    }

    setError([...errors].join(' '))
    const added = nextFiles.length - previousCount
    if (added > 0) onFilesChange(nextFiles)
    if (!multiple) setAnnouncement(added === 1 ? `${nextFiles[0].name} selected.` : '')
  }

  return (
    <div className="grid min-w-0 gap-3">
      <Dropzone
        variant={variant}
        extensions={extensions}
        maxFileSize={maxFileSize}
        multiple={multiple}
        browseLabel={browseLabel}
        browseButtonRef={browseRef}
        description={`${formats || 'Any file type'} · ${limits}`}
        onFilesSelect={addFiles}
      />

      <InfoBar open={Boolean(error)} severity="error" closable={false} message={error} />
      <p
        role="status"
        aria-atomic="true"
        className={multiple && files.length ? 'typography-caption text-TextFillColorSecondary' : 'sr-only'}
      >
        {multiple ? `${files.length} of ${maxFiles} files selected` : announcement}
      </p>
      {files.length > 0 && (
        <ul className={cn(
          'grid min-w-0 gap-2',
          showImagePreviews && 'grid-cols-[repeat(auto-fill,minmax(min(100%,8rem),1fr))]',
        )}>
          {files.map(file => (
            <motion.li
              key={fileKey(file)}
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.083, ease: 'linear' }}
              className="min-w-0 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault"
            >
              {showImagePreviews && <ImagePreview file={file} />}
              <div className="flex min-w-0 items-center gap-2 p-2">
                {!showImagePreviews && <AttachIcon className="shrink-0 text-TextFillColorSecondary" />}
                <div className="min-w-0 flex-1 wrap-anywhere">
                  <p
                    className={cn('typography-body-strong', showImagePreviews && 'truncate')}
                    title={showImagePreviews ? file.name : undefined}
                  >
                    {file.name}
                  </p>
                  <p className="typography-caption text-TextFillColorSecondary">{formatFileSize(file.size)}</p>
                </div>
                <Button
                  size="small"
                  variant="subtle"
                  icon={<DismissIcon />}
                  aria-label={`Remove ${file.name}`}
                  onClick={() => {
                    onFilesChange(files.filter(selected => selected !== file))
                    setError('')
                    if (!multiple) setAnnouncement(`${file.name} removed.`)
                    browseRef.current?.focus()
                  }}
                />
              </div>
            </motion.li>
          ))}
        </ul>
      )}
    </div>
  )
}
