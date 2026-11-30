import type { ButtonProps } from '@/components/primitives/Button'

export const buttonVariants = [
  { value: 'standard', label: 'Standard', description: 'Use for actions such as Cancel or Open.' },
  { value: 'accent', label: 'Accent', description: 'Give the primary action, such as Save, more emphasis.' },
  { value: 'subtle', label: 'Subtle', description: 'Use for supporting actions where a border would add visual weight.' },
] as const satisfies ReadonlyArray<{
  value: NonNullable<ButtonProps['variant']>
  label: string
  description: string
}>

export const buttonStates: ReadonlyArray<{
  label: string
  preview?: ButtonProps['data-preview-state']
  disabled?: boolean
}> = [
  { label: 'Rest' },
  { label: 'Hover', preview: 'hover' },
  { label: 'Pressed', preview: 'pressed' },
  { label: 'Disabled', disabled: true },
  { label: 'Focus', preview: 'focus' },
]

export const buttonMenuVariants: ReadonlyArray<{
  label: string
  variant?: ButtonProps['variant']
  disabled?: boolean
}> = [
  ...buttonVariants.map(({ label, value }) => ({ label, variant: value })),
  { label: 'Disabled', disabled: true },
]

export const buttonSizes = [
  { value: 'xsmall', label: 'Extra small', height: 24 },
  { value: 'small', label: 'Small', height: 28 },
  { value: 'medium', label: 'Medium', height: 32 },
  { value: 'large', label: 'Large', height: 40 },
] as const satisfies ReadonlyArray<{
  value: NonNullable<ButtonProps['size']>
  label: string
  height: number
}>

export const buttonIconPlacements = [
  { prop: 'startIcon', label: 'Icon before text' },
  { prop: 'endIcon', label: 'Icon after text' },
] as const satisfies ReadonlyArray<{
  prop: keyof Pick<ButtonProps, 'startIcon' | 'endIcon'>
  label: string
}>

export const buttonSources = [
  { label: 'WinUI Gallery', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/Button/ButtonPage.xaml' },
  { label: 'Figma UI kit', href: 'https://www.figma.com/design/L4IYV5LANKg3xjBby239O5/Windows-UI-kit--Community-?node-id=72491-280391' },
]

export const buttonExample = `import { CheckIcon } from '@/components/icons/CheckIcon'
import { Button } from '@/components/primitives/Button'

<Button variant="accent" size="medium" type="submit" startIcon={<CheckIcon />}>
  Save changes
</Button>

<Button endIcon={<CheckIcon />}>
  Confirm
</Button>

<Button icon={<CheckIcon />} size="small" aria-label="Confirm" />`
