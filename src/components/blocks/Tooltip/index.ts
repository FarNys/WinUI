import { Tooltip as BaseTooltip } from '@base-ui/react/tooltip'
import { TooltipContent, TooltipRoot, TooltipTrigger } from './Tooltip'

export type { TooltipContentProps } from './Tooltip'

export const Tooltip = {
  Provider: BaseTooltip.Provider,
  Root: TooltipRoot,
  Trigger: TooltipTrigger,
  Content: TooltipContent,
}
