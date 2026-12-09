import { motion, useReducedMotion } from 'motion/react'
import { useRef, useState } from 'react'
import { AttachIcon } from '@/components/icons/AttachIcon'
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
    <section
      aria-labelledby={`${id}-title`}
      className={attachment ? 'flex min-w-0 flex-col gap-3 @min-[46rem]:col-span-2' : 'flex min-w-0 flex-col gap-3'}
    >
      <div>
        <h2 id={`${id}-title`} className="typography-subtitle">{title}</h2>
        <p className="mt-1 typography-body text-TextFillColorSecondary">{description}</p>
      </div>
      <div className="relative flex min-w-0 grow flex-col justify-center gap-3 rounded-xl border border-CardStrokeColorDefault bg-SolidBackgroundFillColorSecondary p-3 sm:p-4">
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
        {submission && (
          <motion.div
            key={submission.count}
            initial={reducedMotion ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.167, ease: [0, 0, 0, 1] }}
            className="ms-auto w-fit min-w-0 max-w-[90%] space-y-1 rounded-xl rounded-ee-sm border border-AccentFillColorDefault/20 bg-AccentFillColorDefault/8 px-3 py-2"
          >
            <p className="typography-caption text-TextFillColorSecondary">You</p>
            <ScrollView orientation="vertical" aria-label="Submitted prompt text" className="max-h-28">
              <p dir="auto" className="typography-body whitespace-pre-wrap wrap-anywhere">{submission.prompt}</p>
            </ScrollView>
            {submission.fileName && (
              <p className="flex items-center gap-1 typography-caption text-TextFillColorSecondary">
                <AttachIcon className="size-4 shrink-0" />
                <bdi className="min-w-0 wrap-anywhere">{submission.fileName}</bdi>
              </p>
            )}
          </motion.div>
        )}
        <PromptInput
          label={label}
          placeholder={placeholder}
          value={value}
          onValueChange={setValue}
          actionLabel={actionLabel}
          submitDisabled={attachment && !fileName}
          editorRef={editorRef}
          attachments={fileName && (
            <motion.div
              key={fileName}
              initial={reducedMotion ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.167, ease: [0, 0, 0, 1] }}
              className="mx-1 flex w-fit max-w-[calc(100%-0.5rem)] items-center gap-2 rounded-md border border-ControlStrokeColorDefault bg-ControlFillColorDefault py-1 pe-1 ps-2"
            >
              <AttachIcon className="size-4 shrink-0 text-TextFillColorSecondary" />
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
            </motion.div>
          )}
          actions={attachment && (
            <Button
              ref={attachRef}
              variant="subtle"
              startIcon={<AttachIcon />}
              className="rounded-full"
              onClick={() => fileRef.current?.click()}
            >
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
        {suggestions && (
          <ul aria-label="Suggested prompts" className="flex flex-wrap gap-2">
            {suggestions.map(({ label, prompt }) => (
              <li key={label} className="min-w-0">
                <Button
                  size="small"
                  className="rounded-full"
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
      </div>
      <GalleryExample>{sample.example}</GalleryExample>
    </section>
  )
}

export function PromptInputPage() {
  return (
    <div className="@container max-w-5xl space-y-8">
      <GalleryHeader
        title="PromptInput"
        description="Compose a chat message, start from a suggestion, or include a file. Sent messages appear in the preview."
        sources={promptInputSources}
      />
      <div className="grid gap-x-4 gap-y-8 @min-[46rem]:grid-cols-2">
        {promptInputSamples.map((sample) => <PromptInputPreview key={sample.id} sample={sample} />)}
      </div>
    </div>
  )
}
