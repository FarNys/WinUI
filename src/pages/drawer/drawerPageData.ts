import type { DrawerContentProps } from '@/components/blocks/Drawer'

export const drawerSource = 'https://github.com/microsoft/WinUI-Gallery/tree/main/WinUIGallery/Samples/SplitView'

export const drawerSides = [
  { label: 'Left', side: 'left' },
  { label: 'Right', side: 'right' },
  { label: 'Bottom', side: 'bottom' },
] as const satisfies readonly { label: string; side: NonNullable<DrawerContentProps['side']> }[]

export const drawerSizes = [
  { label: 'Small · 320 px', size: 'small' },
  { label: 'Medium · 400 px', size: 'medium' },
  { label: 'Large · 560 px', size: 'large' },
] as const satisfies readonly { label: string; size: NonNullable<DrawerContentProps['size']> }[]

export const drawerActivity = [
  { action: 'Maya uploaded the final mockups', detail: 'Today at 10:32 AM' },
  { action: 'Leo completed the accessibility review', detail: 'Today at 9:15 AM' },
  { action: 'Alex updated the release checklist', detail: 'Yesterday at 4:48 PM' },
  { action: 'Maya shared the preview link', detail: 'Yesterday at 2:10 PM' },
  { action: 'Leo added keyboard navigation notes', detail: 'Yesterday at 11:24 AM' },
  { action: 'Alex updated the project timeline', detail: 'Monday at 3:05 PM' },
  { action: 'Maya added the initial design', detail: 'Monday at 11:19 AM' },
  { action: 'Alex created the project', detail: 'Monday at 9:40 AM' },
]

export const drawerExample = `import { useState } from 'react'
import { Drawer } from '@/components/blocks/Drawer'
import { Button } from '@/components/primitives/Button'

export function ProjectDrawer() {
  const [open, setOpen] = useState(false)

  return (
    <Drawer.Root open={open} onOpenChange={setOpen}>
      <Drawer.Trigger render={<Button />}>View activity</Drawer.Trigger>
      <Drawer.Content side="bottom" size="medium">
        <Drawer.Header title="Project activity" />
        <Drawer.Body>
          <p>All changes have been saved.</p>
        </Drawer.Body>
        <Drawer.Footer>
          <Drawer.Close>Done</Drawer.Close>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer.Root>
  )
}`
