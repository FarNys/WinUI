import { useId, useState } from 'react'
import { TaskCheckbox } from '@/components/patterns/TaskCheckbox'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { taskCheckboxExample, taskCheckboxLists, taskCheckboxSources, type TaskCheckboxList } from './taskCheckboxPageData'

function TaskListPreview({ title, tasks: initialTasks }: TaskCheckboxList) {
  const titleId = useId()
  const [tasks, setTasks] = useState(initialTasks)
  const completed = tasks.filter(({ checked }) => checked).length

  function updateTask(id: string, changes: { checked: boolean } | { important: boolean }) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, ...changes } : task))
  }

  return (
    <section
      aria-labelledby={titleId}
      className="min-w-0 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault forced-colors:border-current"
    >
      <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3">
        <h2 id={titleId} className="typography-subtitle">{title}</h2>
        <p role="status" className="typography-caption text-TextFillColorSecondary">{completed} of {tasks.length} complete</p>
      </header>
      <ul className="space-y-1 px-2 pb-2">
        {tasks.map(({ id, title, checked, dueDate, important }) => (
          <li key={id}>
            <TaskCheckbox
              title={title}
              checked={checked}
              onCheckedChange={(checked) => updateTask(id, { checked })}
              dueDate={dueDate}
              priority={important === undefined ? undefined : {
                important,
                onImportantChange: (important) => updateTask(id, { important }),
              }}
            />
          </li>
        ))}
      </ul>
    </section>
  )
}

export function TaskCheckboxPage() {
  return (
    <div className="@container space-y-8">
      <GalleryHeader
        title="TaskCheckbox"
        description="Mark tasks complete with a circular checkbox. Add due dates and let people star important tasks."
        sources={taskCheckboxSources}
      />
      <div className="grid items-start gap-4 @min-[40rem]:grid-cols-2 @min-[58rem]:grid-cols-3">
        {taskCheckboxLists.map((list) => <TaskListPreview key={list.title} {...list} />)}
      </div>
      <GalleryExample>{taskCheckboxExample}</GalleryExample>
    </div>
  )
}
