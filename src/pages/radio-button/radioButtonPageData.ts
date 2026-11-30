import type { InputComparisonVariant } from '@/pages/input-control/InputControlComparisons'

export const radioButtonExample = {
  name: 'RadioButton',
  description: 'Select one option from a group of related choices.',
  sampleTitle: 'Choose an appearance',
  source: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/RadioButton/RadioButtonPage.xaml',
  example: `import { RadioButton } from '@/components/primitives/RadioButton'

<fieldset>
  <legend>Appearance</legend>
  <RadioButton name="appearance" value="system" defaultChecked>Use system setting</RadioButton>
  <RadioButton name="appearance" value="light">Light</RadioButton>
  <RadioButton name="appearance" value="dark">Dark</RadioButton>
</fieldset>`,
}

export const appearanceOptions = [
  { value: 'system', label: 'Use system setting' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
]

export const radioButtonVariants: readonly InputComparisonVariant<boolean>[] = [
  { label: 'Unselected', value: false },
  { label: 'Selected', value: true },
]
