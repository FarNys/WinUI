import { useState } from 'react'
import { MultiSelect, type MultiSelectRootProps } from '@/components/blocks/MultiSelect'
import { ButtonGalleryLayout, ButtonGallerySamples } from '@/pages/button/ButtonGalleryLayout'
import { buttonSizes, buttonStates } from '@/pages/button/buttonPageData'
import { languageOptions, multiSelectExample, multiSelectSource } from './multiSelectPageData'

function LanguageSelect({ label, disabled, size, preview, initialValue = [] }: {
  label: string
  disabled?: boolean
  size?: MultiSelectRootProps<string>['size']
  preview?: (typeof buttonStates)[number]['preview']
  initialValue?: string[]
}) {
  const [languages, setLanguages] = useState(initialValue)

  return (
    <MultiSelect.Root
      items={languageOptions}
      value={languages}
      onValueChange={setLanguages}
      disabled={disabled}
      size={size}
    >
      <MultiSelect.Label>{label}</MultiSelect.Label>
      <MultiSelect.Trigger placeholder="Choose languages" data-preview-state={preview} />
      <MultiSelect.Content>
        {languageOptions.map(({ value, label, disabled }) => (
          <MultiSelect.Item key={value} value={value} disabled={disabled}>{label}</MultiSelect.Item>
        ))}
      </MultiSelect.Content>
    </MultiSelect.Root>
  )
}

export function MultiSelectPage() {
  return (
    <ButtonGalleryLayout
      title="MultiSelect"
      description="Choose one or more values from a list. The list stays open while you change your selection."
      source={multiSelectSource}
      sourceLabel="WinUI Gallery list selection"
      example={multiSelectExample}
    >
      <section className="rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4 sm:p-5">
        <div className="w-full max-w-56">
          <LanguageSelect label="Languages" initialValue={['en', 'fa']} />
        </div>
      </section>
      <ButtonGallerySamples
        title="States"
        samples={buttonStates}
        renderSample={({ preview, disabled }) => (
          <div inert={!disabled} className="w-full max-w-56">
            <LanguageSelect label="Languages" initialValue={['en', 'fa']} preview={preview} disabled={disabled} />
          </div>
        )}
      />
      <ButtonGallerySamples
        title="Sizes"
        samples={buttonSizes}
        renderSample={({ label, value }) => (
          <div className="w-full max-w-56">
            <LanguageSelect label={`${label} languages`} initialValue={['en']} size={value} />
          </div>
        )}
      />
    </ButtonGalleryLayout>
  )
}
