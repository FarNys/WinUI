import { OtpSignIn } from '@/components/patterns/OtpSignIn'
import { Surface } from '@/components/primitives/Surface'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { demoCode, otpExample, otpSamples, otpSources } from './otpSignInPageData'

export function OtpSignInPage() {
  return (
    <div className="space-y-6">
      <GalleryHeader
        title="OTP Sign-in"
        description="Explore sign-in with one-time codes from email, text messages, or an authenticator app."
        sources={otpSources}
      />
      <Surface material="mica" className="space-y-4 rounded-lg border border-CardStrokeColorDefault p-3 sm:p-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 typography-body">
          <span className="typography-body-strong">Demo code</span>
          <kbd className="rounded-sm border border-ControlStrokeColorDefault bg-ControlFillColorDefault px-2 py-1 font-mono tracking-widest tabular-nums">{demoCode}</kbd>
          <span className="text-TextFillColorSecondary">Code delivery and verification are simulated.</span>
        </div>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] items-start gap-4">
          {otpSamples.map((sample) => <OtpSignIn key={sample.method} {...sample} />)}
        </div>
      </Surface>
      <GalleryExample>{otpExample}</GalleryExample>
    </div>
  )
}
