export const navigationViewGroups = [
  {
    label: 'Browse',
    items: [
      { slug: '', label: 'Overview', description: 'See what’s happening across your workspace.' },
      { slug: 'projects', label: 'Projects', description: 'Browse the projects in your workspace.' },
      { slug: 'activity', label: 'Activity', description: 'Review recent changes to your projects.' },
    ],
  },
  {
    label: 'Preferences',
    items: [
      { slug: 'settings', label: 'Settings', description: 'Manage preferences for your workspace.' },
    ],
  },
] as const

export const navigationViewSources = [
  { label: 'WinUI Gallery', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/NavigationView/NavigationViewPage.xaml' },
  { label: 'NavigationView guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/design/controls/navigationview' },
]

export const navigationViewExample = `import { Outlet } from 'react-router'
import { NavigationView } from '@/components/blocks/NavigationView'
import { ScrollView } from '@/components/primitives/ScrollView'

// Use this as a layout route for the workspace pages.
export function WorkspaceLayout() {
  return (
    <NavigationView.Root
      label="Workspace"
      header={<span className="typography-subtitle">Workspace</span>}
      className="h-dvh"
      navigation={
        <>
          <NavigationView.Group label="Browse">
            <NavigationView.Item to="/workspace" end>Overview</NavigationView.Item>
            <NavigationView.Item to="/workspace/projects">Projects</NavigationView.Item>
          </NavigationView.Group>
          <NavigationView.Group label="Preferences">
            <NavigationView.Item to="/workspace/settings">Settings</NavigationView.Item>
          </NavigationView.Group>
        </>
      }
    >
      <ScrollView orientation="vertical" className="flex-1">
        <Outlet />
      </ScrollView>
    </NavigationView.Root>
  )
}`
