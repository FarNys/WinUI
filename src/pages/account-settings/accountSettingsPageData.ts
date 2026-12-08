export const accountSettingsSources = [
  { label: 'Windows app settings guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/design/app-settings/guidelines-for-app-settings' },
  { label: 'WinUI Gallery settings sample', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Pages/SettingsPage.xaml' },
] as const

export const sampleProfile = { name: 'Avery Morgan', email: 'avery.morgan@example.com' }

export const sampleDevices = {
  current: { name: 'Desktop PC', description: 'Windows 11 · Microsoft Edge' },
  other: { name: 'Work laptop', description: 'Windows 11 · Chrome' },
}

export const sampleNotifications = [
  { label: 'Product updates', description: 'Get an email when new features are released.', defaultChecked: true },
  { label: 'Weekly summary', description: 'Get a weekly email with a summary of your activity.', defaultChecked: false },
] satisfies readonly { label: string; description: string; defaultChecked: boolean }[]

export const accountSettingsExample = `import { useId } from 'react'
import { AccountSettingsRow } from '@/components/patterns/AccountSettingsRow'
import { ToggleSwitch } from '@/components/primitives/ToggleSwitch'

export function ProductUpdatesSetting() {
  const labelId = useId()
  const descriptionId = useId()

  return (
    <AccountSettingsRow
      label="Product updates"
      description="Get an email when new features are released."
      labelId={labelId}
      descriptionId={descriptionId}
    >
      <ToggleSwitch
        aria-labelledby={labelId}
        aria-describedby={descriptionId}
        defaultChecked
      />
    </AccountSettingsRow>
  )
}`
