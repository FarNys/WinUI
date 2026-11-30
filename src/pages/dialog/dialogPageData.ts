export const dialogSource = 'https://github.com/microsoft/WinUI-Gallery/tree/main/WinUIGallery/Samples/ContentDialog'

export const dialogExample = `import { useId, useState, type FormEvent } from 'react'
import { Dialog, DialogFooter } from '@/components/blocks/Dialog'
import { Button } from '@/components/primitives/Button'
import { TextBox } from '@/components/primitives/TextBox'

function RenameDialog({ renameDocument }: { renameDocument: (name: string) => Promise<void> }) {
  const [open, setOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const formId = useId()
  const inputId = useId()

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = String(new FormData(event.currentTarget).get('name') ?? '').trim()
    if (!name || saving) return

    setError('')
    setSaving(true)
    try {
      await renameDocument(name)
      setOpen(false)
    } catch {
      setError('Could not rename the document. Try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={(nextOpen, details) => {
      if (!nextOpen && saving) details.cancel()
      else setOpen(nextOpen)
      if (nextOpen) setError('')
    }}>
      <Dialog.Trigger render={<Button />}>Rename document</Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Body title="Rename document" closeDisabled={saving}>
          <form id={formId} onSubmit={submit} aria-busy={saving}>
            <label htmlFor={inputId}>Document name</label>
            <TextBox id={inputId} name="name" readOnly={saving} required />
          </form>
          {error && <p role="alert">{error}</p>}
        </Dialog.Body>
        <DialogFooter>
          <Button type="submit" form={formId} variant="accent" disabled={saving}>
            {saving ? 'Renaming…' : 'Rename'}
          </Button>
          <Dialog.Action disabled={saving}>Cancel</Dialog.Action>
        </DialogFooter>
      </Dialog.Content>
    </Dialog.Root>
  )
}`
