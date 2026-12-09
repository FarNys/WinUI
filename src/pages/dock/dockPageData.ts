import type { ComponentProps, ComponentType } from 'react'
import { BellIcon } from '@/components/icons/BellIcon'
import { CalendarIcon } from '@/components/icons/CalendarIcon'
import { EyeIcon } from '@/components/icons/EyeIcon'
import { FolderIcon } from '@/components/icons/FolderIcon'
import { GridIcon } from '@/components/icons/GridIcon'
import { MusicNoteIcon } from '@/components/icons/MusicNoteIcon'
import { NavigationMenuIcon } from '@/components/icons/NavigationMenuIcon'
import { PersonIcon } from '@/components/icons/PersonIcon'
import { SearchIcon } from '@/components/icons/SearchIcon'
import { StarIcon } from '@/components/icons/StarIcon'

export const dockSources = [
  { label: 'WinUI Gallery CommandBar', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/CommandBar/CommandBarPage.xaml' },
  { label: 'Dock design reference', href: 'https://www.shadcn.io/ui/dock' },
] as const

type LauncherApp = {
  id: string
  label: string
  icon: ComponentType<ComponentProps<'svg'>>
  entries: readonly string[]
  unread?: number
  separatorBefore?: true
}

export type LauncherSample = {
  id: string
  title: string
  apps: readonly [LauncherApp, ...LauncherApp[]]
}

export const launcherSamples = [
  {
    id: 'dock-app-shortcuts',
    title: 'App shortcuts',
    apps: [
      { id: 'files', label: 'Files', icon: FolderIcon, entries: ['Project brief', 'Design assets'] },
      { id: 'calendar', label: 'Calendar', icon: CalendarIcon, entries: ['Design review · 10:00 AM', 'Team sync · 2:30 PM'] },
      { id: 'music', label: 'Music', icon: MusicNoteIcon, entries: ['Morning Focus', 'After Hours'] },
      { id: 'activity', label: 'Activity', icon: BellIcon, entries: ['Avery shared a file', 'Jordan updated the brief'] },
    ],
  },
  {
    id: 'dock-unread-badges',
    title: 'Unread badges',
    apps: [
      { id: 'today', label: 'Today', icon: CalendarIcon, entries: ['Review the project brief', 'Share the latest mockups'] },
      { id: 'inbox', label: 'Inbox', icon: BellIcon, entries: ['New comment from Jordan', 'Avery shared release notes'], unread: 2 },
      { id: 'team', label: 'Team', icon: PersonIcon, entries: ['Avery Morgan · Design', 'Jordan Lee · Engineering'] },
    ],
  },
  {
    id: 'dock-grouped-shortcuts',
    title: 'Grouped shortcuts',
    apps: [
      { id: 'library', label: 'Library', icon: FolderIcon, entries: ['Design library', 'Research notes'] },
      { id: 'favorites', label: 'Favorites', icon: StarIcon, entries: ['Brand colors', 'Component guidelines'] },
      { id: 'search', label: 'Recent searches', icon: SearchIcon, entries: ['Navigation patterns', 'Focus indicators'], separatorBefore: true },
      { id: 'profile', label: 'Profile', icon: PersonIcon, entries: ['Avery Morgan', 'Design team'] },
    ],
  },
] as const satisfies readonly LauncherSample[]

export const workspaceTabs = [
  { id: 'today', label: 'Today', icon: CalendarIcon, title: 'Today’s agenda', entries: ['Review the project brief', 'Share the latest mockups'] },
  { id: 'files', label: 'Files', icon: FolderIcon, title: 'Shared files', entries: ['Project brief', 'Release notes'] },
  { id: 'inbox', label: 'Inbox', icon: BellIcon, title: 'Inbox', entries: ['New comment from Jordan', 'Avery shared release notes'], badge: { value: 2, label: '2 unread' } },
  { id: 'team', label: 'Team', icon: PersonIcon, title: 'Project team', entries: ['Avery Morgan · Design', 'Jordan Lee · Engineering'] },
] as const

export const fileViews = [
  { id: 'grid', label: 'Grid view', icon: GridIcon },
  { id: 'list', label: 'List view', icon: NavigationMenuIcon },
  { id: 'preview', label: 'Preview', icon: EyeIcon },
] as const

export const workspaceFiles = [
  { name: 'Project brief', type: 'Document' },
  { name: 'Design assets', type: 'Folder' },
  { name: 'Release notes', type: 'Document' },
] as const

export const dockExample = `import { useState } from 'react'
import { CalendarIcon } from '@/components/icons/CalendarIcon'
import { FolderIcon } from '@/components/icons/FolderIcon'
import { Dock } from '@/components/patterns/Dock'

export function WorkspaceDock() {
  const [app, setApp] = useState('Files')

  return (
    <>
      <p role="status">{app}</p>
      <Dock role="group" aria-label="Workspace apps">
        <Dock.Item
          label="Files"
          icon={<FolderIcon />}
          aria-pressed={app === 'Files'}
          onClick={() => setApp('Files')}
        />
        <Dock.Item
          label="Calendar"
          icon={<CalendarIcon />}
          aria-pressed={app === 'Calendar'}
          onClick={() => setApp('Calendar')}
        />
      </Dock>
    </>
  )
}`
