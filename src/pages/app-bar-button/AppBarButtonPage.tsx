import { useState } from 'react'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { AppBarButton } from '@/components/primitives/AppBarButton'
import { ButtonGalleryLayout, ButtonGallerySamples } from '@/pages/button/ButtonGalleryLayout'
import { buttonStates } from '@/pages/button/buttonPageData'
import { appBarButtonExample, appBarButtonPositions, appBarButtonSource } from './appBarButtonPageData'

export function AppBarButtonPage() {
  const [activations, setActivations] = useState(0)

  function activate() {
    setActivations((count) => count + 1)
  }

  return (
    <ButtonGalleryLayout
      title="AppBarButton"
      description="Run a toolbar command with an icon and a short label. Use the compact layout when space is limited."
      source={appBarButtonSource}
      example={appBarButtonExample}
    >
      <div className="space-y-3">
        <ButtonGallerySamples
          title="Label placement"
          samples={appBarButtonPositions}
          renderSample={({ value }) => (
            <AppBarButton icon={<CheckIcon />} label="Confirm" labelPosition={value} onClick={activate} />
          )}
        />
        <p role="status" className="typography-body text-TextFillColorSecondary">
          {activations ? `Confirm activated ${activations} ${activations === 1 ? 'time' : 'times'}.` : 'Activate any Confirm button.'}
        </p>
      </div>

      <ButtonGallerySamples
        title="States"
        samples={buttonStates}
        renderSample={({ preview, disabled }) => (
          <div inert={Boolean(preview)} aria-hidden={preview ? true : undefined} className="max-w-full">
            <AppBarButton
              icon={<CheckIcon />}
              label="Confirm"
              disabled={disabled}
              data-preview-state={preview}
              onClick={preview ? undefined : activate}
            />
          </div>
        )}
      />
    </ButtonGalleryLayout>
  )
}
