import type { DropzoneProps } from '@/components/blocks/Dropzone'

export const dropzoneSource = 'https://learn.microsoft.com/en-us/windows/apps/develop/data/drag-and-drop'

export const dropzoneSamples = [
  { label: 'Standard', props: { extensions: ['.pdf'], maxFileSize: 10_000_000 } },
  { label: 'Compact', props: { variant: 'compact', extensions: ['.jpg', '.png'], maxFileSize: 5_000_000, multiple: true } },
  { label: 'Disabled', props: { disabled: true } },
] satisfies readonly { label: string; props: Omit<DropzoneProps, 'onFilesSelect'> }[]

export const dropzoneExample = `import { useState } from 'react'
import { Dropzone, type DropzoneSelection } from '@/components/blocks/Dropzone'

function Example() {
  const [selection, setSelection] = useState<DropzoneSelection>()

  return (
    <>
      <Dropzone
        variant="compact"
        multiple
        extensions={['.jpg', '.png']}
        maxFileSize={5_000_000}
        onFilesSelect={setSelection}
      />
      <p role="status">{selection?.files.map(file => file.name).join(', ')}</p>
      <p role="alert">{selection?.errors.join(' ')}</p>
    </>
  )
}`
