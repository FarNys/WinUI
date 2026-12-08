import type { ComponentType, SVGProps } from 'react'
import { CalendarIcon } from '@/components/icons/CalendarIcon'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { ClockIcon } from '@/components/icons/ClockIcon'
import { FolderIcon } from '@/components/icons/FolderIcon'
import { GridIcon } from '@/components/icons/GridIcon'
import { MusicNoteIcon } from '@/components/icons/MusicNoteIcon'
import { PersonIcon } from '@/components/icons/PersonIcon'

type Destination = {
  id: string
  label: string
  icon: ComponentType<SVGProps<SVGSVGElement> & { filled?: boolean }>
  description: string
  entries: readonly { label: string; detail: string }[]
}

export type SidebarSample = {
  variant: 'workspace' | 'rail' | 'overlay'
  title: string
  description: string
  name: string
  icon: Destination['icon']
  defaultId: string
  groups: readonly { label: string; items: readonly Destination[] }[]
}

export const sidebarSamples: readonly SidebarSample[] = [
  {
    variant: 'workspace',
    title: 'Grouped workspace',
    description: 'Keep related destinations together in a pane beside the workspace.',
    name: 'Studio workspace',
    icon: GridIcon,
    defaultId: 'overview',
    groups: [
      {
        label: 'Workspace',
        items: [
          {
            id: 'overview', label: 'Overview', icon: GridIcon, description: 'Pick up where your team left off.',
            entries: [{ label: 'Design system', detail: 'In progress' }, { label: 'Release checklist', detail: 'Ready for review' }, { label: 'Sprint planning', detail: 'Scheduled' }],
          },
          {
            id: 'projects', label: 'Projects', icon: FolderIcon, description: 'Browse the work underway in this workspace.',
            entries: [{ label: 'Design system', detail: 'Design' }, { label: 'Website refresh', detail: 'Engineering' }],
          },
          {
            id: 'activity', label: 'Activity', icon: ClockIcon, description: 'Catch up on recent workspace changes.',
            entries: [{ label: 'Lena updated Release checklist', detail: 'Today' }, { label: 'Alex created Website refresh', detail: 'Yesterday' }],
          },
        ],
      },
      {
        label: 'Team',
        items: [
          {
            id: 'members', label: 'Members', icon: PersonIcon, description: 'See who has access to the workspace.',
            entries: [{ label: 'Lena Ortiz', detail: 'Owner' }, { label: 'Alex Chen', detail: 'Member' }],
          },
        ],
      },
    ],
  },
  {
    variant: 'rail',
    title: 'Collapsible icon rail',
    description: 'Switch between a labeled pane and a compact rail with tooltips.',
    name: 'Audio library',
    icon: MusicNoteIcon,
    defaultId: 'albums',
    groups: [
      {
        label: 'Library',
        items: [
          {
            id: 'albums', label: 'Albums', icon: GridIcon, description: 'Browse the albums saved to this library.',
            entries: [{ label: 'Blue Hour', detail: '8 tracks' }, { label: 'Field Notes', detail: '12 tracks' }, { label: 'Late Light', detail: '6 tracks' }],
          },
          {
            id: 'artists', label: 'Artists', icon: PersonIcon, description: 'Browse the artists in your collection.',
            entries: [{ label: 'North Window', detail: '2 albums' }, { label: 'Mara Vale', detail: '1 album' }],
          },
          {
            id: 'playlists', label: 'Playlists', icon: MusicNoteIcon, description: 'Find the mixes you have saved.',
            entries: [{ label: 'Focus', detail: '14 tracks' }, { label: 'Evening walk', detail: '9 tracks' }],
          },
          {
            id: 'recent', label: 'Recently played', icon: ClockIcon, description: 'See what you listened to last.',
            entries: [{ label: 'Blue Hour', detail: 'Today' }, { label: 'Late Light', detail: 'Yesterday' }],
          },
        ],
      },
    ],
  },
  {
    variant: 'overlay',
    title: 'Overlay navigation',
    description: 'Open the sidebar on demand and dismiss it by choosing a destination or pressing Escape.',
    name: 'Project Atlas',
    icon: FolderIcon,
    defaultId: 'tasks',
    groups: [
      {
        label: 'Project',
        items: [
          {
            id: 'tasks', label: 'Tasks', icon: CheckIcon, description: 'Review what needs attention before launch.',
            entries: [{ label: 'Review onboarding', detail: 'In progress' }, { label: 'Confirm launch copy', detail: 'To do' }, { label: 'Publish accessibility notes', detail: 'Done' }],
          },
          {
            id: 'files', label: 'Files', icon: FolderIcon, description: 'Find the documents shared with this project.',
            entries: [{ label: 'Project brief', detail: 'Document' }, { label: 'Launch assets', detail: 'Folder' }],
          },
          {
            id: 'schedule', label: 'Schedule', icon: CalendarIcon, description: 'See the milestones on the project calendar.',
            entries: [{ label: 'Design review', detail: 'This week' }, { label: 'Release readiness', detail: 'Next week' }],
          },
        ],
      },
    ],
  },
]

export const sidebarSources = [
  { label: 'Fluent NavigationView guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/design/controls/navigationview' },
  { label: 'WinUI Gallery sample', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/NavigationView/NavigationViewPage.xaml' },
]

export const sidebarExample = `import { useLocation } from 'react-router'
import { FolderIcon } from '@/components/icons/FolderIcon'
import { GridIcon } from '@/components/icons/GridIcon'
import { SidebarNavigation } from '@/components/patterns/SidebarNavigation'

const groups = [{
  label: 'Workspace',
  items: [
    { id: 'overview', label: 'Overview', icon: <GridIcon />, selectedIcon: <GridIcon filled />, to: '/overview' },
    { id: 'projects', label: 'Projects', icon: <FolderIcon />, selectedIcon: <FolderIcon filled />, to: '/projects' },
  ],
}]

export function WorkspaceSidebar({ collapsed = false }: { collapsed?: boolean }) {
  const { pathname } = useLocation()

  return (
    <aside className={collapsed ? 'flex h-80 w-14 flex-col' : 'flex h-80 w-52 flex-col'}>
      <SidebarNavigation
        label="Workspace"
        groups={groups}
        currentId={pathname === '/projects' ? 'projects' : 'overview'}
        collapsed={collapsed}
      />
    </aside>
  )
}`
