import type { AppBarButtonProps } from '@/components/primitives/AppBarButton'

export const appBarButtonPositions = [
  { label: 'Below the icon', value: 'bottom' },
  { label: 'Beside the icon', value: 'end' },
  { label: 'Compact', value: 'collapsed' },
] as const satisfies readonly { label: string; value: NonNullable<AppBarButtonProps['labelPosition']> }[]

export const appBarButtonSource = 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/AppBarButton/AppBarButtonPage.xaml'

export const appBarButtonExample = `import { CheckIcon } from '@/components/icons/CheckIcon'
import { AppBarButton } from '@/components/primitives/AppBarButton'

<AppBarButton icon={<CheckIcon />} label="Confirm" onClick={confirm} />
<AppBarButton icon={<CheckIcon />} label="Confirm" labelPosition="end" onClick={confirm} />

<AppBarButton
  icon={<CheckIcon />}
  label="Confirm"
  labelPosition="collapsed"
  onClick={confirm}
/>`
