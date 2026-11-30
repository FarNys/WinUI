import type { InputComparisonVariant } from '@/pages/input-control/InputControlComparisons'

export const toggleSwitchExample = {
  name: 'ToggleSwitch',
  description: 'Turn a setting on or off with immediate effect.',
  sampleTitle: 'Change a setting',
  source: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/ToggleSwitch/ToggleSwitchPage.xaml',
  example: `import { ToggleSwitch } from '@/components/primitives/ToggleSwitch'

<ToggleSwitch name="notifications" defaultChecked>Notifications</ToggleSwitch>`,
}

export const toggleSwitchVariants: readonly InputComparisonVariant<boolean>[] = [
  { label: 'Off', value: false },
  { label: 'On', value: true },
]
