import { Accordion as AccordionPrimitive } from '@base-ui/react/accordion'
import { AccordionItem, AccordionPanel, AccordionRoot, AccordionTrigger } from './Accordion'

export type { AccordionItemProps, AccordionPanelProps, AccordionRootProps, AccordionTriggerProps } from './Accordion'

export const Accordion = {
  Root: AccordionRoot,
  Item: AccordionItem,
  Header: AccordionPrimitive.Header,
  Trigger: AccordionTrigger,
  Panel: AccordionPanel,
}
