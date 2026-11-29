import type { ProgressRingSize } from '../../components/winui/ProgressRing'

export const progressRingSizes = [
  { label: 'Extra small (24 px)', size: 'xsmall' },
  { label: 'Small (28 px)', size: 'small' },
  { label: 'Medium (32 px)', size: 'medium' },
  { label: 'Large (40 px)', size: 'large' },
] as const satisfies readonly { label: string; size: ProgressRingSize }[]

export const progressRingSource = 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/ProgressRing/ProgressRingPage.xaml'

export const progressRingExample = `import { ProgressRing } from './components/winui/ProgressRing'

<ProgressRing aria-label="Signing in" active={isSigningIn} />
<ProgressRing aria-label="Restoring files" value={3} max={8} size="large" />`
