export const setupWizardSamples = {
  workspace: {
    title: 'Workspace setup',
    description: 'A step list keeps the full sequence visible while you configure a workspace.',
  },
  installer: {
    title: 'App installation',
    description: 'Choose a destination and shortcuts in a simulated installer with horizontal steps.',
  },
  notifications: {
    title: 'Notification setup',
    description: 'A compact card uses a progress bar for a short preferences flow.',
  },
}

export const workspaceAccessOptions = [
  { value: 'private', label: 'Invite only', description: 'Only people you invite can join.' },
  { value: 'team', label: 'Open to your team', description: 'Anyone in your organization can join.' },
]
export const workspaceDefaults = { name: '', access: workspaceAccessOptions[0], digest: true }

export const installerDefaults = { folder: 'C:\\Program Files\\Studio Notes', desktopShortcut: false, startShortcut: true }
export const notificationDefaults = { desktop: true, email: false }

export const setupWizardSources = [
  { label: 'Windows wizard guidance', href: 'https://learn.microsoft.com/en-us/windows/win32/uxguide/win-wizards' },
  { label: 'WinUI controls', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/' },
]

export const setupWizardExample = `import { useState } from 'react'
import { SetupWizard } from '@/components/patterns/SetupWizard'
import { ToggleSwitch } from '@/components/primitives/ToggleSwitch'

export function NotificationSetup() {
  const [desktop, setDesktop] = useState(true)
  const [email, setEmail] = useState(false)

  return (
    <SetupWizard
      variant="compact"
      finishLabel="Save preferences"
      onReset={() => {
        setDesktop(true)
        setEmail(false)
      }}
      completion={{
        title: 'Preferences saved',
        description: 'Your notification setup is complete.',
      }}
      steps={[
        {
          label: 'Channels',
          title: 'Choose notification channels',
          description: 'Decide where you want to receive activity updates.',
          content: (
            <div className="grid gap-2">
              <ToggleSwitch checked={desktop} onCheckedChange={setDesktop}>
                Desktop notifications
              </ToggleSwitch>
              <ToggleSwitch checked={email} onCheckedChange={setEmail}>
                Email notifications
              </ToggleSwitch>
            </div>
          ),
        },
        {
          label: 'Review',
          title: 'Review your preferences',
          content: (
            <dl className="grid grid-cols-[1fr_auto] gap-2 typography-body">
              <dt>Desktop</dt><dd>{desktop ? 'On' : 'Off'}</dd>
              <dt>Email</dt><dd>{email ? 'On' : 'Off'}</dd>
            </dl>
          ),
        },
      ]}
    />
  )
}`
