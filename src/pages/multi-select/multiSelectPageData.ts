export const languageOptions = [
  { value: 'en', label: 'English' },
  { value: 'fa', label: 'Persian' },
  { value: 'fr', label: 'French' },
  { value: 'de', label: 'German' },
  { value: 'it', label: 'Italian' },
  { value: 'ja', label: 'Japanese' },
  { value: 'ko', label: 'Korean' },
  { value: 'pt', label: 'Portuguese' },
  { value: 'es', label: 'Spanish' },
  { value: 'ar', label: 'Arabic', disabled: true },
]

export const multiSelectSource = 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/ListView/ListViewPage.xaml'

export const multiSelectExample = `import { useState } from 'react'
import { MultiSelect } from '@/components/blocks/MultiSelect'

const languages = [
  { value: 'en', label: 'English' },
  { value: 'fa', label: 'Persian' },
  { value: 'fr', label: 'French' },
]

export function LanguageSelect() {
  const [selected, setSelected] = useState(['en', 'fa'])

  return (
    <MultiSelect.Root items={languages} value={selected} onValueChange={setSelected}>
      <MultiSelect.Label>Languages</MultiSelect.Label>
      <MultiSelect.Trigger placeholder="Choose languages" />
      <MultiSelect.Content>
        {languages.map(({ value, label }) => (
          <MultiSelect.Item key={value} value={value}>{label}</MultiSelect.Item>
        ))}
      </MultiSelect.Content>
    </MultiSelect.Root>
  )
}`
