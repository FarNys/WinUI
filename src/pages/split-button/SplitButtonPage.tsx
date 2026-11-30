import { useState } from 'react'
import { SplitButton, type SplitButtonRootProps } from '@/components/blocks/SplitButton'
import { ButtonGalleryLayout, ButtonGallerySamples } from '@/pages/button/ButtonGalleryLayout'
import { buttonMenuVariants, buttonSizes } from '@/pages/button/buttonPageData'
import { alternativeExportFormats, defaultExportFormat, splitButtonExample, splitButtonSource } from './splitButtonPageData'

type ExportFormat = typeof defaultExportFormat | typeof alternativeExportFormats[number]

function ExportButton({ onExport, ...props }: Pick<SplitButtonRootProps, 'disabled' | 'size' | 'variant'> & {
  onExport: (format: ExportFormat) => void
}) {
  return (
    <SplitButton.Root {...props}>
      <SplitButton.Primary onClick={() => onExport(defaultExportFormat)}>Export PDF</SplitButton.Primary>
      <SplitButton.Trigger aria-label="More export formats" />
      <SplitButton.Content>
        {alternativeExportFormats.map((format) => (
          <SplitButton.Item key={format} onClick={() => onExport(format)}>Export {format}</SplitButton.Item>
        ))}
      </SplitButton.Content>
    </SplitButton.Root>
  )
}

export function SplitButtonPage() {
  const [format, setFormat] = useState<ExportFormat>()

  return (
    <ButtonGalleryLayout
      title="SplitButton"
      description="Run the primary action from the main button or open a menu of related actions with the arrow."
      source={splitButtonSource}
      example={splitButtonExample}
    >
      <div className="space-y-3">
        <ButtonGallerySamples
          title="Variants"
          samples={buttonMenuVariants}
          renderSample={({ variant, disabled }) => <ExportButton variant={variant} disabled={disabled} onExport={setFormat} />}
        />
        <p role="status" className="min-h-5 typography-body text-TextFillColorSecondary">
          {format ? `Last export action: ${format}` : 'Try Export PDF or choose another format from the menu.'}
        </p>
      </div>
      <ButtonGallerySamples
        title="Sizes"
        samples={buttonSizes}
        renderSample={({ value }) => <ExportButton size={value} onExport={setFormat} />}
      />
    </ButtonGalleryLayout>
  )
}
