import type { TooltipContentProps } from '@/components/blocks/Tooltip'

export const tooltipSource = 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/ToolTip/ToolTipPage.xaml'

export const tooltipPlacements = [
  { label: 'Top', side: 'top' },
  { label: 'Right', side: 'right' },
  { label: 'Bottom', side: 'bottom' },
  { label: 'Left', side: 'left' },
] as const satisfies readonly { label: string; side: TooltipContentProps['side'] }[]

export const tooltipExample = `import { Tooltip } from '@/components/blocks/Tooltip'
import { Button } from '@/components/primitives/Button'

<Tooltip.Root>
  <Tooltip.Trigger render={<Button />}>Refresh</Tooltip.Trigger>
  <Tooltip.Content>Check for new files</Tooltip.Content>
</Tooltip.Root>`
