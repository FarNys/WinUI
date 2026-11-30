export const alertDialogSource = 'https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/'

export const alertDialogExample = `import { AlertDialog } from '@/components/blocks/AlertDialog'
import { StatusIcon } from '@/components/icons/StatusIcon'
import { Button } from '@/components/primitives/Button'

<AlertDialog.Root>
  <AlertDialog.Trigger render={<Button />}>Discard draft</AlertDialog.Trigger>
  <AlertDialog.Content>
    <AlertDialog.Body>
      <AlertDialog.Icon className="rounded-full bg-SystemFillColorCautionBackground text-SystemFillColorCaution">
        <StatusIcon symbol="warning" />
      </AlertDialog.Icon>
      <AlertDialog.Title>Discard draft?</AlertDialog.Title>
      <AlertDialog.Description>
        Your unsaved changes will be permanently removed.
      </AlertDialog.Description>
    </AlertDialog.Body>
    <AlertDialog.Footer>
      <AlertDialog.Action>Keep editing</AlertDialog.Action>
      <AlertDialog.Action variant="accent">Discard draft</AlertDialog.Action>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>`
