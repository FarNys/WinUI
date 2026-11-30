import type { ProgressBarState } from "@/components/primitives/ProgressBar";

export const progressBarStates = [
  { label: "Running", state: "running" },
  { label: "Paused", state: "paused" },
  { label: "Error", state: "error" },
] as const satisfies readonly { label: string; state: ProgressBarState }[];

export const progressBarSource =
  "https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/ProgressBar/ProgressBarPage.xaml";

export const progressBarExample = `import { ProgressBar } from '@/components/primitives/ProgressBar'

<ProgressBar aria-label="Checking for updates" />
<ProgressBar aria-label="Uploading files" value={3} max={8} />
<ProgressBar aria-label="Downloading update" value={64} state="paused" />`;
