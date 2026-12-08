import { useState } from 'react'
import { AuthForm } from '@/components/patterns/AuthForm'
import { InfoBar } from '@/components/primitives/InfoBar'
import { Surface } from '@/components/primitives/Surface'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { authExample, authSamples, authSources } from './authPageData'

function AuthPreview({ mode, message }: (typeof authSamples)[number]) {
  const [submitted, setSubmitted] = useState(false)

  return (
    <AuthForm
      mode={mode}
      onInput={() => setSubmitted(false)}
      onSubmit={(event) => {
        event.preventDefault()
        event.currentTarget.reset()
        setSubmitted(true)
      }}
      feedback={<InfoBar open={submitted} severity="success" message={message} closable={false} className="mt-4" />}
    />
  )
}

export function AuthPage() {
  return (
    <div className="space-y-6">
      <GalleryHeader
        title="Auth"
        description="Try common account flows with sample values. The gallery simulates form submissions locally."
        sources={authSources}
      />
      <Surface
        material="mica"
        className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] items-start gap-4 rounded-lg border border-CardStrokeColorDefault p-3 sm:p-5"
      >
        {authSamples.map((sample) => <AuthPreview key={sample.mode} {...sample} />)}
      </Surface>
      <GalleryExample>{authExample}</GalleryExample>
    </div>
  )
}
