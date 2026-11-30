import { progressRingSource } from '@/pages/progress-ring/progressRingPageData'

export const loadingButtonPage = {
  title: 'LoadingButton',
  description: 'Disable an action while it runs and show its completion percentage in the icon slot.',
  source: progressRingSource,
  sourceLabel: 'WinUI Gallery · ProgressRing',
  example: `import { useState } from 'react'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { LoadingButton } from '@/components/primitives/LoadingButton'

function SaveButton({ save }: { save: (onProgress: (percent: number) => void) => Promise<void> }) {
  const [isLoading, setIsLoading] = useState(false)
  const [progress, setProgress] = useState(0)

  async function handleSave() {
    setProgress(0)
    setIsLoading(true)
    try {
      await save(setProgress)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <LoadingButton
      variant="accent"
      startIcon={<CheckIcon />}
      isLoading={isLoading}
      progress={progress}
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
