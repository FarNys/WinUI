export type SampleFile = { id: string; name: string; size: string }
export type SampleTask = { id: string; name: string; due: string; complete: boolean }
export type SampleMessage = { id: string; sender: string; subject: string; date: string; unread: boolean }

export const sampleFiles: readonly SampleFile[] = [
  { id: 'brief', name: 'Project brief.pdf', size: '248 KB' },
  { id: 'assets', name: 'Launch assets.zip', size: '12.8 MB' },
  { id: 'notes', name: 'Release notes.docx', size: '68 KB' },
  { id: 'roadmap', name: 'Roadmap.xlsx', size: '116 KB' },
]

export const sampleTasks: readonly SampleTask[] = [
  { id: 'review', name: 'Review the release notes', due: 'Today', complete: false },
  { id: 'assets', name: 'Export launch assets', due: 'Today', complete: false },
  { id: 'schedule', name: 'Schedule the team demo', due: 'Tomorrow', complete: false },
  { id: 'share', name: 'Share the project brief', due: 'Yesterday', complete: true },
]

export const sampleMessages: readonly SampleMessage[] = [
  { id: 'feedback', sender: 'Avery Morgan', subject: 'Feedback on the new gallery', date: 'Today', unread: true },
  { id: 'planning', sender: 'Jordan Lee', subject: 'Next sprint planning', date: 'Today', unread: true },
  { id: 'handoff', sender: 'Sam Rivera', subject: 'Updated handoff notes', date: 'Yesterday', unread: false },
  { id: 'review', sender: 'Taylor Chen', subject: 'Review time for the launch', date: 'Yesterday', unread: true },
]

export const actionListSources = [
  { label: 'WinUI Gallery', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/ListView/ListViewPage.xaml' },
  { label: 'List actions guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/collection-commanding' },
]

export const actionListExample = `import { useState } from 'react'
import { ActionList, ActionListRow } from '@/components/patterns/ActionList'
import { Checkbox } from '@/components/primitives/Checkbox'

export function TaskList() {
  const [complete, setComplete] = useState(false)

  return (
    <ActionList title="Tasks" summary={complete ? '1 of 1 complete' : '0 of 1 complete'}>
      <ActionListRow trailing="Today">
        <Checkbox checked={complete} onCheckedChange={(checked) => setComplete(checked === true)}>
          Review the release notes
        </Checkbox>
      </ActionListRow>
    </ActionList>
  )
}`
