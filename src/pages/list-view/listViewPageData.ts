import type { ListViewItemProps } from '../../components/winui/blocks/ListView'

export const listViewItems = [
  { value: 'notes', title: 'Meeting notes', description: 'Planning and decisions', modified: 'Today' },
  { value: 'brief', title: 'Project brief', description: 'Goals and scope', modified: 'Yesterday' },
  { value: 'archive', title: 'Archived draft', description: 'Access required', disabled: true },
  { value: 'checklist', title: 'Release checklist', description: 'Tasks before publishing', modified: 'Monday' },
] as const satisfies ReadonlyArray<{
  value: string
  title: string
  description: string
  modified?: string
  disabled?: boolean
}>

export const listViewStates: ReadonlyArray<{
  label: string
  preview?: ListViewItemProps['data-preview-state']
  selected?: boolean
  disabled?: boolean
}> = [
  { label: 'Rest' },
  { label: 'Hover', preview: 'hover' },
  { label: 'Pressed', preview: 'pressed' },
  { label: 'Focus', preview: 'focus' },
  { label: 'Disabled', disabled: true },
  { label: 'Selected', selected: true },
  { label: 'Selected hover', selected: true, preview: 'hover' },
  { label: 'Selected pressed', selected: true, preview: 'pressed' },
  { label: 'Selected disabled', selected: true, disabled: true },
]

export const listViewSizes = [
  { value: 'xsmall', label: 'Extra small', height: 24 },
  { value: 'small', label: 'Small', height: 28 },
  { value: 'medium', label: 'Medium', height: 32 },
  { value: 'large', label: 'Large', height: 40 },
] as const satisfies ReadonlyArray<{
  value: NonNullable<ListViewItemProps['size']>
  label: string
  height: number
}>

export const listViewSources = [
  { label: 'WinUI Gallery', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/ListView/ListViewPage.xaml' },
  { label: 'Item containers and templates', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/item-containers-templates' },
]

export const listViewExample = `import { ListView } from './components/winui/blocks/ListView'

<ListView.Root aria-label="Documents" defaultValue="brief">
  <ListView.Item value="notes" description="Planning and decisions" endContent="Today">
    Meeting notes
  </ListView.Item>
  <ListView.Item value="brief" description="Goals and scope">
    Project brief
  </ListView.Item>
</ListView.Root>`
