import type { AccordionRootProps, AccordionTriggerProps } from '../../components/winui/blocks/Accordion'

export const accordionSections = [
  { value: 'display', title: 'Display', content: 'Adjust the scale and resolution to make text and apps easier to see.' },
  { value: 'sound', title: 'Sound', content: 'Choose an output device and adjust the volume for your apps.' },
  { value: 'notifications', title: 'Notifications', content: 'Choose which apps can send alerts and what appears on the lock screen.' },
] as const

export const accordionStates: ReadonlyArray<{
  label: string
  preview?: AccordionTriggerProps['data-preview-state']
  open?: boolean
  disabled?: boolean
}> = [
  { label: 'Collapsed' },
  { label: 'Expanded', open: true },
  { label: 'Hover', preview: 'hover' },
  { label: 'Pressed', preview: 'pressed' },
  { label: 'Focus', preview: 'focus' },
  { label: 'Disabled', disabled: true },
]

export const accordionSizes = [
  { value: 'xsmall', label: 'Extra small', height: 24 },
  { value: 'small', label: 'Small', height: 28 },
  { value: 'medium', label: 'Medium', height: 32 },
  { value: 'large', label: 'Large', height: 40 },
] as const satisfies ReadonlyArray<{ value: AccordionRootProps['size']; label: string; height: number }>

export const accordionSources = [
  { label: 'WinUI Gallery', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/Expander/ExpanderPage.xaml' },
  { label: 'Expander guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/expander' },
]

export const accordionExample = `import { Accordion } from './components/winui/blocks/Accordion'

<Accordion.Root defaultValue={['display']}>
  <Accordion.Item value="display">
    <Accordion.Header>
      <Accordion.Trigger>Display</Accordion.Trigger>
    </Accordion.Header>
    <Accordion.Panel>Adjust the scale and resolution.</Accordion.Panel>
  </Accordion.Item>
  <Accordion.Item value="sound">
    <Accordion.Header>
      <Accordion.Trigger>Sound</Accordion.Trigger>
    </Accordion.Header>
    <Accordion.Panel>Choose an output device.</Accordion.Panel>
  </Accordion.Item>
</Accordion.Root>`
