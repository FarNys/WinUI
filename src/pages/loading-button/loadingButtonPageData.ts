import { progressRingSource } from '@/pages/progress-ring/progressRingPageData'

export const loadingButtonPage = {
  title: 'LoadingButton',
  description: 'Disable an action while it runs and show a spinning progress ring in the icon slot.',
  source: progressRingSource,
  sourceLabel: 'WinUI Gallery · ProgressRing',
  example: `import { useState } from 'react'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { LoadingButton } from '@/components/primitives/LoadingButton'

function SaveButton({ save }: { save: () => Promise<void> }) {
  const [isLoading, setIsLoading] = useState(false)

  async function handleSave() {
    setIsLoading(true)
    try {
      await save()
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <LoadingButton
      variant="accent"
      startIcon={<CheckIcon />}
      isLoading={isLoading}
      onClick={handleSave}
    >
      Save changes
    </LoadingButton>
  )
}`,
}

export const loadingButtonPlacements = [
  { label: 'Without an icon', placement: 'none' },
  { label: 'Start icon', placement: 'start' },
  { label: 'End icon', placement: 'end' },
  { label: 'Icon only', placement: 'only' },
] as const
