import type { OtpSignInProps } from '@/components/patterns/OtpSignIn'

export const demoCode = '246810'

const requestDemoCode = () => Promise.resolve()
const verifyDemoCode = (code: string) => code === demoCode

export const otpSamples = [
  { method: 'email', onRequestCode: requestDemoCode, onVerifyCode: verifyDemoCode },
  { method: 'sms', onRequestCode: requestDemoCode, onVerifyCode: verifyDemoCode },
  { method: 'authenticator', onVerifyCode: verifyDemoCode },
] satisfies readonly OtpSignInProps[]

export const otpSources = [
  { label: 'WinUI TextBox', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/text-box' },
  { label: 'SMS code form guidance', href: 'https://web.dev/articles/sms-otp-form' },
]

export const otpExample = `import { OtpSignIn } from '@/components/patterns/OtpSignIn'

// Local callbacks for the gallery demo.
const requestDemoCode = () => Promise.resolve()
const verifyDemoCode = (code: string) => code === '${demoCode}'

export function OtpExamples() {
  return (
    <div className="grid gap-4">
      <OtpSignIn method="email" onRequestCode={requestDemoCode} onVerifyCode={verifyDemoCode} />
      <OtpSignIn method="sms" onRequestCode={requestDemoCode} onVerifyCode={verifyDemoCode} />
      <OtpSignIn method="authenticator" onVerifyCode={verifyDemoCode} />
    </div>
  )
}`
