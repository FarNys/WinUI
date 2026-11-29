import type { SelectorBarItemProps, SelectorBarRootProps } from '../../components/winui/blocks/SelectorBar'

export const selectorBarLayouts = [
  { orientation: 'horizontal', title: 'Horizontal', description: 'Use Left and Right to select a view.' },
  { orientation: 'vertical', title: 'Vertical', description: 'Use Up and Down to select a view.' },
] as const satisfies ReadonlyArray<{
  orientation: NonNullable<SelectorBarRootProps['orientation']>
  title: string
  description: string
}>

export const selectorBarViews: ReadonlyArray<{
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

export const selectorBarStates: ReadonlyArray<{
  label: string
  preview?: SelectorBarItemProps['data-preview-state']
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

export const selectorBarSizes = [
  { size: 'xsmall', label: '24 px' },
  { size: 'small', label: '28 px' },
  { size: 'medium', label: '32 px' },
  { size: 'large', label: '40 px' },
] as const satisfies ReadonlyArray<{ size: NonNullable<SelectorBarItemProps['size']>; label: string }>

export const selectorBarSources = [
  { label: 'SelectorBar guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/selector-bar' },
  { label: 'WinUI Gallery', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/SelectorBar/SelectorBarPage.xaml' },
  { label: 'NavigationView guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/design/controls/navigationview' },
]

export const selectorBarExample = `import { SelectorBar } from './components/winui/blocks/SelectorBar'

<SelectorBar.Root defaultValue="recent" orientation="vertical">
  <SelectorBar.List aria-label="File views">
    <SelectorBar.Item value="recent">Recent</SelectorBar.Item>
    <SelectorBar.Item value="shared">Shared</SelectorBar.Item>
  </SelectorBar.List>
  <SelectorBar.Panel value="recent">Recently opened files</SelectorBar.Panel>
  <SelectorBar.Panel value="shared">Files shared with you</SelectorBar.Panel>
</SelectorBar.Root>`
