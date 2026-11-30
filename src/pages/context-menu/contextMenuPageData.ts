export const initialFolders = ['Projects', 'Archive', 'Screenshots']

export const viewOptions = ['Grid', 'List'] as const
export const sortOptions = ['Name', 'Date added'] as const

export const contextMenuSources = [
  { label: 'WinUI Gallery', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/MenuFlyout/MenuFlyoutPage.xaml' },
  { label: 'Context menu guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/collection-commanding#creating-context-menus' },
]

export const contextMenuExample = `import { ContextMenu } from '@/components/blocks/ContextMenu'
import { FolderIcon } from '@/components/icons/FolderIcon'

<ContextMenu.Root>
  <ContextMenu.Trigger role="region" aria-label="Workspace">
    Right-click, press and hold, or press Shift+F10
  </ContextMenu.Trigger>
  <ContextMenu.Content aria-label="Workspace commands">
    <ContextMenu.Item startIcon={<FolderIcon />} onClick={createFolder}>
      New folder
    </ContextMenu.Item>
    <ContextMenu.Item onClick={undo} disabled={!canUndo}>
      Undo new folder
    </ContextMenu.Item>
    <ContextMenu.Separator />
    <ContextMenu.CheckboxItem checked={showDetails} onCheckedChange={setShowDetails} closeOnClick>
      Show details
    </ContextMenu.CheckboxItem>
    <ContextMenu.Sub>
      <ContextMenu.SubTrigger>View</ContextMenu.SubTrigger>
      <ContextMenu.Content aria-label="View" className="w-44">
        <ContextMenu.RadioGroup value={view} onValueChange={setView}>
          <ContextMenu.RadioItem value="grid" closeOnClick>Grid</ContextMenu.RadioItem>
          <ContextMenu.RadioItem value="list" closeOnClick>List</ContextMenu.RadioItem>
        </ContextMenu.RadioGroup>
      </ContextMenu.Content>
    </ContextMenu.Sub>
  </ContextMenu.Content>
</ContextMenu.Root>`
