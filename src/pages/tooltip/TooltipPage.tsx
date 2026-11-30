import { Tooltip } from '@/components/blocks/Tooltip'
import { Button } from '@/components/primitives/Button'
import { ButtonGalleryLayout, ButtonGallerySamples } from '@/pages/button/ButtonGalleryLayout'
import { tooltipExample, tooltipPlacements, tooltipSource } from './tooltipPageData'

export function TooltipPage() {
  return (
    <ButtonGalleryLayout
      title="Tooltip"
      description="Show a short hint when someone hovers over a control or focuses it with the keyboard."
      source={tooltipSource}
      example={tooltipExample}
    >
      <section>
        <h2 className="mb-4 typography-subtitle">Basic tooltip</h2>
        <div className="rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4">
          <Tooltip.Root>
            <Tooltip.Trigger render={<Button />}>Refresh</Tooltip.Trigger>
            <Tooltip.Content>Check for new files</Tooltip.Content>
          </Tooltip.Root>
        </div>
      </section>
      <div className="space-y-3">
        <ButtonGallerySamples
          title="Placement"
          samples={tooltipPlacements}
          renderSample={({ label, side }) => (
            <Tooltip.Root>
              <Tooltip.Trigger render={<Button />}>Show {label.toLowerCase()}</Tooltip.Trigger>
              <Tooltip.Content side={side}>{label} placement</Tooltip.Content>
            </Tooltip.Root>
          )}
        />
        <p className="typography-body text-TextFillColorSecondary">
          WinUIProvider shares the hover delay across tooltips. After one hint opens, move to another button to see its hint immediately.
        </p>
      </div>
    </ButtonGalleryLayout>
  )
}
