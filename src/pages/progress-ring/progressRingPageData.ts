import type { ProgressRingSize } from "@/components/primitives/ProgressRing";

export const progressRingSizes = [
  { label: "Extra extra small (20 px)", size: "xxsmall" },
  { label: "Extra small (24 px)", size: "xsmall" },
  { label: "Small (28 px)", size: "small" },
  { label: "Medium (32 px)", size: "medium" },
  { label: "Large (40 px)", size: "large" },
] as const satisfies readonly { label: string; size: ProgressRingSize }[];

export const progressRingSource =
  "https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/ProgressRing/ProgressRingPage.xaml";

export const progressRingExample = `import { Button } from '@/components/primitives/Button'
import { ProgressRing } from '@/components/primitives/ProgressRing'

<ProgressRing aria-label="Signing in" active={isSigningIn} />
<ProgressRing aria-label="Restoring files" value={3} max={8} size="large" />

<div className="relative inline-flex items-center">
  <Button size="xsmall" className="ps-8" aria-busy="true" disabled>Saving…</Button>
  <ProgressRing size="xxsmall" className="pointer-events-none absolute start-1" aria-hidden="true" />
</div>`;
