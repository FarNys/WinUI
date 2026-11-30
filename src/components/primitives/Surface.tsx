import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import type { ComponentPropsWithRef } from 'react'

const surfaceStyles = cva('forced-colors:bg-SystemColorWindowColor forced-colors:bg-none', {
  variants: {
    material: {
      solid: 'bg-SolidBackgroundFillColorBase',
      acrylic: [
        'bg-AcrylicBackgroundFillColorDefault',
        'bg-linear-135 from-AccentFillColorDefault/5 via-AccentAcrylicBackgroundFillColorDefault/5 to-AccentFillColorDefault/5',
      ],
      mica: [
        'bg-SolidBackgroundFillColorBase',
        'bg-radial-[ellipse_at_top_left] from-AccentFillColorDefault/6 to-transparent',
      ],
    },
  },
  defaultVariants: {
    material: 'solid',
  },
})

export type SurfaceProps = ComponentPropsWithRef<'div'> & VariantProps<typeof surfaceStyles>

export function Surface({ material, className, ...props }: SurfaceProps) {
  return (
    <div
      {...props}
      className={cn(surfaceStyles({ material: material ?? undefined }), className)}
    />
  )
}
