import { useState } from 'react'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { LoadingButton } from '@/components/primitives/LoadingButton'
import { ToggleSwitch } from '@/components/primitives/ToggleSwitch'
import { GalleryLayout, GallerySamples } from '@/pages/GalleryLayout'
import { buttonSizes, buttonVariants } from '@/pages/button/buttonPageData'
import { loadingButtonPage, loadingButtonPlacements } from './loadingButtonPageData'

export function LoadingButtonPage() {
  const [isLoading, setIsLoading] = useState(false)

  return (
    <GalleryLayout {...loadingButtonPage}>
      <div className="space-y-3">
        <ToggleSwitch checked={isLoading} onCheckedChange={setIsLoading}>Loading</ToggleSwitch>
        <GallerySamples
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

      <GallerySamples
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

      <GallerySamples
        title="Sizes"
        samples={buttonSizes}
        renderSample={({ value }) => <LoadingButton size={value} isLoading>Save</LoadingButton>}
      />
    </GalleryLayout>
  )
}
