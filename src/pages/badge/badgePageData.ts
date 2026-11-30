import type { BadgeProps } from '@/components/primitives/Badge'

export const badgeVariants = [
  { label: 'Filled', variant: 'filled' },
  { label: 'Outline', variant: 'outline' },
  { label: 'Tint', variant: 'tint' },
  { label: 'Ghost', variant: 'ghost' },
] as const satisfies readonly { label: string; variant: BadgeProps['variant'] }[]

export const badgeColors = [
  { label: 'Brand', color: 'brand' },
  { label: 'Danger', color: 'danger' },
  { label: 'Important', color: 'important' },
  { label: 'Informative', color: 'informative' },
  { label: 'Severe', color: 'severe' },
  { label: 'Subtle', color: 'subtle' },
  { label: 'Success', color: 'success' },
  { label: 'Warning', color: 'warning' },
] as const satisfies readonly { label: string; color: BadgeProps['color'] }[]

export const badgeSizes = [
  { label: 'Extra small', size: 'xsmall' },
  { label: 'Small', size: 'small' },
  { label: 'Medium', size: 'medium' },
  { label: 'Large', size: 'large' },
] as const satisfies readonly { label: string; size: BadgeProps['size'] }[]

export const badgeShapes = [
  { label: 'Circular', shape: 'circular' },
  { label: 'Rounded', shape: 'rounded' },
  { label: 'Square', shape: 'square' },
] as const satisfies readonly { label: string; shape: BadgeProps['shape'] }[]

export const badgeSource = 'https://www.figma.com/design/j9MRZPx5ppiiiBPrSvv8LO/Microsoft-Fluent-2-Web--Community-?node-id=8911-3186'

export const badgeExample = `import { Badge } from '@/components/primitives/Badge'
import { CheckIcon } from '@/components/icons/CheckIcon'

<Badge>New</Badge>
<Badge variant="tint" color="success" startIcon={<CheckIcon />}>
  Verified
</Badge>
<Badge variant="outline" color="informative" shape="rounded" size="xsmall">
  12
</Badge>
<Badge color="success" startIcon={<CheckIcon />} aria-label="Verified" />`
