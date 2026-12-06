export const scrollViewSources = [
  { label: 'WinUI Gallery', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/ScrollView/ScrollViewPage.xaml' },
  { label: 'Scroll viewer guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/scroll-controls' },
] as const

export const checklist = [
  'Review the release notes',
  'Check empty and loading states',
  'Verify keyboard navigation',
  'Test light and dark themes',
  'Check small screen layouts',
  'Publish the component gallery',
] as const

export const workspaceFolders = [
  { title: 'Design', description: 'Mockups and prototypes' },
  { title: 'Research', description: 'Interviews and findings' },
  { title: 'Engineering', description: 'Specs and implementation' },
  { title: 'Quality', description: 'Test plans and results' },
  { title: 'Marketing', description: 'Launch assets and copy' },
  { title: 'Support', description: 'Help articles and guides' },
] as const

export const scheduleColumns = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'] as const

export const scheduleRows: ReadonlyArray<{
  team: string
  days: readonly [string, string, string, string, string]
}> = [
  { team: 'Design', days: ['Sketch', 'Prototype', 'Design review', 'Revise', 'Hand off'] },
  { team: 'Engineering', days: ['Plan scope', 'Build', 'Build', 'Code review', 'Merge'] },
  { team: 'Quality', days: ['Write test plan', 'Set up devices', 'Test keyboard', 'Test layouts', 'Verify fixes'] },
  { team: 'Documentation', days: ['Outline', 'Draft', 'Add examples', 'Review', 'Publish'] },
  { team: 'Support', days: ['Review feedback', 'Identify gaps', 'Draft answers', 'Check accuracy', 'Share guides'] },
] as const

export const scrollViewExample = `import { ScrollView } from '@/components/primitives/ScrollView'

<ScrollView orientation="vertical" aria-label="Release notes" className="max-h-48">
  {releaseNotes}
</ScrollView>

<ScrollView aria-label="Project schedule" orientation="both" className="h-48">
  {schedule}
</ScrollView>`
