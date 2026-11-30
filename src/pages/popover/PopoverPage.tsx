import { useState } from 'react'
import { Popover } from '@/components/blocks/Popover'
import { Button } from '@/components/primitives/Button'
import { ToggleSwitch } from '@/components/primitives/ToggleSwitch'
import { ButtonGalleryLayout, ButtonGallerySamples } from '@/pages/button/ButtonGalleryLayout'
import { popoverExample, popoverPlacements, popoverSource } from './popoverPageData'

export function PopoverPage() {
  const [preview, setPreview] = useState(true)

  return (
    <ButtonGalleryLayout
      title="Popover"
      description="Open a WinUI Flyout-inspired panel next to a control to show related content or actions. Press Escape or click outside to dismiss it."
      source={popoverSource}
      example={popoverExample}
    >
      <section>
        <h2 className="mb-4 typography-subtitle">Interactive content</h2>
        <div className="flex flex-wrap items-center gap-3 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4">
          <Popover.Root>
            <Popover.Trigger render={<Button />}>View options</Popover.Trigger>
            <Popover.Content>
              <div className="space-y-3">
                <div className="space-y-1">
                  <Popover.Title>View options</Popover.Title>
                  <Popover.Description>Choose how files appear in this view.</Popover.Description>
                </div>
                <ToggleSwitch checked={preview} onCheckedChange={setPreview}>Show previews</ToggleSwitch>
                <div className="flex justify-end">
                  <Popover.Close render={<Button variant="accent" />}>Done</Popover.Close>
                </div>
              </div>
            </Popover.Content>
          </Popover.Root>
          <p role="status" className="typography-body text-TextFillColorSecondary">Previews are {preview ? 'on' : 'off'}.</p>
        </div>
      </section>
      <ButtonGallerySamples
        title="Placement"
        samples={popoverPlacements}
        renderSample={({ label, side }) => (
          <Popover.Root>
            <Popover.Trigger render={<Button />}>Open {label.toLowerCase()}</Popover.Trigger>
            <Popover.Content side={side} align="center" className="w-44">
              <Popover.Title>{label} placement</Popover.Title>
              <Popover.Description className="mt-1">The panel adjusts to fit the available space.</Popover.Description>
            </Popover.Content>
          </Popover.Root>
        )}
      />
    </ButtonGalleryLayout>
  )
}
