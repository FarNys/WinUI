import { useId, useState } from 'react'
import { Button } from '@/components/primitives/Button'
import { RadioButton } from '@/components/primitives/RadioButton'
import { Skeleton, type SkeletonAnimation } from '@/components/primitives/Skeleton'
import { ButtonGalleryLayout, ButtonGallerySamples } from '@/pages/button/ButtonGalleryLayout'
import { skeletonAnimations, skeletonExample, skeletonShapes, skeletonSource } from './skeletonPageData'

export function SkeletonPage() {
  const [loading, setLoading] = useState(true)
  const [animation, setAnimation] = useState<SkeletonAnimation>('wave')
  const animationGroup = useId()

  return (
    <ButtonGalleryLayout
      title="Skeleton"
      description="Reserve space for content while it loads. Match the shape and size of each placeholder to the content that will appear there."
      source={skeletonSource}
      sourceLabel="Fluent 2 Skeleton"
      example={skeletonExample}
    >
      <section>
        <h2 className="mb-4 typography-subtitle">Loading preview</h2>
        <div className="grid gap-4 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4">
          <p role="status" className="sr-only">{loading ? 'Loading profile…' : 'Profile loaded.'}</p>
          <div className="flex min-w-0 items-center gap-3 rounded-sm bg-SolidBackgroundFillColorBase p-4" aria-busy={loading}>
            {loading ? (
              <>
                <Skeleton variant="circle" animation={animation} />
                <div className="grid min-w-0 flex-1 gap-1">
                  <Skeleton animation={animation} className="max-w-32" />
                  <Skeleton animation={animation} className="max-w-24" />
                </div>
              </>
            ) : (
              <>
                <span aria-hidden="true" className="grid size-control-large shrink-0 place-items-center rounded-full bg-ControlAltFillColorQuarternary typography-body-strong">MC</span>
                <div className="min-w-0 wrap-anywhere">
                  <p className="typography-body-strong">Maya Chen</p>
                  <p className="typography-body text-TextFillColorSecondary">Product designer</p>
                </div>
              </>
            )}
          </div>
          <fieldset>
            <legend className="typography-body-strong">Animation</legend>
            <div className="flex flex-wrap gap-x-4">
              {skeletonAnimations.map(({ label, value }) => (
                <RadioButton key={value} name={animationGroup} value={value} checked={animation === value} onChange={() => setAnimation(value)}>
                  {label}
                </RadioButton>
              ))}
            </div>
          </fieldset>
          <Button className="justify-self-start" onClick={() => setLoading((current) => !current)}>
            {loading ? 'Show content' : 'Show loading state'}
          </Button>
        </div>
      </section>

      <ButtonGallerySamples
        title="Shapes"
        samples={skeletonShapes}
        renderSample={({ variant, className }) => (
          <Skeleton variant={variant} animation="none" className={className} />
        )}
      />
    </ButtonGalleryLayout>
  )
}
