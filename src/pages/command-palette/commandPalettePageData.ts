import { createElement } from 'react'
import { ClockIcon } from '@/components/icons/ClockIcon'
import { FolderIcon } from '@/components/icons/FolderIcon'
import { GridIcon } from '@/components/icons/GridIcon'
import { NavigationMenuIcon } from '@/components/icons/NavigationMenuIcon'
import { SortIcon } from '@/components/icons/SortIcon'
import type { CommandPaletteGroup, CommandPaletteItem } from '@/components/patterns/CommandPalette'

type GalleryDestination = CommandPaletteItem & { to: string }

export const galleryDestinations: readonly CommandPaletteGroup<GalleryDestination>[] = [
  {
    label: 'Gallery sections',
    items: [
      { id: 'primitives', label: 'Primitives', description: 'Buttons, inputs, and status indicators', to: '/components', icon: createElement(GridIcon) },
      { id: 'blocks', label: 'Blocks', description: 'Navigation, data, and overlays', to: '/blocks', icon: createElement(GridIcon) },
      { id: 'patterns', label: 'Patterns', description: 'Reusable application workflows', to: '/patterns', icon: createElement(GridIcon) },
    ],
  },
  {
    label: 'Gallery pages',
    items: [
      { id: 'data-grid', label: 'DataGrid', description: 'Blocks / Collections', keywords: ['table', 'rows'], to: '/blocks/data-grid', icon: createElement(NavigationMenuIcon) },
      { id: 'navigation-view', label: 'NavigationView', description: 'Blocks / Navigation', keywords: ['sidebar', 'menu'], to: '/blocks/navigation-view', icon: createElement(NavigationMenuIcon) },
      { id: 'dialog', label: 'Dialog', description: 'Blocks / Overlays', keywords: ['modal'], to: '/blocks/dialog', icon: createElement(NavigationMenuIcon) },
      { id: 'action-lists', label: 'Action Lists', description: 'Patterns / Application', to: '/patterns/action-lists', icon: createElement(NavigationMenuIcon) },
      { id: 'empty-state', label: 'EmptyState', description: 'Patterns / Application', keywords: ['no results'], to: '/patterns/empty-state', icon: createElement(NavigationMenuIcon) },
    ],
  },
]

export type WorkspaceFile = CommandPaletteItem & { preview: string; updated: string }

export const workspaceFiles: readonly WorkspaceFile[] = [
  { id: 'brief', label: 'Launch brief.md', description: 'Planning', preview: 'The first release brings the new component gallery and application patterns together. The team will review keyboard access before publishing.', updated: '2026-12-08', icon: createElement(FolderIcon) },
  { id: 'notes', label: 'Release notes.md', description: 'Releases', preview: 'The December update adds more application examples and improves how the gallery adapts to narrow windows.', updated: '2026-12-07', icon: createElement(FolderIcon) },
  { id: 'checklist', label: 'Accessibility checklist.md', description: 'Quality', preview: 'Check the tab order, test keyboard-only selection, and review text and control contrast in light and dark themes.', updated: '2026-12-06', icon: createElement(FolderIcon) },
  { id: 'tokens', label: 'Color tokens.md', description: 'Design system', preview: 'Use semantic tokens for text, surfaces, borders, and accent colors so the same component can follow the active color scheme.', updated: '2026-12-05', icon: createElement(FolderIcon) },
]

type WorkspaceCommand = CommandPaletteItem & (
  | { setting: 'view'; value: 'list' | 'grid' }
  | { setting: 'sort'; value: 'name' | 'recent' }
)

export const workspaceCommands: readonly CommandPaletteGroup<WorkspaceCommand>[] = [
  {
    label: 'View',
    items: [
      { id: 'list', label: 'Show as list', description: 'Display files in rows', keywords: ['layout'], icon: createElement(NavigationMenuIcon), setting: 'view', value: 'list' },
      { id: 'grid', label: 'Show as grid', description: 'Display files in tiles', keywords: ['layout'], icon: createElement(GridIcon), setting: 'view', value: 'grid' },
    ],
  },
  {
    label: 'Sort',
    items: [
      { id: 'name', label: 'Sort by name', description: 'A to Z', keywords: ['alphabetical'], icon: createElement(SortIcon), setting: 'sort', value: 'name' },
      { id: 'recent', label: 'Sort by last updated', description: 'Newest first', keywords: ['date', 'recent'], icon: createElement(ClockIcon), setting: 'sort', value: 'recent' },
    ],
  },
]

export const commandPaletteSources = [
  { label: 'Command Palette guidance', href: 'https://code.visualstudio.com/api/ux-guidelines/command-palette' },
  { label: 'Base UI Autocomplete', href: 'https://base-ui.com/react/components/autocomplete#grouped' },
]

export const commandPaletteExample = `import { useState } from 'react'
import { useNavigate } from 'react-router'
import { CommandPalette } from '@/components/patterns/CommandPalette'
import { Button } from '@/components/primitives/Button'

const groups = [
  {
    label: 'Pages',
    items: [
      { id: 'patterns', label: 'Patterns', to: '/patterns' },
      { id: 'dialog', label: 'Dialog', keywords: ['modal'], to: '/blocks/dialog' },
    ],
  },
]

export function PageSwitcher() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <CommandPalette.Root open={open} onOpenChange={setOpen}>
      <CommandPalette.Trigger render={<Button />}>Go to a page</CommandPalette.Trigger>
      <CommandPalette.Content
        title="Go to a page"
        placeholder="Search pages…"
        groups={groups}
        onSelect={(item) => {
          setOpen(false)
          navigate(item.to)
        }}
      />
    </CommandPalette.Root>
  )
}`
