import { motion, useReducedMotion } from 'motion/react'
import { useRef, useState } from 'react'
import { DismissIcon } from '@/components/icons/DismissIcon'
import { PromptInput } from '@/components/patterns/PromptInput'
import { Button } from '@/components/primitives/Button'
import { ScrollView } from '@/components/primitives/ScrollView'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { promptInputSamples, promptInputSources, type PromptInputSample } from './promptInputPageData'

function PromptInputPreview({ sample }: { sample: PromptInputSample }) {
  const { id, title, description, label, placeholder, actionLabel, suggestions, attachment } = sample
  const [value, setValue] = useState('')
  const [fileName, setFileName] = useState('')
  const [submission, setSubmission] = useState<{ prompt: string; fileName: string; count: number }>()
  const editorRef = useRef<HTMLTextAreaElement>(null)
  const fileRef = useRef<HTMLInputElement>(null)
  const attachRef = useRef<HTMLButtonElement>(null)
  const reducedMotion = useReducedMotion()

  return (
    <section aria-labelledby={`${id}-title`} className="flex min-w-0 flex-col gap-3">
      <div>
        <h2 id={`${id}-title`} className="typography-subtitle">{title}</h2>
        <p className="mt-1 typography-body text-TextFillColorSecondary">{description}</p>
      </div>
      <div className="min-w-0 space-y-3 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-3 sm:p-4">
        {suggestions && (
          <ul aria-label="Suggested prompts" className="flex flex-wrap gap-2">
            {suggestions.map(({ label, prompt }) => (
              <li key={label} className="min-w-0">
                <Button
                  size="small"
                  onClick={() => {
                    setValue(prompt)
                    editorRef.current?.focus()
                  }}
                >
                  {label}
                </Button>
              </li>
            ))}
          </ul>
        )}
        {attachment && (
          <input
            ref={fileRef}
            type="file"
            hidden
            onChange={(event) => {
              const { files } = event.currentTarget
              if (files?.[0]) setFileName(files[0].name)
              event.currentTarget.value = ''
            }}
          />
        )}
        {fileName && (
          <div className="flex w-fit max-w-full items-center gap-2 rounded-sm border border-CardStrokeColorDefault bg-ControlFillColorDefault py-1 ps-2 pe-1">
            <span className="min-w-0 typography-caption wrap-anywhere" dir="auto">{fileName}</span>
            <Button
              size="xsmall"
              variant="subtle"
              icon={<DismissIcon />}
              aria-label={`Remove ${fileName}`}
              onClick={() => {
                setFileName('')
                attachRef.current?.focus()
              }}
            />
          </div>
        )}
        <PromptInput
          label={label}
          placeholder={placeholder}
          value={value}
          onValueChange={setValue}
          actionLabel={actionLabel}
          submitDisabled={attachment && !fileName}
          editorRef={editorRef}
          actions={attachment && (
            <Button ref={attachRef} onClick={() => fileRef.current?.click()}>
              {fileName ? 'Replace file' : 'Attach file'}
            </Button>
          )}
          onSubmit={(prompt) => {
            setSubmission((previous) => ({ prompt, fileName, count: (previous?.count ?? 0) + 1 }))
            setValue('')
            setFileName('')
            editorRef.current?.focus()
          }}
        />
        <div role="status" className="sr-only">
          {submission && `Prompt ${submission.count} submitted${submission.fileName ? ` with ${submission.fileName}` : ''}.`}
        </div>
        {submission && (
          <motion.div
            key={submission.count}
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.083, ease: 'linear' }}
            className="space-y-2 rounded-sm border border-DividerStrokeColorDefault bg-SolidBackgroundFillColorBase p-3"
          >
            <p className="typography-body-strong">Submitted prompt</p>
            <ScrollView orientation="vertical" aria-label="Submitted prompt text" className="max-h-28">
              <p dir="auto" className="typography-body whitespace-pre-wrap wrap-anywhere">{submission.prompt}</p>
            </ScrollView>
            {submission.fileName && (
              <p className="typography-caption wrap-anywhere text-TextFillColorSecondary">
                File <bdi>{submission.fileName}</bdi>
              </p>
            )}
          </motion.div>
        )}
      </div>
      <GalleryExample>{sample.example}</GalleryExample>
    </section>
  )
}

export function PromptInputPage() {
  return (
    <div className="max-w-3xl space-y-8">
      <GalleryHeader
        title="PromptInput"
        description="Try three ways to compose a prompt. Each example previews the submitted text locally."
        sources={promptInputSources}
      />
      {promptInputSamples.map((sample) => <PromptInputPreview key={sample.id} sample={sample} />)}
    </div>
  )
}
