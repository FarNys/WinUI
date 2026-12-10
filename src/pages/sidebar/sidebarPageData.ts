import type { ComponentType, SVGProps } from 'react'
import { CalendarIcon } from '@/components/icons/CalendarIcon'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { ClockIcon } from '@/components/icons/ClockIcon'
import { FolderIcon } from '@/components/icons/FolderIcon'
import { GridIcon } from '@/components/icons/GridIcon'
import { MusicNoteIcon } from '@/components/icons/MusicNoteIcon'
import { PersonIcon } from '@/components/icons/PersonIcon'

export type SidebarDestination = {
  id: string
  label: string
  icon: ComponentType<SVGProps<SVGSVGElement> & { filled?: boolean }>
  description: string
  entries: readonly { label: string; detail: string }[]
}

export type SidebarSampleItem = SidebarDestination | {
  id: string
  label: string
  icon: SidebarDestination['icon']
  items: readonly SidebarSampleItem[]
}

export type SidebarSample = {
  variant: 'workspace' | 'rail' | 'overlay' | 'nested' | 'collapsible-groups'
  title: string
  description: string
  name: string
  icon: SidebarDestination['icon']
  defaultId: string
  groups: readonly { label: string; items: readonly SidebarSampleItem[]; collapsible?: boolean }[]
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
    variant: 'nested',
    title: 'Nested navigation',
    description: 'Expand a project phase to browse its pages.',
    name: 'Website launch',
    icon: FolderIcon,
    defaultId: 'brief',
    groups: [
      {
        label: 'Launch plan',
        items: [
          {
            id: 'planning', label: 'Planning', icon: FolderIcon,
            items: [
              {
                id: 'brief', label: 'Project brief', icon: GridIcon, description: 'Review the goals and scope for the launch.',
                entries: [{ label: 'Public website refresh', detail: 'In scope' }, { label: 'Help center updates', detail: 'Next release' }],
              },
              {
                id: 'milestones', label: 'Milestones', icon: CalendarIcon, description: 'Track the dates that shape the launch.',
                entries: [{ label: 'Content review', detail: 'This week' }, { label: 'Launch rehearsal', detail: 'Next week' }],
              },
            ],
          },
          {
            id: 'delivery', label: 'Delivery', icon: FolderIcon,
            items: [
              {
                id: 'checklist', label: 'Launch checklist', icon: CheckIcon, description: 'Confirm the site is ready to go live.',
                entries: [{ label: 'Verify redirects', detail: 'In progress' }, { label: 'Check keyboard navigation', detail: 'Done' }],
              },
              {
                id: 'updates', label: 'Release notes', icon: ClockIcon, description: 'See what will be announced at launch.',
                entries: [{ label: 'New landing page', detail: 'Draft' }, { label: 'Updated navigation', detail: 'Approved' }],
              },
            ],
          },
          {
            id: 'team', label: 'Project team', icon: PersonIcon, description: 'Find the people coordinating the launch.',
            entries: [{ label: 'Harper Singh', detail: 'Launch lead' }, { label: 'Daniel Park', detail: 'Engineering' }],
          },
        ],
      },
    ],
  },
  {
    variant: 'collapsible-groups',
    title: 'Collapsible groups',
    description: 'Open and close category headings independently to keep related destinations in view.',
    name: 'Team hub',
    icon: PersonIcon,
    defaultId: 'announcements',
    groups: [
      {
        label: 'Updates',
        collapsible: true,
        items: [
          {
            id: 'announcements', label: 'Announcements', icon: GridIcon, description: 'Read the latest messages for the team.',
            entries: [{ label: 'Office hours are moving', detail: 'Today' }, { label: 'New starter guide', detail: 'Yesterday' }],
          },
          {
            id: 'events', label: 'Events', icon: CalendarIcon, description: 'See what is coming up on the team calendar.',
            entries: [{ label: 'Monthly demo', detail: 'This week' }, { label: 'Team workshop', detail: 'Next week' }],
          },
        ],
      },
      {
        label: 'Resources',
        collapsible: true,
        items: [
          {
            id: 'handbook', label: 'Handbook', icon: FolderIcon, description: 'Find the guides the team uses every day.',
            entries: [{ label: 'Working agreements', detail: 'Guide' }, { label: 'Onboarding checklist', detail: 'Checklist' }],
          },
          {
            id: 'directory', label: 'Directory', icon: PersonIcon, description: 'Find people by team and role.',
            entries: [{ label: 'Product design', detail: '6 people' }, { label: 'Engineering', detail: '12 people' }],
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

export const sidebarExample = `import { useMatch } from 'react-router'
import { CalendarIcon } from '@/components/icons/CalendarIcon'
import { FolderIcon } from '@/components/icons/FolderIcon'
import { GridIcon } from '@/components/icons/GridIcon'
import { SidebarNavigation, type SidebarGroup } from '@/components/patterns/SidebarNavigation'

const groups: SidebarGroup[] = [{
  label: 'Workspace',
  collapsible: true,
  items: [
    { id: 'overview', label: 'Overview', icon: <GridIcon />, selectedIcon: <GridIcon filled />, to: '/overview' },
    {
      id: 'projects',
      label: 'Projects',
      icon: <FolderIcon />,
      items: [
        { id: 'active', label: 'Active projects', icon: <FolderIcon />, to: '/projects/active' },
        { id: 'milestones', label: 'Milestones', icon: <CalendarIcon />, to: '/projects/milestones' },
      ],
    },
  ],
}]

export function WorkspaceSidebar({ collapsed = false }: { collapsed?: boolean }) {
  const currentId = useMatch('/projects/:page')?.params.page ?? 'overview'

  return (
    <aside className={collapsed ? 'flex h-80 w-14 flex-col' : 'flex h-80 w-52 flex-col'}>
      <SidebarNavigation
        label="Workspace"
        groups={groups}
        currentId={currentId}
        collapsed={collapsed}
      />
    </aside>
  )
}`
