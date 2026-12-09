import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { useId, useRef, useState, type ReactNode, type Ref } from 'react'
import { ArrowUpIcon } from '@/components/icons/ArrowUpIcon'
import { Button } from '@/components/primitives/Button'
import { formatFileExtensions, formatFileSize } from './fileSelection'

const dropzoneStyles = cva(
  'flex min-w-0 flex-col gap-3 rounded-lg border border-dashed border-ControlStrongStrokeColorDefault bg-SubtleFillColorTransparent p-4 motion-safe:transition-colors motion-safe:duration-[83ms] motion-safe:ease-linear data-dragging:border-AccentFillColorDefault data-dragging:bg-SubtleFillColorSecondary data-disabled:border-ControlStrokeColorDefault data-disabled:text-TextFillColorDisabled forced-colors:data-dragging:border-SystemColorHighlightColor',
  {
    variants: {
      variant: {
        standard: 'min-h-48 items-center justify-center py-6 text-center',
        compact: 'items-start @md/dropzone:flex-row @md/dropzone:items-center',
      },
    },
    defaultVariants: { variant: 'standard' },
  },
)

export type DropzoneSelection = {
  files: File[]
  errors: string[]
}

export type DropzoneProps = VariantProps<typeof dropzoneStyles> & {
  onFilesSelect: (selection: DropzoneSelection) => void
  /** Accepted extensions, including the leading dot. Omit to accept any extension. */
  extensions?: readonly string[]
  /** Per-file size limit in bytes. */
  maxFileSize?: number
  multiple?: boolean
  disabled?: boolean
  description?: ReactNode
  browseLabel?: string
  browseButtonRef?: Ref<HTMLButtonElement>
  className?: string
}

export function Dropzone({
  onFilesSelect,
  extensions = [],
  maxFileSize,
  multiple = false,
  disabled = false,
  description,
  browseLabel = 'Browse files',
  browseButtonRef,
  variant = 'standard',
  className,
}: DropzoneProps) {
  const hintId = useId()
  const inputRef = useRef<HTMLInputElement>(null)
  const dragDepth = useRef(0)
  const [dragging, setDragging] = useState(false)
  const formats = formatFileExtensions(extensions)
  const sizeLimit = maxFileSize === undefined ? undefined : formatFileSize(maxFileSize)
  const allowedFiles = `${formats || 'Any file type'}${sizeLimit ? ` · Up to ${sizeLimit}${multiple ? ' per file' : ''}` : ''}`
  const hint = description ?? (disabled ? undefined : allowedFiles)
  const label = disabled ? 'File selection unavailable' : `Drop ${multiple ? 'files' : 'a file'} here`

  function selectFiles(selection: File[]) {
    if (disabled || selection.length === 0) return

    if (!multiple && selection.length > 1) {
      onFilesSelect({ files: [], errors: ['Choose one file at a time.'] })
      return
    }

    const files: File[] = []
    const errors = new Set<string>()
    for (const file of selection) {
      const name = file.name.toLowerCase()
      if (extensions.length && !extensions.some(extension => name.endsWith(extension.toLowerCase()))) {
        errors.add(`Supported formats are ${formats}.`)
      } else if (maxFileSize !== undefined && file.size > maxFileSize) {
        errors.add(`Each file must be ${sizeLimit} or smaller.`)
      } else {
        files.push(file)
      }
    }
    onFilesSelect({ files, errors: [...errors] })
  }

  return (
    <div className={cn('@container/dropzone min-w-0', className)}>
      <div
        data-dragging={dragging && !disabled ? '' : undefined}
        data-disabled={disabled ? '' : undefined}
        className={dropzoneStyles({ variant: variant ?? 'standard' })}
        onDragEnter={event => {
          if (!event.dataTransfer.types.includes('Files')) return
          event.preventDefault()
          dragDepth.current += 1
          if (!disabled) setDragging(true)
        }}
        onDragOver={event => {
          if (!event.dataTransfer.types.includes('Files')) return
          event.preventDefault()
          event.dataTransfer.dropEffect = disabled ? 'none' : 'copy'
        }}
        onDragLeave={() => {
          dragDepth.current = Math.max(0, dragDepth.current - 1)
          if (dragDepth.current === 0) setDragging(false)
        }}
        onDrop={event => {
          if (!event.dataTransfer.types.includes('Files')) return
          event.preventDefault()
          dragDepth.current = 0
          setDragging(false)
          selectFiles(Array.from(event.dataTransfer.files))
        }}
      >
        <span className={cn(
          'grid size-10 shrink-0 place-items-center rounded-lg border border-CardStrokeColorDefault bg-ControlFillColorDefault',
          !disabled && 'text-AccentTextFillColorPrimary',
        )}>
          <ArrowUpIcon />
        </span>
        <div className={cn('min-w-0 wrap-anywhere', variant === 'compact' && '@md/dropzone:flex-1')}>
          <p className="typography-body-strong">
            {dragging && !disabled ? 'Release to add' : label}
          </p>
          {hint != null && (
            <div id={hintId} className={cn('mt-1 typography-caption', !disabled && 'text-TextFillColorSecondary')}>
              {hint}
            </div>
          )}
        </div>
        <Button ref={browseButtonRef} disabled={disabled} aria-describedby={hint != null ? hintId : undefined} onClick={() => inputRef.current?.click()}>
          {browseLabel}
        </Button>
        <input
          ref={inputRef}
          type="file"
          hidden
          accept={extensions.join(',') || undefined}
          multiple={multiple}
          disabled={disabled}
          onChange={event => {
            const input = event.currentTarget
            const selection = Array.from(input.files ?? [])
            input.value = ''
            selectFiles(selection)
          }}
        />
      </div>
    </div>
  )
}
