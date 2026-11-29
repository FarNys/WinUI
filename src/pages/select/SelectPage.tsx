import { useState } from 'react'
import { Select, type SelectRootProps, type SelectTriggerProps } from '../../components/winui/blocks/Select'
import { ButtonGalleryLayout, ButtonGallerySamples } from '../button/ButtonGalleryLayout'
import { buttonSizes, buttonStates } from '../button/buttonPageData'
import { selectExample, selectOptions, selectSource } from './selectPageData'

function ThemeSelect({ label, preview, ...props }: SelectRootProps<string> & {
  label: string
  preview?: SelectTriggerProps['data-preview-state']
}) {
  return (
    <Select.Root {...props} items={selectOptions}>
      <Select.Label>{label}</Select.Label>
      <Select.Trigger placeholder="Choose a theme" data-preview-state={preview} />
      <Select.Content>
        {selectOptions.map(({ value, label, disabled }) => (
          <Select.Item key={value} value={value} disabled={disabled}>{label}</Select.Item>
        ))}
      </Select.Content>
    </Select.Root>
  )
}

export function SelectPage() {
  const [theme, setTheme] = useState<string | null>(null)

  return (
    <ButtonGalleryLayout
      title="Select"
      description="Choose a single value from a list. The closed control displays the current selection or a placeholder."
      source={selectSource}
      example={selectExample}
    >
      <section className="rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4 sm:p-5">
        <div className="w-full max-w-56">
          <ThemeSelect label="Theme" value={theme} onValueChange={setTheme} />
        </div>
      </section>
      <ButtonGallerySamples
        title="States"
        samples={buttonStates}
        renderSample={({ preview, disabled }) => (
          <div inert={!disabled} className="w-full max-w-56">
            <ThemeSelect label="Theme" defaultValue="light" preview={preview} disabled={disabled} />
          </div>
        )}
      />
      <ButtonGallerySamples
        title="Sizes"
        samples={buttonSizes}
        renderSample={({ label, value }) => (
          <div className="w-full max-w-56">
            <ThemeSelect label={`${label} theme`} defaultValue="light" size={value} />
          </div>
        )}
      />
    </ButtonGalleryLayout>
  )
}
