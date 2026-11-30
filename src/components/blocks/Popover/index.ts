import { Popover as BasePopover } from '@base-ui/react/popover'
import { PopoverContent, PopoverDescription, PopoverTitle } from './Popover'

export type { PopoverContentProps } from './Popover'

export const Popover = {
  Root: BasePopover.Root,
  Trigger: BasePopover.Trigger,
  Content: PopoverContent,
  Title: PopoverTitle,
  Description: PopoverDescription,
  Close: BasePopover.Close,
}
