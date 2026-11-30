import { CheckIcon } from '@/components/icons/CheckIcon'
import { Badge } from '@/components/primitives/Badge'
import { ButtonGalleryLayout, ButtonGallerySamples } from '@/pages/button/ButtonGalleryLayout'
import { badgeColors, badgeExample, badgeShapes, badgeSizes, badgeSource, badgeVariants } from './badgePageData'

const contentSamples = [
  { label: 'Text', preview: <Badge>New</Badge> },
  { label: 'Count', preview: <Badge>12</Badge> },
  { label: 'Leading icon', preview: <Badge color="success" startIcon={<CheckIcon />}>Verified</Badge> },
  { label: 'Trailing icon', preview: <Badge color="success" endIcon={<CheckIcon />}>Verified</Badge> },
  { label: 'Icon only', preview: <Badge color="success" startIcon={<CheckIcon />} aria-label="Verified" /> },
]

export function BadgePage() {
  return (
    <ButtonGalleryLayout
      title="Badge"
      description="Show a short status, count, or category beside the content it describes."
      source={badgeSource}
      sourceLabel="Fluent 2 Figma reference"
      example={badgeExample}
    >
      <section>
        <h2 id="badge-colors" className="mb-4 typography-subtitle">Colors and appearances</h2>
        <div className="rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault px-2 sm:px-4">
          <table aria-labelledby="badge-colors" className="w-full table-fixed text-center typography-caption">
            <thead className="text-TextFillColorSecondary">
              <tr>
                <th scope="col" className="w-[27%] py-3 text-start font-normal">Color</th>
                {badgeVariants.map(({ label, variant }) => (
                  <th key={variant} scope="col" className="py-3 font-normal">{label}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {badgeColors.map(({ label, color }) => (
                <tr key={color} className="border-t border-DividerStrokeColorDefault">
                  <th scope="row" className="py-3 pe-1 text-start font-normal wrap-anywhere sm:typography-body">{label}</th>
                  {badgeVariants.map(({ variant }) => (
                    <td key={variant} className="px-0.5"><Badge variant={variant} color={color} size="xsmall">Tag</Badge></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ButtonGallerySamples title="Sizes" samples={badgeSizes} renderSample={({ size }) => <Badge size={size}>New</Badge>} />
      <ButtonGallerySamples title="Shapes" samples={badgeShapes} renderSample={({ shape }) => <Badge shape={shape}>New</Badge>} />
      <ButtonGallerySamples title="Content" samples={contentSamples} renderSample={({ preview }) => preview} />
    </ButtonGalleryLayout>
  )
}
