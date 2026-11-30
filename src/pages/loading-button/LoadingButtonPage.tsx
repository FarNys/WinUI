import { useState } from 'react'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { LoadingButton } from '@/components/primitives/LoadingButton'
import { ToggleSwitch } from '@/components/primitives/ToggleSwitch'
import { ButtonGalleryLayout, ButtonGallerySamples } from '@/pages/button/ButtonGalleryLayout'
import { buttonSizes, buttonVariants } from '@/pages/button/buttonPageData'
import { loadingButtonPage, loadingButtonPlacements } from './loadingButtonPageData'

export function LoadingButtonPage() {
  const [isLoading, setIsLoading] = useState(false)

  return (
    <ButtonGalleryLayout {...loadingButtonPage}>
      <div className="space-y-3">
        <ToggleSwitch checked={isLoading} onCheckedChange={setIsLoading}>Loading</ToggleSwitch>
        <ButtonGallerySamples
          title="Icon placement"
          samples={loadingButtonPlacements}
          renderSample={({ label, placement }) => {
            const sampleProps = {
              'aria-label': `Save, ${label.toLowerCase()}`,
              isLoading,
              onClick: () => setIsLoading(true),
            }

            if (placement === 'only') return <LoadingButton {...sampleProps} icon={<CheckIcon />} />

            return (
              <LoadingButton
                {...sampleProps}
                startIcon={placement === 'start' ? <CheckIcon /> : undefined}
                endIcon={placement === 'end' ? <CheckIcon /> : undefined}
              >
                Save
              </LoadingButton>
            )
          }}
        />
      </div>

      <ButtonGallerySamples
        title="Variants"
        samples={buttonVariants}
        renderSample={({ value }) => (
          <div className="grid justify-items-center gap-2" inert>
            <LoadingButton variant={value} startIcon={<CheckIcon />}>Save</LoadingButton>
            <LoadingButton variant={value} isLoading>Saving</LoadingButton>
            <LoadingButton variant={value} disabled>Save</LoadingButton>
          </div>
        )}
      />

      <ButtonGallerySamples
        title="Sizes"
        samples={buttonSizes}
        renderSample={({ value }) => <LoadingButton size={value} isLoading>Save</LoadingButton>}
      />
    </ButtonGalleryLayout>
  )
}
