import { cn } from 'cn'
import { useId, useRef, useState, type FormEvent, type RefObject } from 'react'
import { Dialog } from '@/components/blocks/Dialog'
import { Button } from '@/components/primitives/Button'
import { TextBox } from '@/components/primitives/TextBox'
import { fieldContentStyles, textFieldStyles } from '@/components/primitives/textFieldStyles'
import type { CalendarEvent, EventCategory } from './eventCalendarModel'

const fieldClass = 'block w-full min-w-0 bg-transparent outline-none'
const fieldFrame = cn(textFieldStyles(), 'w-full')

export function EventCalendarEditor({ draft, open, onClose, onSave, onDelete, returnFocus, shift, categories }: {
  draft: CalendarEvent
  open: boolean
  onClose: () => void
  onSave: (event: CalendarEvent) => void
  onDelete: (id: string) => void
  returnFocus: () => HTMLElement | null
  shift: boolean
  categories: readonly EventCategory[]
}) {
  const [values, setValues] = useState(draft)
  const [error, setError] = useState<'title' | 'end' | null>(null)
  const titleRef = useRef<HTMLInputElement>(null)
  const endRef = useRef<HTMLInputElement>(null)
  const formId = useId()
  const errorId = `${formId}-error`
  const noun = shift ? 'shift' : 'event'

  function update(field: keyof CalendarEvent, value: string) {
    setValues((current) => ({ ...current, [field]: value }))
    if (error === field || (error === 'end' && field === 'start')) setError(null)
  }

  function invalidate(field: NonNullable<typeof error>, ref: RefObject<HTMLInputElement | null>) {
    setError(field)
    ref.current?.focus()
  }

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const title = values.title.trim()
    if (!title) {
      invalidate('title', titleRef)
      return
    }
    if (values.end <= values.start) {
      invalidate('end', endRef)
      return
    }
    onSave({ ...values, title })
  }

  return (
    <Dialog.Root open={open} onOpenChange={(next) => { if (!next) onClose() }}>
      <Dialog.Content initialFocus={titleRef} finalFocus={returnFocus}>
        <Dialog.Body title={draft.id ? `Edit ${noun}` : `Add ${noun}`}>
          <form id={formId} onSubmit={save} className="space-y-3">
            <label className="block space-y-1 typography-body">
              <span>{shift ? 'Assigned to' : 'Title'}</span>
              <TextBox
                ref={titleRef}
                className="w-full"
                required
                maxLength={100}
                value={values.title}
                aria-invalid={error === 'title' || undefined}
                aria-describedby={error === 'title' ? errorId : undefined}
                onChange={(event) => update('title', event.currentTarget.value)}
              />
            </label>
            <label className="block space-y-1 typography-body">
              <span>{shift ? 'Role' : 'Calendar'}</span>
              <span className={cn('block', fieldFrame)}>
                <select
                  className={cn(fieldClass, fieldContentStyles)}
                  value={values.category}
                  onChange={(event) => update('category', event.currentTarget.value)}
                >
                  {categories.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
                </select>
              </span>
            </label>
            <label className="block space-y-1 typography-body">
              <span>Date</span>
              <span className={cn('block', fieldFrame)}>
                <input type="date" min="0001-01-01" max="9999-12-31" required className={cn(fieldClass, fieldContentStyles)} value={values.date} onChange={(event) => update('date', event.currentTarget.value)} />
              </span>
            </label>
            <div className="grid gap-3 min-[400px]:grid-cols-2">
              <label className="block space-y-1 typography-body">
                <span>Start time</span>
                <span className={cn('block', fieldFrame)}>
                  <input type="time" required className={cn(fieldClass, fieldContentStyles)} value={values.start} onChange={(event) => update('start', event.currentTarget.value)} />
                </span>
              </label>
              <label className="block space-y-1 typography-body">
                <span>End time</span>
                <span className={cn('block', fieldFrame)}>
                  <input
                    ref={endRef}
                    type="time"
                    required
                    className={cn(fieldClass, fieldContentStyles)}
                    value={values.end}
                    aria-invalid={error === 'end' || undefined}
                    aria-describedby={error === 'end' ? errorId : undefined}
                    onChange={(event) => update('end', event.currentTarget.value)}
                  />
                </span>
              </label>
            </div>
            {error && (
              <p id={errorId} role="alert" className="typography-caption text-SystemFillColorCritical">
                {error === 'title' ? (shift ? 'Enter a name for this shift.' : 'Enter an event title.') : 'End time must be after start time.'}
              </p>
            )}
          </form>
        </Dialog.Body>
        <Dialog.Footer>
          {draft.id && <Button variant="subtle" onClick={() => onDelete(draft.id)}>Delete {noun}</Button>}
          <Dialog.Action>Cancel</Dialog.Action>
          <Button type="submit" form={formId} variant="accent">Save {noun}</Button>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog.Root>
  )
}
