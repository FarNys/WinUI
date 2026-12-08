import { useId, type ComponentProps, type ReactNode } from 'react'
import { Card } from '@/components/blocks/Card'
import { Button } from '@/components/primitives/Button'
import { PasswordBox } from '@/components/primitives/PasswordBox'
import { TextBox } from '@/components/primitives/TextBox'

const forms = {
  'sign-in': {
    title: 'Sign in',
    description: 'Access an existing account.',
    action: 'Sign in',
  },
  'create-account': {
    title: 'Create an account',
    description: 'Set up an account with your email.',
    action: 'Create account',
  },
  'reset-password': {
    title: 'Reset your password',
    description: 'Request a reset link by email.',
    action: 'Send reset link',
  },
}

const minimumPasswordLength = 8

export type AuthFormMode = keyof typeof forms

export type AuthFormProps = {
  mode: AuthFormMode
  onSubmit: NonNullable<ComponentProps<'form'>['onSubmit']>
  onInput?: ComponentProps<'form'>['onInput']
  feedback?: ReactNode
}

export function AuthForm({ mode, onSubmit, onInput, feedback }: AuthFormProps) {
  const id = useId()
  const { title, description, action } = forms[mode]
  const createsAccount = mode === 'create-account'

  return (
    <Card className="bg-SolidBackgroundFillColorBase">
      <header className="space-y-1 px-4 pt-4 sm:px-5 sm:pt-5">
        <h2 id={`${id}-title`} className="typography-subtitle">{title}</h2>
        <p id={`${id}-description`} className="typography-body text-TextFillColorSecondary">{description}</p>
      </header>
      <Card.Content className="pt-4 sm:px-5 sm:pb-5">
        <form
          aria-labelledby={`${id}-title`}
          aria-describedby={`${id}-description`}
          method="post"
          onSubmit={onSubmit}
          onInput={onInput}
          className="grid gap-3"
        >
          {createsAccount && (
            <div className="grid gap-1">
              <label htmlFor={`${id}-name`} className="typography-body-strong">Full name</label>
              <TextBox id={`${id}-name`} name="name" autoComplete="name" className="w-full" required />
            </div>
          )}
          <div className="grid gap-1">
            <label htmlFor={`${id}-email`} className="typography-body-strong">Email address</label>
            <TextBox
              id={`${id}-email`}
              name="email"
              type="email"
              autoComplete={mode === 'reset-password' ? 'email' : 'username'}
              placeholder="you@example.com"
              className="w-full"
              required
            />
          </div>
          {mode !== 'reset-password' && (
            <div className="grid gap-1">
              <label htmlFor={`${id}-password`} className="typography-body-strong">Password</label>
              <PasswordBox
                id={`${id}-password`}
                name="password"
                autoComplete={createsAccount ? 'new-password' : 'current-password'}
                minLength={createsAccount ? minimumPasswordLength : undefined}
                aria-describedby={createsAccount ? `${id}-password-hint` : undefined}
                className="w-full"
                required
              />
              {createsAccount && (
                <p id={`${id}-password-hint`} className="typography-caption text-TextFillColorSecondary">
                  Use at least {minimumPasswordLength} characters.
                </p>
              )}
            </div>
          )}
          <Button type="submit" variant="accent" className="mt-1">{action}</Button>
        </form>
        {feedback}
      </Card.Content>
    </Card>
  )
}
