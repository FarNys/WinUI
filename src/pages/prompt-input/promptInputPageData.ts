export type PromptInputSample = {
  id: string
  title: string
  description: string
  label: string
  placeholder: string
  actionLabel?: string
  suggestions?: readonly { label: string; prompt: string }[]
  attachment?: boolean
  example: string
}

export const promptInputSources = [
  { label: 'WinUI Gallery TextBox sample', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/TextBox/TextBoxPage.xaml' },
] as const

const writingStarters = [
  { label: 'Draft an email', prompt: 'Draft a short email sharing next steps from our kickoff meeting.' },
  { label: 'Rewrite for clarity', prompt: 'Rewrite the following paragraph in plain language:\n\n' },
  { label: 'Summarize notes', prompt: 'Summarize these meeting notes as three action items:\n\n' },
] as const

export const promptInputSamples: readonly PromptInputSample[] = [
  {
    id: 'quick-question',
    title: 'Quick question',
    description: 'Compose a question or write a prompt across several lines.',
    label: 'Your question',
    placeholder: 'What would you like to know?',
    example: `import { useState } from 'react'
import { PromptInput } from '@/components/patterns/PromptInput'

export function QuickQuestion({ send }: { send: (prompt: string) => void }) {
  const [value, setValue] = useState('')

  return (
    <PromptInput
      label="Your question"
      placeholder="What would you like to know?"
      value={value}
      onValueChange={setValue}
      onSubmit={(prompt) => {
        send(prompt)
        setValue('')
      }}
    />
  )
}`,
  },
  {
    id: 'writing-starters',
    title: 'Writing starters',
    description: 'Choose a suggestion, then edit the prompt before sending it.',
    label: 'Writing prompt',
    placeholder: 'Describe what you want to write or revise',
    suggestions: writingStarters,
    example: `import { useRef, useState } from 'react'
import { PromptInput } from '@/components/patterns/PromptInput'
import { Button } from '@/components/primitives/Button'

const starters = ${JSON.stringify(writingStarters, null, 2)}

export function WritingStarters({ send }: { send: (prompt: string) => void }) {
  const [value, setValue] = useState('')
  const editorRef = useRef<HTMLTextAreaElement>(null)

  return (
    <div className="space-y-3">
      <ul aria-label="Suggested prompts" className="flex flex-wrap gap-2">
        {starters.map(({ label, prompt }) => (
          <li key={label}>
            <Button size="small" onClick={() => {
              setValue(prompt)
              editorRef.current?.focus()
            }}>
              {label}
            </Button>
          </li>
        ))}
      </ul>
      <PromptInput
        label="Writing prompt"
        placeholder="Describe what you want to write or revise"
        value={value}
        onValueChange={setValue}
        editorRef={editorRef}
        onSubmit={(prompt) => {
          send(prompt)
          setValue('')
        }}
      />
    </div>
  )
}`,
  },
  {
    id: 'document-prompt',
    title: 'Document prompt',
    description: 'Attach a file and describe what to do with it.',
    label: 'Document instructions',
    placeholder: 'e.g. Summarize this document in three bullets',
    actionLabel: 'Submit prompt',
    attachment: true,
    example: `import { useRef, useState } from 'react'
import { PromptInput } from '@/components/patterns/PromptInput'
import { Button } from '@/components/primitives/Button'

export function DocumentPrompt({ send }: { send: (prompt: string, file: File) => void }) {
  const [value, setValue] = useState('')
  const [file, setFile] = useState<File>()
  const picker = useRef<HTMLInputElement>(null)
  const attachButton = useRef<HTMLButtonElement>(null)

  return (
    <div className="space-y-2">
      <input ref={picker} type="file" hidden onChange={(event) => {
        const selected = event.currentTarget.files?.[0]
        if (selected) setFile(selected)
        event.currentTarget.value = ''
      }} />
      {file && (
        <div className="flex flex-wrap items-center gap-2">
          <bdi className="typography-caption wrap-anywhere">{file.name}</bdi>
          <Button size="xsmall" onClick={() => {
            setFile(undefined)
            attachButton.current?.focus()
          }}>
            Remove file
          </Button>
        </div>
      )}
      <PromptInput
        label="Document instructions"
        placeholder="e.g. Summarize this document in three bullets"
        value={value}
        onValueChange={setValue}
        actionLabel="Submit prompt"
        submitDisabled={!file}
        actions={
          <Button ref={attachButton} onClick={() => picker.current?.click()}>
            {file ? 'Replace file' : 'Attach file'}
          </Button>
        }
        onSubmit={(prompt) => {
          if (!file) return
          send(prompt, file)
          setValue('')
          setFile(undefined)
        }}
      />
    </div>
  )
}`,
  },
]
