import { GalleryHeader } from '@/pages/GalleryHeader'
import { GalleryExample } from '@/pages/CodeExample'
import { useState } from 'react'
import { MenuBar } from '@/components/blocks/MenuBar'
import { fileCommands, menuBarExample, menuBarSources, recentFiles, secondaryMenus } from './menuBarPageData'

const panelStyle = 'rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault'

export function MenuBarPage() {
  const [lastCommand, setLastCommand] = useState('')

  return (
    <div className="space-y-10">
      <GalleryHeader
        title="MenuBar"
        description="Organize commands in a row of menus. Use groups for related commands and submenus for additional options."
        sources={menuBarSources}
      />

      <section aria-labelledby="menu-bar-example">
        <h2 id="menu-bar-example" className="text-xl font-semibold">Document commands</h2>
        <p className="mt-1 mb-4 text-sm text-TextFillColorSecondary">
          Open File to try the Recent files submenu. Use the arrow keys to navigate and Escape to close a menu.
        </p>
        <div className={`${panelStyle} p-3 sm:p-4`}>
          <MenuBar.Root aria-labelledby="menu-bar-example">
            <MenuBar.Menu>
              <MenuBar.Trigger>File</MenuBar.Trigger>
              <MenuBar.Content>
                <MenuBar.Group>
                  <MenuBar.GroupLabel>Document</MenuBar.GroupLabel>
                  {fileCommands.map(({ label, disabled }) => (
                    <MenuBar.Item key={label} disabled={disabled} onClick={() => setLastCommand(label)}>
                      {label}
                    </MenuBar.Item>
                  ))}
                </MenuBar.Group>
                <MenuBar.Separator />
                <MenuBar.Sub>
                  <MenuBar.SubTrigger>Recent files</MenuBar.SubTrigger>
                  <MenuBar.Content>
                    {recentFiles.map((name) => (
                      <MenuBar.Item key={name} onClick={() => setLastCommand(`Open ${name}`)}>{name}</MenuBar.Item>
                    ))}
                  </MenuBar.Content>
                </MenuBar.Sub>
              </MenuBar.Content>
            </MenuBar.Menu>
            {secondaryMenus.map(({ label, commands }) => (
              <MenuBar.Menu key={label}>
                <MenuBar.Trigger>{label}</MenuBar.Trigger>
                <MenuBar.Content>
                  {commands.map((command) => (
                    <MenuBar.Item key={command.label} disabled={command.disabled} onClick={() => setLastCommand(command.label)}>
                      {command.label}
                    </MenuBar.Item>
                  ))}
                </MenuBar.Content>
              </MenuBar.Menu>
            ))}
          </MenuBar.Root>
          <p role="status" className="mt-3 min-h-5 text-sm text-TextFillColorSecondary">
            {lastCommand && `Command run — ${lastCommand}`}
          </p>
        </div>
      </section>

      <GalleryExample>{menuBarExample}</GalleryExample>
    </div>
  )
}
