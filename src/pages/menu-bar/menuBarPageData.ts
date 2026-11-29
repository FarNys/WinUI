type Command = {
  label: string
  disabled?: boolean
}

export const fileCommands: ReadonlyArray<Command> = [
  { label: 'New document' },
  { label: 'Open…' },
  { label: 'Save', disabled: true },
]

export const recentFiles = ['Project brief', 'Meeting notes'] as const

export const secondaryMenus: ReadonlyArray<{ label: string; commands: ReadonlyArray<Command> }> = [
  { label: 'Edit', commands: [{ label: 'Undo', disabled: true }, { label: 'Find…' }] },
  { label: 'View', commands: [{ label: 'Zoom in' }, { label: 'Zoom out' }, { label: 'Reset zoom' }] },
]

export const menuBarSources = [
  { label: 'WinUI Gallery', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/MenuBar/MenuBarPage.xaml' },
  { label: 'Menu bar guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/menus#create-a-menu-bar' },
]

export const menuBarExample = `import { MenuBar } from './components/winui/blocks/MenuBar'

<MenuBar.Root aria-label="Document commands">
  <MenuBar.Menu>
    <MenuBar.Trigger>File</MenuBar.Trigger>
    <MenuBar.Content>
      <MenuBar.Group>
        <MenuBar.GroupLabel>Document</MenuBar.GroupLabel>
        <MenuBar.Item onClick={createDocument}>New document</MenuBar.Item>
        <MenuBar.Item disabled>Save</MenuBar.Item>
      </MenuBar.Group>
      <MenuBar.Separator />
      <MenuBar.Sub>
        <MenuBar.SubTrigger>Recent files</MenuBar.SubTrigger>
        <MenuBar.Content>
          <MenuBar.Item onClick={openBrief}>Project brief</MenuBar.Item>
        </MenuBar.Content>
      </MenuBar.Sub>
    </MenuBar.Content>
  </MenuBar.Menu>
</MenuBar.Root>`
