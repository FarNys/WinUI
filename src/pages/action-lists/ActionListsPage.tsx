import { useRef, useState } from 'react'
import { AlertDialog } from '@/components/blocks/AlertDialog'
import { StatusIcon } from '@/components/icons/StatusIcon'
import { ActionList, ActionListRow } from '@/components/patterns/ActionList'
import { Avatar } from '@/components/primitives/Avatar'
import { Badge } from '@/components/primitives/Badge'
import { Button } from '@/components/primitives/Button'
import { Checkbox } from '@/components/primitives/Checkbox'
import { ProgressBar } from '@/components/primitives/ProgressBar'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { actionListExample, actionListSources, sampleFiles, sampleMessages, sampleTasks, type SampleFile } from './actionListsPageData'

const secondaryText = 'typography-caption text-TextFillColorSecondary'
const footerActions = 'flex min-h-control-medium flex-wrap items-center justify-between gap-x-3 gap-y-1'

function FileList() {
  const [deletedFiles, setDeletedFiles] = useState<SampleFile[]>([])
  const [notice, setNotice] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const cancel = useRef<HTMLButtonElement>(null)
  const confirmedDelete = useRef(false)
  const files = sampleFiles.filter((file) => !deletedFiles.some((deleted) => deleted.id === file.id))
  const lastDeleted = deletedFiles.at(-1)

  function deleteFile(file: SampleFile) {
    confirmedDelete.current = true
    setDeletedFiles((previous) => [...previous, file])
    setNotice(`${file.name} deleted.`)
  }

  function undoDelete() {
    if (!lastDeleted) return

    if (deletedFiles.length === 1) heading.current?.focus()
    setDeletedFiles((previous) => previous.slice(0, -1))
    setNotice(`${lastDeleted.name} restored.`)
  }

  return (
    <AlertDialog.Root<SampleFile> onOpenChange={(open) => {
      if (open) confirmedDelete.current = false
    }}>
      {({ payload: fileToDelete }) => (
        <>
          <ActionList
            title="Files"
            headingRef={heading}
            summary={`${files.length} ${files.length === 1 ? 'file' : 'files'}`}
            emptyMessage="All files have been deleted."
            footer={(
              <div className={footerActions}>
                <p role="status" className={`${secondaryText} min-w-0 flex-1 wrap-anywhere`}>{notice}</p>
                <Button size="small" variant="subtle" disabled={!lastDeleted} onClick={undoDelete}>Undo delete</Button>
              </div>
            )}
          >
            {files.length ? files.map((file) => (
              <ActionListRow
                key={file.id}
                trailing={(
                  <AlertDialog.Trigger
                    payload={file}
                    render={<Button size="small" variant="subtle" aria-label={`Delete ${file.name}`} />}
                  >
                    Delete
                  </AlertDialog.Trigger>
                )}
              >
                <p className="typography-body-strong">{file.name}</p>
                <p className={secondaryText}>{file.size}</p>
              </ActionListRow>
            )) : null}
          </ActionList>
          <AlertDialog.Content initialFocus={cancel} finalFocus={() => confirmedDelete.current ? heading.current : true}>
            <AlertDialog.Body>
              <AlertDialog.Icon className="rounded-full bg-SystemFillColorCautionBackground text-SystemFillColorCaution forced-colors:border forced-colors:border-current">
                <StatusIcon symbol="warning" />
              </AlertDialog.Icon>
              <AlertDialog.Title>Delete file?</AlertDialog.Title>
              <AlertDialog.Description>
                {fileToDelete?.name} will be removed from this list. You can undo the deletion.
              </AlertDialog.Description>
            </AlertDialog.Body>
            <AlertDialog.Footer>
              <AlertDialog.Action ref={cancel}>Cancel</AlertDialog.Action>
              <AlertDialog.Action variant="accent" onClick={() => fileToDelete && deleteFile(fileToDelete)}>Delete file</AlertDialog.Action>
            </AlertDialog.Footer>
          </AlertDialog.Content>
        </>
      )}
    </AlertDialog.Root>
  )
}

function TaskList() {
  const [tasks, setTasks] = useState(sampleTasks)
  const completed = tasks.filter((task) => task.complete).length

  function setTaskComplete(id: string, complete: boolean) {
    setTasks((previous) => previous.map((task) => task.id === id ? { ...task, complete } : task))
  }

  return (
    <ActionList
      title="Tasks"
      summary={<p role="status">{completed} of {tasks.length} complete</p>}
      footer={(
        <div className="flex min-h-control-medium items-center gap-3">
          <span className={secondaryText}>Progress</span>
          <ProgressBar aria-label="Task progress" value={completed} max={tasks.length} />
        </div>
      )}
    >
      {tasks.map((task) => (
        <ActionListRow key={task.id} trailing={<span className={secondaryText}>{task.due}</span>}>
          <Checkbox
            checked={task.complete}
            onCheckedChange={(checked) => setTaskComplete(task.id, checked === true)}
            className="flex min-w-0"
          >
            <span className={task.complete ? 'text-TextFillColorSecondary line-through' : 'typography-body-strong'}>{task.name}</span>
          </Checkbox>
        </ActionListRow>
      ))}
    </ActionList>
  )
}

