import type { AuthFormMode } from '@/components/patterns/AuthForm'

export const authSources = [
  { label: 'Windows form guidelines', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/forms' },
  { label: 'WinUI Gallery PasswordBox', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/PasswordBox/SimplePasswordbox.txt' },
]

export const authSamples = [
  { mode: 'sign-in', message: 'Sign-in preview complete.' },
  { mode: 'create-account', message: 'Account creation preview complete.' },
  { mode: 'reset-password', message: 'Reset-link request preview complete.' },
] satisfies readonly { mode: AuthFormMode; message: string }[]

export const authExample = `import type { AuthFormProps } from '@/components/patterns/AuthForm'
import { AuthForm } from '@/components/patterns/AuthForm'

const handlePreviewSubmit: AuthFormProps['onSubmit'] = (event) => {
  event.preventDefault()
  event.currentTarget.reset()
}

export function AuthExamples() {
  return (
    <div className="grid gap-4">
${authSamples.map(({ mode }) => `      <AuthForm mode="${mode}" onSubmit={handlePreviewSubmit} />`).join('\n')}
    </div>
  )
}`
