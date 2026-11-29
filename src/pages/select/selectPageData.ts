export const selectOptions = [
  { value: 'system', label: 'System default' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'custom', label: 'Custom', disabled: true },
]

export const selectSource = 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/ComboBox/ComboBoxPage.xaml'

export const selectExample = `import { Select } from './components/winui/blocks/Select'

const themes = [
  { value: 'system', label: 'System default' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
]

<Select.Root items={themes} name="theme" defaultValue="system">
  <Select.Label>Theme</Select.Label>
  <Select.Trigger placeholder="Choose a theme" />
  <Select.Content>
    {themes.map(({ value, label }) => (
      <Select.Item key={value} value={value}>{label}</Select.Item>
    ))}
  </Select.Content>
</Select.Root>`