function messageCount(count: number) {
  return `${count} ${count === 1 ? 'message' : 'messages'}`
}

function InboxList() {
  const [messages, setMessages] = useState(sampleMessages)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [archivedIds, setArchivedIds] = useState<string[]>([])
  const [lastArchivedIds, setLastArchivedIds] = useState<string[]>([])
  const [notice, setNotice] = useState('')
  const heading = useRef<HTMLHeadingElement>(null)
  const selectAll = useRef<HTMLInputElement>(null)
  const inbox = messages.filter((message) => !archivedIds.includes(message.id))
  const unread = inbox.filter((message) => message.unread)
  const unreadSelected = unread.filter((message) => selectedIds.includes(message.id)).length
  const selection = selectedIds.length === 0 ? false : selectedIds.length === inbox.length ? true : 'indeterminate'

  function selectMessage(id: string, checked: boolean) {
    setSelectedIds((previous) => checked ? [...previous, id] : previous.filter((selected) => selected !== id))
  }

  function markSelectedAsRead() {
    selectAll.current?.focus()
    setMessages((previous) => previous.map((message) => selectedIds.includes(message.id) ? { ...message, unread: false } : message))
    setNotice(`${messageCount(unreadSelected)} marked as read.`)
  }

  function archiveSelected() {
    if (selectedIds.length === inbox.length) heading.current?.focus()
    else selectAll.current?.focus()

    setArchivedIds((previous) => [...previous, ...selectedIds])
    setLastArchivedIds(selectedIds)
    setNotice(`${messageCount(selectedIds.length)} archived.`)
    setSelectedIds([])
  }

  function undoArchive() {
    heading.current?.focus()
    setArchivedIds((previous) => previous.filter((id) => !lastArchivedIds.includes(id)))
    setNotice(`${messageCount(lastArchivedIds.length)} returned to the inbox.`)
    setLastArchivedIds([])
  }

  return (
    <ActionList
      title="Inbox"
      className="col-span-full"
      headingRef={heading}
      summary={`${unread.length} unread · ${messageCount(inbox.length)}`}
      emptyMessage="Your inbox is empty."
      toolbar={inbox.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Checkbox
              ref={selectAll}
              aria-label="Select all messages"
              checked={selection}
              onCheckedChange={(checked) => setSelectedIds(checked === true ? inbox.map(({ id }) => id) : [])}
            >
              Select all
            </Checkbox>
            {selectedIds.length > 0 && <span className={secondaryText}>{selectedIds.length} selected</span>}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button size="small" disabled={unreadSelected === 0} onClick={markSelectedAsRead}>Mark as read</Button>
            <Button size="small" disabled={selectedIds.length === 0} onClick={archiveSelected}>Archive</Button>
          </div>
        </div>
      )}
      footer={(
        <div className={footerActions}>
          <p role="status" className={`${secondaryText} min-w-0 flex-1 wrap-anywhere`}>{notice}</p>
          <Button size="small" variant="subtle" disabled={lastArchivedIds.length === 0} onClick={undoArchive}>Undo archive</Button>
        </div>
      )}
    >
      {inbox.length ? inbox.map((message) => {
        const selected = selectedIds.includes(message.id)

        return (
          <ActionListRow
            key={message.id}
            selected={selected}
            leading={(
              <>
                <Checkbox
                  aria-label={`Select ${message.subject}`}
                  checked={selected}
                  onCheckedChange={(checked) => selectMessage(message.id, checked === true)}
                />
                <Avatar aria-hidden="true" name={message.sender} />
              </>
            )}
            trailing={message.unread && <Badge size="xsmall" variant="tint">Unread</Badge>}
          >
            <p className={message.unread ? 'typography-body-strong' : 'typography-body'}>{message.subject}</p>
            <p className={secondaryText}>{message.sender} · {message.date}</p>
          </ActionListRow>
        )
      }) : null}
    </ActionList>
  )
}

export function ActionListsPage() {
  return (
    <div className="space-y-8 @container">
      <GalleryHeader
        title="Action Lists"
        description="Add commands to individual rows, track task progress, or act on several items at once."
        sources={actionListSources}
      />
      <div className="grid gap-4 @min-[42rem]:grid-cols-2">
        <FileList />
        <TaskList />
        <InboxList />
      </div>
      <GalleryExample>{actionListExample}</GalleryExample>
    </div>
  )
}
