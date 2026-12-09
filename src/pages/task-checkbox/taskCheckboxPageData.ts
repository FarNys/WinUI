import type { TaskCheckboxProps } from '@/components/patterns/TaskCheckbox'

type SampleTask = Pick<TaskCheckboxProps, 'title' | 'checked' | 'dueDate'> & {
  id: string
  important?: boolean
}

export type TaskCheckboxList = {
  title: string
  tasks: readonly SampleTask[]
}

export const taskCheckboxLists = [
  {
    title: 'Quick checklist',
    tasks: [
      { id: 'notes', title: 'Review meeting notes', checked: false },
      { id: 'agenda', title: 'Share the agenda', checked: false },
      { id: 'room', title: 'Book a meeting room', checked: true },
    ],
  },
  {
    title: 'Due dates',
    tasks: [
      { id: 'proposal', title: 'Send the proposal', checked: false, dueDate: { label: 'Yesterday', overdue: true } },
      { id: 'budget', title: 'Review the budget', checked: false, dueDate: { label: 'Today' } },
      { id: 'schedule', title: 'Confirm the schedule', checked: false, dueDate: { label: 'Tomorrow' } },
    ],
  },
  {
    title: 'Project tasks',
    tasks: [
      { id: 'feedback', title: 'Collect design feedback', checked: false, dueDate: { label: 'Today' }, important: true },
      { id: 'brief', title: 'Update the project brief', checked: false, dueDate: { label: 'Tomorrow' }, important: false },
      { id: 'assets', title: 'Export the handoff assets', checked: true, important: false },
    ],
  },
] satisfies readonly TaskCheckboxList[]

export const taskCheckboxSources = [
  { label: 'Microsoft To Do', href: 'https://support.microsoft.com/en-us/todo/welcome-to-microsoft-to-do' },
  { label: 'WinUI CheckBox sample', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/CheckBox/CheckBoxPage.xaml' },
]

export const taskCheckboxExample = `import { useState } from 'react'
import { TaskCheckbox } from '@/components/patterns/TaskCheckbox'

export function ProjectTask() {
  const [checked, setChecked] = useState(false)
  const [important, setImportant] = useState(true)

  return (
    <TaskCheckbox
      title="Collect design feedback"
      checked={checked}
      onCheckedChange={setChecked}
      dueDate={{ label: 'Today' }}
      priority={{ important, onImportantChange: setImportant }}
    />
  )
}`
