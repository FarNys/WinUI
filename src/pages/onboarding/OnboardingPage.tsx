import { useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Card } from '@/components/blocks/Card'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { FolderIcon } from '@/components/icons/FolderIcon'
import { GridIcon } from '@/components/icons/GridIcon'
import { OnboardingChecklist, OnboardingTour, OnboardingWelcome } from '@/components/patterns/Onboarding'
import { Button } from '@/components/primitives/Button'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import {
  checklistExample, libraryProjects, libraryTourSteps, onboardingSources, onboardingTasks,
  tourExample, welcomeExample, welcomeFeatures,
} from './onboardingPageData'

function WelcomePreview() {
  const statusId = useId()
  const [state, setState] = useState<'welcome' | 'started' | 'skipped'>('welcome')
  const hasInteracted = useRef(false)
  const action = useRef<HTMLButtonElement>(null)

  useLayoutEffect(() => {
    if (hasInteracted.current) action.current?.focus()
  }, [state])

  function show(next: typeof state) {
    hasInteracted.current = true
    setState(next)
  }

  return state === 'welcome' ? (
    <OnboardingWelcome
      title="Welcome to Studio Notes"
      description="Bring your team’s notes, files, and projects together in one shared workspace."
      icon={<GridIcon />}
      features={welcomeFeatures}
      actions={(
        <>
          <Button ref={action} variant="accent" onClick={() => show('started')}>Get started</Button>
          <Button variant="subtle" onClick={() => show('skipped')}>Skip for now</Button>
        </>
      )}
    />
  ) : (
    <Card className="flex flex-wrap items-center justify-between gap-4 p-4">
      <p id={statusId} className="flex min-w-0 items-center gap-3 typography-body-strong wrap-anywhere">
        {state === 'started' && <CheckIcon className="size-5 shrink-0 text-AccentTextFillColorPrimary" />}
        {state === 'started' ? 'Your demo workspace is ready.' : 'Welcome skipped. You can replay it anytime.'}
      </p>
      <Button ref={action} aria-describedby={statusId} onClick={() => show('welcome')}>Replay welcome</Button>
    </Card>
  )
}

function TourPreview() {
  return (
    <OnboardingTour title="Project library" steps={libraryTourSteps}>
      <ul className="divide-y divide-DividerStrokeColorDefault px-4" aria-label="Example projects">
        {libraryProjects.map(({ name, detail }) => (
          <li key={name} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-3">
            <span className="flex min-w-0 items-center gap-2 typography-body-strong wrap-anywhere">
              <FolderIcon className="size-4 shrink-0 text-TextFillColorSecondary" />
              {name}
            </span>
            <span className="typography-caption text-TextFillColorSecondary">{detail}</span>
          </li>
        ))}
      </ul>
    </OnboardingTour>
  )
}

function ChecklistPreview() {
  const [completedIds, setCompletedIds] = useState<string[]>(['profile'])

  return (
    <OnboardingChecklist
      title="Set up your workspace"
      tasks={onboardingTasks}
      completedIds={completedIds}
      onTaskChange={(id, checked) => setCompletedIds((current) => (
        checked ? [...current, id] : current.filter((item) => item !== id)
      ))}
      onReset={() => setCompletedIds([])}
    />
  )
}

function OnboardingExample({ title, description, example, children }: {
  title: string
  description: string
  example: string
  children: ReactNode
}) {
  const id = useId()

  return (
    <section aria-labelledby={id} className="space-y-4">
      <div>
        <h2 id={id} className="typography-subtitle">{title}</h2>
        <p className="mt-1 typography-body text-TextFillColorSecondary">{description}</p>
      </div>
      {children}
      <GalleryExample summary={`${title} React example`}>{example}</GalleryExample>
    </section>
  )
}

export function OnboardingPage() {
  return (
    <div className="space-y-10">
      <GalleryHeader
        title="Onboarding"
        description="Welcome people to an app, teach them where to find common actions, and give them a checklist they can finish at their own pace."
        sources={onboardingSources}
      />
      <OnboardingExample title="Welcome screen" description="Introduce the workspace on first launch with a clear way to continue or skip." example={welcomeExample}>
        <WelcomePreview />
      </OnboardingExample>
      <OnboardingExample title="Guided tour" description="Point to commands in context. Start the tour or select a command to open its tip." example={tourExample}>
        <TourPreview />
      </OnboardingExample>
      <OnboardingExample title="Getting started checklist" description="Let people complete tasks in any order and see how much is left." example={checklistExample}>
        <ChecklistPreview />
      </OnboardingExample>
    </div>
  )
}
