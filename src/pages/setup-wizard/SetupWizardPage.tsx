import { useId, useState, type ReactNode } from 'react'
import { SetupWizard } from '@/components/patterns/SetupWizard'
import { Checkbox } from '@/components/primitives/Checkbox'
import { RadioCardButton } from '@/components/primitives/RadioCardButton'
import { TextBox } from '@/components/primitives/TextBox'
import { ToggleSwitch } from '@/components/primitives/ToggleSwitch'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import {
  installerDefaults, notificationDefaults, setupWizardExample, setupWizardSamples,
  setupWizardSources, workspaceAccessOptions, workspaceDefaults,
} from './setupWizardPageData'

function ReviewDetails({ items }: { items: readonly (readonly [string, string])[] }) {
  return (
    <dl className="divide-y divide-CardStrokeColorDefault rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault typography-body">
      {items.map(([label, value]) => (
        <div key={label} className="flex flex-wrap justify-between gap-x-6 gap-y-1 px-4 py-3">
          <dt className="text-TextFillColorSecondary">{label}</dt>
          <dd className="min-w-0 wrap-anywhere typography-body-strong">{value}</dd>
        </div>
      ))}
    </dl>
  )
}

function WorkspaceSetup() {
  const [workspace, setWorkspace] = useState(workspaceDefaults)
  const nameId = useId()
  const accessGroup = useId()

  return (
    <SetupWizard
      variant="sidebar"
      finishLabel="Create workspace"
      completion={{ title: 'Workspace setup complete', description: `${workspace.name.trim()} is ready in this demo.` }}
      onReset={() => setWorkspace(workspaceDefaults)}
      steps={[
        {
          label: 'Workspace',
          title: 'Name your workspace',
          description: 'Choose a name your team will recognize.',
          content: (
            <div className="space-y-2">
              <label htmlFor={nameId} className="block typography-body-strong">Workspace name</label>
              <TextBox id={nameId} value={workspace.name} onChange={(event) => setWorkspace({ ...workspace, name: event.target.value })}
                placeholder="e.g. Studio North" required pattern={'.*\\S.*'} maxLength={60} />
            </div>
          ),
        },
        {
          label: 'Access',
          title: 'Choose who can join',
          description: 'Set how teammates get access to this workspace.',
          content: (
            <fieldset className="grid min-w-0 gap-2">
              <legend className="sr-only">Workspace access</legend>
              {workspaceAccessOptions.map((option) => (
                <RadioCardButton key={option.value} name={accessGroup} value={option.value} checked={workspace.access.value === option.value}
                  onChange={() => setWorkspace({ ...workspace, access: option })} description={option.description}>
                  {option.label}
                </RadioCardButton>
              ))}
            </fieldset>
          ),
        },
        {
          label: 'Updates',
          title: 'Set up activity updates',
          description: 'Get a weekly email with recent workspace activity.',
          content: (
            <ToggleSwitch checked={workspace.digest} onCheckedChange={(digest) => setWorkspace({ ...workspace, digest })}>
              Weekly digest
            </ToggleSwitch>
          ),
        },
        {
          label: 'Review',
          title: 'Review your workspace',
          description: 'Confirm the details before creating your workspace.',
          content: <ReviewDetails items={[
            ['Workspace name', workspace.name.trim()],
            ['Access', workspace.access.label],
            ['Weekly digest', workspace.digest ? 'On' : 'Off'],
          ]} />,
        },
      ]}
    />
  )
}

function AppInstallation() {
  const [installer, setInstaller] = useState(installerDefaults)
  const folderId = useId()

  return (
    <SetupWizard
      finishLabel="Install"
      completion={{ title: 'Installation complete', description: 'The Studio Notes installation demo has finished.' }}
      onReset={() => setInstaller(installerDefaults)}
      steps={[
        {
          label: 'Location',
          title: 'Choose an install location',
          description: 'Enter the folder where you want to install Studio Notes.',
          content: (
            <div className="space-y-2">
              <label htmlFor={folderId} className="block typography-body-strong">Destination folder</label>
              <TextBox id={folderId} value={installer.folder} onChange={(event) => setInstaller({ ...installer, folder: event.target.value })}
                required pattern={'.*\\S.*'} />
            </div>
          ),
        },
        {
          label: 'Shortcuts',
          title: 'Choose shortcuts',
          description: 'Choose where you want to open Studio Notes from.',
          content: (
            <div className="grid gap-2">
              <Checkbox checked={installer.desktopShortcut} onCheckedChange={(checked) => setInstaller({ ...installer, desktopShortcut: checked === true })}>
                Desktop shortcut
              </Checkbox>
              <Checkbox checked={installer.startShortcut} onCheckedChange={(checked) => setInstaller({ ...installer, startShortcut: checked === true })}>
                Start menu shortcut
              </Checkbox>
            </div>
          ),
        },
        {
          label: 'Review',
          title: 'Ready to install Studio Notes',
          description: 'Review where the app and its shortcuts will be placed.',
          content: <ReviewDetails items={[
            ['Install location', installer.folder.trim()],
            ['Desktop shortcut', installer.desktopShortcut ? 'Create' : 'Skip'],
            ['Start menu shortcut', installer.startShortcut ? 'Create' : 'Skip'],
          ]} />,
        },
      ]}
    />
  )
}

function NotificationSetup() {
  const [notifications, setNotifications] = useState(notificationDefaults)

  return (
    <SetupWizard
      variant="compact"
      finishLabel="Save preferences"
      completion={{ title: 'Preferences saved', description: 'Your notification setup is complete.' }}
      onReset={() => setNotifications(notificationDefaults)}
      steps={[
        {
          label: 'Channels',
          title: 'Choose notification channels',
          description: 'Decide where you want to receive activity updates.',
          content: (
            <div className="grid gap-2">
              <ToggleSwitch checked={notifications.desktop} onCheckedChange={(desktop) => setNotifications({ ...notifications, desktop })}>
                Desktop notifications
              </ToggleSwitch>
              <ToggleSwitch checked={notifications.email} onCheckedChange={(email) => setNotifications({ ...notifications, email })}>
                Email notifications
              </ToggleSwitch>
            </div>
          ),
        },
        {
          label: 'Review',
          title: 'Review your preferences',
          content: <ReviewDetails items={[
            ['Desktop', notifications.desktop ? 'On' : 'Off'],
            ['Email', notifications.email ? 'On' : 'Off'],
          ]} />,
        },
      ]}
    />
  )
}

function WizardExample({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  const titleId = useId()

  return (
    <section aria-labelledby={titleId} className="space-y-4">
      <div>
        <h2 id={titleId} className="typography-subtitle">{title}</h2>
        <p className="mt-1 typography-body text-TextFillColorSecondary">{description}</p>
      </div>
      {children}
    </section>
  )
}

export function SetupWizardPage() {
  return (
    <div className="space-y-10">
      <GalleryHeader
        title="Setup Wizard"
        description="Guide people through setup one decision at a time, with progress, review, and a clear completion state. Each example uses local demo data."
        sources={setupWizardSources}
      />
      <WizardExample {...setupWizardSamples.workspace}><WorkspaceSetup /></WizardExample>
      <WizardExample {...setupWizardSamples.installer}><AppInstallation /></WizardExample>
      <WizardExample {...setupWizardSamples.notifications}><NotificationSetup /></WizardExample>
      <GalleryExample summary="Notification setup React example">{setupWizardExample}</GalleryExample>
    </div>
  )
}
