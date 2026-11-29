import type { TabItemProps, TabRootProps } from '../../components/winui/blocks/Tab'

export const tabLayouts = [
  { orientation: 'horizontal', title: 'Horizontal', description: 'Use Left and Right to select a view.' },
  { orientation: 'vertical', title: 'Vertical', description: 'Use Up and Down to select a view.' },
] as const satisfies ReadonlyArray<{
  orientation: NonNullable<TabRootProps['orientation']>
  title: string
  description: string
}>

export const tabViews: ReadonlyArray<{
  value: string
  title: string
  description: string
  disabled?: boolean
}> = [
  { value: 'recent', title: 'Recent', description: 'Files you opened or edited recently.' },
  { value: 'shared', title: 'Shared', description: 'Files other people have shared with you.' },
  { value: 'archive', title: 'Archive', description: 'Archived files.', disabled: true },
  { value: 'favorites', title: 'Saved', description: 'Files you marked as favorites.' },
]

export const tabStates: ReadonlyArray<{
  label: string
  preview?: TabItemProps['data-preview-state']
  selected?: boolean
  disabled?: boolean
}> = [
  { label: 'Rest' },
  { label: 'Hover', preview: 'hover' },
  { label: 'Pressed', preview: 'pressed' },
  { label: 'Focus', preview: 'focus' },
  { label: 'Selected', selected: true },
  { label: 'Disabled', disabled: true },
]

export const tabSizes = [
  { size: 'xsmall', label: '24 px' },
  { size: 'small', label: '28 px' },
  { size: 'medium', label: '32 px' },
  { size: 'large', label: '40 px' },
] as const satisfies ReadonlyArray<{ size: NonNullable<TabItemProps['size']>; label: string }>

export const tabSources = [
  { label: 'SelectorBar guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/selector-bar' },
  { label: 'WinUI Gallery', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/SelectorBar/SelectorBarPage.xaml' },
  { label: 'Frame slide transitions', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/SelectorBar/SelectorBarPage.xaml.cs#L25-L53' },
  { label: 'NavigationView guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/design/controls/navigationview' },
]

export const tabExample = `import { Tab } from './components/winui/blocks/Tab'

<Tab.Root defaultValue="recent" orientation="vertical" animatePanels>
  <Tab.List aria-label="File views">
    <Tab.Item value="recent">Recent</Tab.Item>
    <Tab.Item value="shared">Shared</Tab.Item>
    <Tab.Item value="favorites">Saved</Tab.Item>
  </Tab.List>
  <Tab.Panels>
    <Tab.Panel value="recent">Recently opened files</Tab.Panel>
    <Tab.Panel value="shared">Files shared with you</Tab.Panel>
    <Tab.Panel value="favorites">Files you marked as favorites</Tab.Panel>
  </Tab.Panels>
</Tab.Root>`
