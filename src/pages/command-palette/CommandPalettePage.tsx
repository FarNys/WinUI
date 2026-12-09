import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { Card } from '@/components/blocks/Card'
import { FolderIcon } from '@/components/icons/FolderIcon'
import { GridIcon } from '@/components/icons/GridIcon'
import { NavigationMenuIcon } from '@/components/icons/NavigationMenuIcon'
import { SearchIcon } from '@/components/icons/SearchIcon'
import { CommandPalette, CommandPaletteKey } from '@/components/patterns/CommandPalette'
import { Button } from '@/components/primitives/Button'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import {
  commandPaletteExample,
  commandPaletteSources,
  galleryDestinations,
  workspaceCommands,
  workspaceFiles,
  type WorkspaceFile,
} from './commandPalettePageData'

function GalleryNavigation() {
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    function openWithShortcut(event: KeyboardEvent) {
      if (event.defaultPrevented || event.isComposing || event.repeat ||
        (!event.ctrlKey && !event.metaKey) || event.altKey || event.shiftKey || event.key.toLowerCase() !== 'k') return
      if (document.querySelector('[aria-modal="true"]:not([data-closed])')) return
      event.preventDefault()
      setOpen(true)
    }

    window.addEventListener('keydown', openWithShortcut)
    return () => window.removeEventListener('keydown', openWithShortcut)
  }, [])

  return (
    <Card className="flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
      <div className="flex min-w-0 items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-CardStrokeColorDefault bg-ControlFillColorDefault text-AccentTextFillColorPrimary">
          <SearchIcon className="size-5" />
        </span>
        <div>
          <Card.Title className="p-0 last:pb-0">Gallery navigation</Card.Title>
          <p className="typography-body text-TextFillColorSecondary">Jump directly to a section or component page.</p>
        </div>
      </div>
      <CommandPalette.Root open={open} onOpenChange={setOpen}>
        <CommandPalette.Trigger
          ref={triggerRef}
          aria-keyshortcuts="Control+K Meta+K"
          render={<Button size="large" startIcon={<SearchIcon />} />}
        >
          Go to a page
          <span className="ms-2 inline-flex items-center gap-1" aria-hidden="true">
            <CommandPaletteKey>Ctrl</CommandPaletteKey><CommandPaletteKey>K</CommandPaletteKey>
          </span>
        </CommandPalette.Trigger>
        <CommandPalette.Content
          title="Go to a page"
          placeholder="Search gallery pages…"
          groups={galleryDestinations}
          finalFocus={() => triggerRef.current}
          onSelect={(item) => {
            setOpen(false)
            navigate(item.to)
          }}
        />
      </CommandPalette.Root>
    </Card>
  )
}

function QuickOpen() {
  const [open, setOpen] = useState(false)
  const [activeFile, setActiveFile] = useState(workspaceFiles[0])
  const [recentFiles, setRecentFiles] = useState(workspaceFiles.slice(0, 2))
  const otherFiles = workspaceFiles.filter((file) => !recentFiles.includes(file))

  function openFile(file: WorkspaceFile) {
    setActiveFile(file)
    setRecentFiles((previous) => [file, ...previous.filter(({ id }) => id !== file.id)].slice(0, 2))
    setOpen(false)
  }

  return (
    <Card className="flex min-w-0 flex-col gap-4 p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <Card.Title className="p-0 last:pb-0">Quick Open</Card.Title>
          <p className="typography-body text-TextFillColorSecondary">Find a document by name or folder.</p>
        </div>
        <CommandPalette.Root open={open} onOpenChange={setOpen}>
          <CommandPalette.Trigger render={<Button startIcon={<FolderIcon />} />}>Find a file</CommandPalette.Trigger>
          <CommandPalette.Content
            title="Quick Open"
            placeholder="Search files…"
            emptyMessage="No files match your search."
            groups={[
              { label: 'Recently opened', items: recentFiles },
              { label: 'More files', items: otherFiles },
            ]}
            onSelect={openFile}
          />
        </CommandPalette.Root>
      </div>
      <div aria-live="polite" className="flex flex-1 flex-col items-start gap-2 rounded-md border border-CardStrokeColorDefault bg-SolidBackgroundFillColorBase p-4">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <h3 className="typography-body-strong">{activeFile.label}</h3>
          <span className="typography-caption text-TextFillColorSecondary">{activeFile.description}</span>
        </div>
        <p className="typography-body text-TextFillColorSecondary">{activeFile.preview}</p>
      </div>
    </Card>
  )
}

function WorkspaceActions() {
  const [open, setOpen] = useState(false)
  const [view, setView] = useState<'list' | 'grid'>('list')
  const [sort, setSort] = useState<'name' | 'recent'>('recent')
  const sortedFiles = workspaceFiles.toSorted((first, second) => sort === 'name'
    ? first.label.localeCompare(second.label)
    : second.updated.localeCompare(first.updated))

  return (
    <Card className="flex min-w-0 flex-col gap-4 p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <Card.Title className="p-0 last:pb-0">Workspace commands</Card.Title>
          <p className="typography-body text-TextFillColorSecondary">Change how files are displayed and sorted.</p>
        </div>
        <CommandPalette.Root open={open} onOpenChange={setOpen}>
          <CommandPalette.Trigger render={<Button startIcon={<GridIcon />} />}>Run a command</CommandPalette.Trigger>
          <CommandPalette.Content
            title="Workspace commands"
            placeholder="Search workspace commands…"
            groups={workspaceCommands}
            onSelect={(item) => {
              if (item.setting === 'view') setView(item.value)
              else setSort(item.value)
              setOpen(false)
            }}
          />
        </CommandPalette.Root>
      </div>
      <div className="rounded-md border border-CardStrokeColorDefault bg-SolidBackgroundFillColorBase p-2">
        <p role="status" className="flex min-h-7 items-center gap-2 px-2 typography-caption text-TextFillColorSecondary">
          {view === 'grid' ? <GridIcon /> : <NavigationMenuIcon />}
          {view === 'grid' ? 'Grid' : 'List'} view · {sort === 'name' ? 'Name' : 'Last updated'}
        </p>
        <ul aria-label="Workspace files" className={view === 'grid' ? 'grid grid-cols-2 gap-1' : 'grid gap-1'}>
          {sortedFiles.map(({ id, label, description }) => (
            <li key={id} className={view === 'grid'
              ? 'grid min-w-0 content-start gap-1 rounded-sm bg-ControlFillColorDefault px-2 py-2'
              : 'flex min-h-7 min-w-0 flex-wrap items-center justify-between gap-x-2 rounded-sm bg-ControlFillColorDefault px-2 py-1'}>
              <span className="typography-caption wrap-anywhere">{label}</span>
              <span className="typography-caption text-TextFillColorSecondary">{description}</span>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  )
}

export function CommandPalettePage() {
  return (
    <div className="@container space-y-8">
      <GalleryHeader
        title="Command Palette"
        description="Find a destination, open a recent file, or run a command from a searchable palette."
        sources={commandPaletteSources}
      />
      <div className="space-y-4">
        <GalleryNavigation />
        <div className="grid gap-4 @min-[46rem]:grid-cols-2">
          <QuickOpen />
          <WorkspaceActions />
        </div>
      </div>
      <GalleryExample>{commandPaletteExample}</GalleryExample>
    </div>
  )
}
