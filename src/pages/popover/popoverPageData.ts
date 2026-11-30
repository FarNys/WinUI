import type { PopoverContentProps } from '@/components/blocks/Popover'

export const popoverSource = 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/Flyout/FlyoutPage.xaml'

export const popoverPlacements = [
  { label: 'Top', side: 'top' },
  { label: 'Right', side: 'right' },
  { label: 'Bottom', side: 'bottom' },
  { label: 'Left', side: 'left' },
] as const satisfies readonly { label: string; side: PopoverContentProps['side'] }[]

export const popoverExample = `import { Popover } from '@/components/blocks/Popover'
import { Button } from '@/components/primitives/Button'

<Popover.Root>
  <Popover.Trigger render={<Button />}>Sharing options</Popover.Trigger>
  <Popover.Content side="bottom" align="start">
    <Popover.Title>Sharing options</Popover.Title>
    <Popover.Description className="mt-1">Choose who can open this file.</Popover.Description>
    <Popover.Close className="mt-3" render={<Button />}>Done</Popover.Close>
  </Popover.Content>
</Popover.Root>`
