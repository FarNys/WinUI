import type { InfoBarSeverity } from "@/components/primitives/InfoBar";

export const infoBarSeverities = [
  {
    label: "Informational",
    severity: "informational",
    title: "Update available",
    message: "Restart the app to install the update.",
  },
  {
    label: "Success",
    severity: "success",
    title: "Changes saved",
    message: "Your preferences are up to date.",
  },
  {
    label: "Warning",
    severity: "warning",
    title: "Storage is almost full",
    message: "Free up space to keep syncing.",
  },
  {
    label: "Error",
    severity: "error",
    title: "Connection lost",
    message: "Reconnect to continue working.",
  },
] as const satisfies readonly {
  label: string;
  severity: InfoBarSeverity;
  title: string;
  message: string;
}[];

export const infoBarSource =
  "https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/InfoBar/InfoBarPage.xaml";

export const infoBarExample = `import { Button } from '@/components/primitives/Button'
import { InfoBar } from '@/components/primitives/InfoBar'

<InfoBar defaultOpen title="Changes saved" severity="success" />

<InfoBar
  open={connectionLost}
  onOpenChange={setConnectionLost}
  severity="error"
  title="Connection lost"
  message="Reconnect to continue working."
  action={<Button onClick={reconnect}>Reconnect</Button>}
/>`;
