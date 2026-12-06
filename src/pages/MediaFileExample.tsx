import { useEffect, useRef, useState, type ReactNode } from 'react'
import { FolderIcon } from '@/components/icons/FolderIcon'
import { Button } from '@/components/primitives/Button'

type LocalMedia = { src: string; title: string }

export function MediaFileExample({ kind, children }: {
  kind: 'audio' | 'video'
  children: (file: LocalMedia | null) => ReactNode
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const openButtonRef = useRef<HTMLButtonElement>(null)
  const [file, setFile] = useState<LocalMedia | null>(null)

  useEffect(() => {
    if (file) return () => URL.revokeObjectURL(file.src)
  }, [file])

  return (
    <section>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="typography-subtitle">Playback</h2>
        <div className="flex flex-wrap gap-2">
          {file && (
            <Button variant="subtle" onClick={() => {
              setFile(null)
              openButtonRef.current?.focus()
            }}>Use sample</Button>
          )}
          <Button ref={openButtonRef} startIcon={<FolderIcon />} onClick={() => inputRef.current?.click()}>Open {kind}</Button>
          <input
            ref={inputRef}
            type="file"
            accept={kind === 'audio' ? 'audio/*,.mp3,.m4a,.wav,.ogg,.flac,.aac' : 'video/*,.mp4,.webm,.mov,.ogv,.m4v'}
            hidden
            onChange={(event) => {
              const selected = event.currentTarget.files?.[0]
              if (!selected) return

              setFile({ src: URL.createObjectURL(selected), title: selected.name })
              event.currentTarget.value = ''
            }}
          />
        </div>
      </div>
      {children(file)}
    </section>
  )
}
