import { AddFolderIcon } from '@/components/icons/AddFolderIcon'
import { FolderIcon } from '@/components/icons/FolderIcon'
import { PersonIcon } from '@/components/icons/PersonIcon'
import { SearchIcon } from '@/components/icons/SearchIcon'
import type { OnboardingTask, OnboardingTourStep } from '@/components/patterns/Onboarding'

export const onboardingSources = [
  { label: 'Teaching tip guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/dialogs-and-flyouts/teaching-tip' },
  { label: 'WinUI Gallery TeachingTip sample', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/TeachingTip/TeachingTipPage.xaml' },
]

export const welcomeFeatures = [
  { title: 'Organize your work', description: 'Keep notes and files together in projects.', icon: FolderIcon },
  { title: 'Work with your team', description: 'Share projects with the people who need them.', icon: PersonIcon },
  { title: 'Find things quickly', description: 'Search across your project library.', icon: SearchIcon },
]

export const libraryTourSteps = [
  { command: 'New project', icon: AddFolderIcon, title: 'Start a project', description: 'Use New project to give related notes and files a home of their own.' },
  { command: 'Search', icon: SearchIcon, title: 'Find a project', description: 'Open Search and enter a project name to jump straight to it.' },
  { command: 'Share', icon: PersonIcon, title: 'Bring in teammates', description: 'Use Share to invite teammates to the selected project.' },
] as const satisfies readonly [OnboardingTourStep, ...OnboardingTourStep[]]

export const libraryProjects = [
  { name: 'Project brief', detail: '3 files' },
  { name: 'Research notes', detail: '6 files' },
]

export const onboardingTasks = [
  { id: 'profile', title: 'Set up your profile', description: 'Add a name and a photo so teammates can recognize you.' },
  { id: 'project', title: 'Create a project', description: 'Give your team a place to collect notes and files.' },
  { id: 'invite', title: 'Invite a teammate', description: 'Share the project with someone you work with.' },
] as const satisfies readonly OnboardingTask[]

export const welcomeExample = `import { useState } from 'react'
import { OnboardingWelcome } from '@/components/patterns/Onboarding'
import { Button } from '@/components/primitives/Button'

export function Welcome({ onStart }: { onStart: () => void }) {
  const [dismissed, setDismissed] = useState(false)

  if (dismissed) return <Button onClick={() => setDismissed(false)}>Show welcome</Button>

  return (
    <OnboardingWelcome
      title="Welcome to Studio Notes"
      description="A shared space for your team's projects."
      features={[{ title: 'Organize your work', description: 'Keep notes and files in one place.' }]}
      actions={(
        <>
          <Button variant="accent" onClick={onStart}>Get started</Button>
          <Button variant="subtle" onClick={() => setDismissed(true)}>Skip for now</Button>
        </>
      )}
    />
  )
}`

export const tourExample = `import { OnboardingTour } from '@/components/patterns/Onboarding'

export function LibraryTour() {
  return (
    <OnboardingTour
      title="Project library"
      steps={[
        { command: 'New project', title: 'Start a project', description: 'Keep related files together.' },
        { command: 'Share', title: 'Invite teammates', description: 'Give others access to the project.' },
      ]}
    />
  )
}`

export const checklistExample = `import { useState } from 'react'
import { OnboardingChecklist } from '@/components/patterns/Onboarding'

const tasks = [
  { id: 'profile', title: 'Set up your profile', description: 'Add your name and photo.' },
  { id: 'project', title: 'Create a project', description: 'Collect notes and files in one place.' },
]

export function GettingStarted() {
  const [completedIds, setCompletedIds] = useState<string[]>([])

  return (
    <OnboardingChecklist
      title="Get started with Studio Notes"
      tasks={tasks}
      completedIds={completedIds}
      onTaskChange={(id, checked) => setCompletedIds((current) => (
        checked ? [...current, id] : current.filter((item) => item !== id)
      ))}
      onReset={() => setCompletedIds([])}
    />
  )
}`
