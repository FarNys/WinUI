import { cn } from 'cn'
import { useState } from 'react'
import { ContextMenu } from '@/components/blocks/ContextMenu'
import { FolderIcon } from '@/components/icons/FolderIcon'
import { GridIcon } from '@/components/icons/GridIcon'
import { RefreshIcon } from '@/components/icons/RefreshIcon'
import { SortIcon } from '@/components/icons/SortIcon'
import { UndoIcon } from '@/components/icons/UndoIcon'
import { CodeExample } from '@/pages/CodeExample'
import { contextMenuExample, contextMenuSources, initialFolders, sortOptions, viewOptions } from './contextMenuPageData'

const linkStyle = 'rounded-sm text-AccentTextFillColorPrimary underline underline-offset-2 hover:text-AccentTextFillColorSecondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter active:text-AccentTextFillColorTertiary'
const iconStyle = 'text-AccentTextFillColorPrimary group-data-disabled:opacity-40 group-data-highlighted:forced-colors:text-inherit'

export function ContextMenuPage() {
  const [folders, setFolders] = useState(initialFolders)
  const [view, setView] = useState<(typeof viewOptions)[number]>('Grid')
  const [sort, setSort] = useState<(typeof sortOptions)[number]>('Name')
  const [showDetails, setShowDetails] = useState(false)
  const [message, setMessage] = useState('')

  const newFolderCount = folders.length - initialFolders.length
  const visibleFolders = sort === 'Name' ? folders.toSorted((a, b) => a.localeCompare(b, undefined, { numeric: true })) : folders.toReversed()

  function createFolder() {
    const name = newFolderCount === 0 ? 'New folder' : `New folder (${newFolderCount + 1})`
    setFolders([...folders, name])
    setMessage(`Created ${name}`)
  }

  function undoNewFolder() {
    if (newFolderCount === 0) return
    setMessage(`Removed ${folders.at(-1)}`)
    setFolders(folders.slice(0, -1))
  }

  return (
    <div className="space-y-10">
      <header>
        <h1 className="typography-title-large">ContextMenu</h1>
        <p className="mt-2 max-w-2xl typography-body-large text-TextFillColorSecondary">
          Show commands related to an item or area.
        </p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {contextMenuSources.map(({ label, href }) => <a key={href} className={linkStyle} href={href}>{label}</a>)}
        </div>
      </header>

      <section aria-labelledby="context-menu-example">
        <h2 id="context-menu-example" className="typography-subtitle">Workspace commands</h2>
        <p id="context-menu-instructions" className="mt-1 mb-4 typography-body text-TextFillColorSecondary">
          Right-click, press and hold, or focus the workspace and press <kbd>Shift+F10</kbd>.
        </p>
        <ContextMenu.Root>
          <ContextMenu.Trigger
            role="region"
            aria-label="Workspace"
            aria-describedby="context-menu-instructions"
            className="min-h-64 select-none rounded-xl border border-CardStrokeColorDefault bg-linear-to-br from-AccentAcrylicBackgroundFillColorDefault/25 via-SolidBackgroundFillColorTertiary to-AccentFillColorDefault/20 p-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter sm:p-6"
            onKeyDown={(event) => {
              if (!event.ctrlKey || event.shiftKey || event.altKey || event.metaKey || event.key.toLowerCase() !== 'z' || !newFolderCount) return
              event.preventDefault()
              undoNewFolder()
            }}
          >
            <ul className={cn(
              'grid max-w-md gap-2',
              view === 'Grid' ? 'grid-cols-[repeat(auto-fit,minmax(min(100%,7.5rem),1fr))]' : 'grid-cols-1',
            )}>
              {visibleFolders.map((name) => (
                <li key={name} className={cn(
                  'flex min-w-0 items-center gap-2 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-3',
                  view === 'Grid' && 'flex-col text-center',
                )}>
                  <FolderIcon className="size-6 shrink-0 text-AccentTextFillColorPrimary" />
                  <div className="min-w-0 wrap-anywhere">
                    <p className="typography-body">{name}</p>
                    {showDetails && <p className="typography-caption text-TextFillColorSecondary">Folder</p>}
                  </div>
                </li>
              ))}
            </ul>
          </ContextMenu.Trigger>
          <ContextMenu.Content aria-label="Workspace commands">
            <ContextMenu.Group aria-label="Layout">
              <ContextMenu.Sub>
                <ContextMenu.SubTrigger startIcon={<GridIcon />}>View</ContextMenu.SubTrigger>
                <ContextMenu.Content aria-label="View" className="w-44">
                  <ContextMenu.RadioGroup value={view} onValueChange={setView}>
                    {viewOptions.map((option) => (
                      <ContextMenu.RadioItem key={option} value={option} closeOnClick>{option}</ContextMenu.RadioItem>
                    ))}
                  </ContextMenu.RadioGroup>
                </ContextMenu.Content>
              </ContextMenu.Sub>
              <ContextMenu.Sub>
                <ContextMenu.SubTrigger startIcon={<SortIcon />}>Sort by</ContextMenu.SubTrigger>
                <ContextMenu.Content aria-label="Sort by" className="w-44">
                  <ContextMenu.RadioGroup value={sort} onValueChange={setSort}>
                    {sortOptions.map((option) => (
                      <ContextMenu.RadioItem key={option} value={option} closeOnClick>{option}</ContextMenu.RadioItem>
                    ))}
                  </ContextMenu.RadioGroup>
                </ContextMenu.Content>
              </ContextMenu.Sub>
              <ContextMenu.Item startIcon={<RefreshIcon />} onClick={() => setMessage(`Workspace refreshed. ${folders.length} folders.`)}>
                Refresh
              </ContextMenu.Item>
            </ContextMenu.Group>
            <ContextMenu.Separator />
            <ContextMenu.Group aria-label="Folders">
              <ContextMenu.Item
                className="group"
                startIcon={<UndoIcon className={iconStyle} />}
                shortcut="Ctrl+Z"
                aria-keyshortcuts="Control+Z"
                disabled={!newFolderCount}
                onClick={undoNewFolder}
              >
                Undo new folder
              </ContextMenu.Item>
              <ContextMenu.Item className="group" startIcon={<FolderIcon className={iconStyle} />} onClick={createFolder}>
                New folder
              </ContextMenu.Item>
            </ContextMenu.Group>
            <ContextMenu.Separator />
            <ContextMenu.CheckboxItem checked={showDetails} onCheckedChange={setShowDetails} closeOnClick>
              Show details
            </ContextMenu.CheckboxItem>
          </ContextMenu.Content>
        </ContextMenu.Root>
        <p role="status" className="mt-3 min-h-5 typography-body text-TextFillColorSecondary">{message}</p>
      </section>

      <details className="rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault text-sm">
        <summary className="cursor-pointer rounded-lg px-4 py-3 font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">
          React example
        </summary>
        <CodeExample className="mx-4 mb-4">{contextMenuExample}</CodeExample>
      </details>
    </div>
  )
}
