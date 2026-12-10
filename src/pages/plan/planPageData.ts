import type { PlanProps } from '@/components/patterns/Plan'

export const planSources = [
  { label: 'shadcn/ui Plan', href: 'https://ui.shadcn.com/docs/ai-elements/base/plan' },
  { label: 'WinUI Gallery Expander', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/Expander/ExpanderPage.xaml' },
] as const

export const livePlan = {
  title: 'Prepare the release notes',
  steps: [
    { id: 'changes', title: 'Collect changes since the last release' },
    { id: 'highlights', title: 'Group changes by feature' },
    { id: 'draft', title: 'Draft the release notes' },
    { id: 'review', title: 'Check the draft against the changelog' },
  ],
}

export const planSamples = [
  {
    label: 'With details',
    plan: {
      title: 'Audit the settings screens',
      description: 'Check keyboard navigation and contrast on each settings screen in both themes.',
      defaultOpen: true,
      steps: [
        { id: 'inventory', title: 'List the settings screens', status: 'done' },
        { id: 'keyboard', title: 'Check keyboard navigation', status: 'running' },
        { id: 'contrast', title: 'Review text and control contrast', status: 'pending' },
      ],
    },
  },
  {
    label: 'Completed',
    plan: {
      title: 'Summarize survey feedback',
      description: 'The summary is ready for the product team to review.',
      steps: [
        { id: 'read', title: 'Read the survey responses', status: 'done' },
        { id: 'group', title: 'Group feedback by theme', status: 'done' },
        { id: 'summary', title: 'Write the summary', status: 'done' },
      ],
    },
  },
] satisfies readonly { label: string; plan: PlanProps }[]

export const planExample = `import { Plan } from '@/components/patterns/Plan'

<Plan
  title="Audit the settings screens"
  description="Check keyboard navigation and contrast in both themes."
  defaultOpen
  steps={[
    { id: 'inventory', title: 'List the settings screens', status: 'done' },
    { id: 'keyboard', title: 'Check keyboard navigation', status: 'running' },
    { id: 'contrast', title: 'Review text and control contrast', status: 'pending' },
  ]}
/>`
