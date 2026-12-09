import { cn } from 'cn'
import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { Card } from '@/components/blocks/Card'
import { Button } from '@/components/primitives/Button'
import { InfoBar } from '@/components/primitives/InfoBar'
import { TextBox } from '@/components/primitives/TextBox'

const codeLength = 6
const resendDelay = 15
const digits = '٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹'

function normalizeDigits(value: string) {
  return value.replace(/[٠-٩۰-۹]/g, (digit) => String(digits.indexOf(digit) % 10))
}

export type OtpSignInProps = (
  | { method: 'email' | 'sms'; onRequestCode: (destination: string) => void | Promise<void> }
  | { method: 'authenticator'; onRequestCode?: never }
) & {
  onVerifyCode: (code: string, destination: string) => boolean | Promise<boolean>
}

const methods = {
  email: {
    title: 'Email code',
    description: 'Get a one-time code by email.',
    label: 'Email address',
    placeholder: 'you@example.com',
    type: 'email',
  },
  sms: {
    title: 'Text message code',
    description: 'Get a one-time code by text message.',
    label: 'Phone number',
    placeholder: '+1 (415) 555-0132',
    type: 'tel',
  },
  authenticator: {
    title: 'Authenticator app',
    description: 'Enter the current code from your authenticator app.',
  },
} as const

export function OtpSignIn({ method, onRequestCode, onVerifyCode }: OtpSignInProps) {
  const id = useId()
  const reducedMotion = useReducedMotion()
  const initialStep = method === 'authenticator' ? 'verify' : 'request'
  const [step, setStep] = useState<'request' | 'verify' | 'complete'>(initialStep)
  const [destination, setDestination] = useState('')
  const [code, setCode] = useState('')
  const [feedback, setFeedback] = useState<{ kind: 'field' | 'error' | 'sent'; message: string }>()
  const [pending, setPending] = useState<'send' | 'resend' | 'verify'>()
  const [resendAt, setResendAt] = useState(0)
  const [seconds, setSeconds] = useState(0)
  const [selection, setSelection] = useState({ start: 0, end: 0 })
  const inputRef = useRef<HTMLInputElement>(null)
  const resetRef = useRef<HTMLButtonElement>(null)
  const focusOnStep = useRef(false)
  const isSegmented = method === 'sms'
  const contact = method === 'authenticator' ? undefined : methods[method]

  useEffect(() => {
    if (!focusOnStep.current) return
    focusOnStep.current = false
    if (step === 'complete') resetRef.current?.focus()
    else inputRef.current?.focus()
  }, [step])

  useEffect(() => {
    if (step !== 'verify' || resendAt === 0) return
    const timer = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((resendAt - Date.now()) / 1000))
      setSeconds(remaining)
      if (remaining === 0) window.clearInterval(timer)
    }, 250)
    return () => window.clearInterval(timer)
  }, [resendAt, step])

  function changeStep(next: typeof step) {
    focusOnStep.current = true
    setStep(next)
  }

  function clearCode() {
    setCode('')
    setSelection({ start: 0, end: 0 })
  }

  function restart(next: 'request' | 'verify', keepDestination = false) {
    if (pending) return
    if (!keepDestination) setDestination('')
    clearCode()
    setFeedback(undefined)
    setResendAt(0)
    setSeconds(0)
    changeStep(next)
  }

  async function sendCode(resend: boolean) {
    if (pending || !onRequestCode || (resend && seconds > 0)) return
    const target = method === 'sms' ? normalizeDigits(destination.trim()) : destination.trim()
    if (method === 'sms' && (!/^\+?[\d\s().-]+$/.test(target) || !/^\d{7,15}$/.test(target.replace(/\D/g, '')))) {
      setFeedback({ kind: 'field', message: 'Enter a valid phone number, including the area code.' })
      inputRef.current?.focus()
      return
    }

    setPending(resend ? 'resend' : 'send')
    setFeedback(undefined)
    try {
      await onRequestCode(target)
      setDestination(target)
      clearCode()
      setSeconds(resendDelay)
      setResendAt(Date.now() + resendDelay * 1000)
      if (resend) {
        setFeedback({ kind: 'sent', message: 'A new code was sent.' })
        inputRef.current?.focus()
      } else {
        changeStep('verify')
      }
    } catch {
      setFeedback({ kind: 'error', message: 'Couldn’t send a code. Try again.' })
    } finally {
      setPending(undefined)
    }
  }

  async function verifyCode(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    if (code.length !== codeLength) {
      setFeedback({ kind: 'field', message: 'Enter all six digits.' })
      inputRef.current?.focus()
      return
    }

    setPending('verify')
    setFeedback(undefined)
    try {
      if (await onVerifyCode(code, destination)) {
        clearCode()
        changeStep('complete')
      } else {
        setFeedback({ kind: 'field', message: 'That code didn’t match. Check it and try again.' })
        inputRef.current?.focus()
        inputRef.current?.select()
      }
    } catch {
      setFeedback({ kind: 'error', message: 'Couldn’t verify the code. Try again.' })
    } finally {
      setPending(undefined)
    }
  }

  function updateCode(event: ChangeEvent<HTMLInputElement>) {
    const input = event.currentTarget
    const raw = normalizeDigits(input.value)
    const next = raw.replace(/\D/g, '').slice(0, codeLength)
    const caret = Math.min(next.length, raw.slice(0, input.selectionStart ?? raw.length).replace(/\D/g, '').length)
    if (input.value !== next) {
      input.value = next
      input.setSelectionRange(caret, caret)
    }
    setCode(next)
    setSelection({ start: caret, end: caret })
    setFeedback(undefined)
  }

  const invalid = feedback?.kind === 'field'
  const fieldProps = {
    id: `${id}-field`,
    'aria-describedby': invalid ? `${id}-description ${id}-feedback` : `${id}-description`,
    'aria-invalid': invalid || undefined,
    readOnly: pending !== undefined,
    required: true,
  }
  const codeProps = {
    ...fieldProps,
    name: 'code',
    value: code,
    inputMode: 'numeric' as const,
    autoComplete: 'one-time-code',
    spellCheck: false,
    onChange: updateCode,
  }

  return (
    <Card className="bg-SolidBackgroundFillColorBase">
      <Card.Content className="grid gap-4">
        <h2 id={`${id}-title`} className="typography-subtitle">{methods[method].title}</h2>
        <motion.div key={step} initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.083, ease: 'linear' }}>
          {step === 'complete' ? (
            <div className="grid gap-4">
              <InfoBar open closable={false} severity="success" title="Signed in" message="Your code was verified." />
              <Button ref={resetRef} onClick={() => restart(initialStep)}>Try again</Button>
            </div>
          ) : (
            <form
              method="post"
              aria-labelledby={`${id}-title`}
              className="grid gap-3"
              onSubmit={step === 'verify' ? verifyCode : (event) => {
                event.preventDefault()
                void sendCode(false)
              }}
            >
              <p id={`${id}-description`} className="min-h-10 wrap-anywhere text-TextFillColorSecondary">
                {step === 'verify' && contact ? <>Enter the six-digit code sent to <strong className="font-semibold text-TextFillColorPrimary"><bdi>{destination}</bdi></strong>.</> : methods[method].description}
              </p>
              <div className="grid gap-1">
                <label htmlFor={fieldProps.id} className="typography-body-strong">
                  {step === 'request' ? contact?.label : 'Verification code'}
                </label>
                {step === 'request' && contact ? (
                  <TextBox {...fieldProps} ref={inputRef} size="large" name="destination" type={contact.type} autoComplete={contact.type} placeholder={contact.placeholder} value={destination} className="w-full" onChange={(event) => {
                    setDestination(event.currentTarget.value)
                    setFeedback(undefined)
                  }} />
                ) : isSegmented ? (
                  <div className="group relative isolate" dir="ltr">
                    <input
                      {...codeProps}
                      ref={inputRef}
                      className="absolute inset-0 z-10 size-full cursor-text text-base opacity-0"
                      onSelect={(event) => {
                        const { selectionStart, selectionEnd } = event.currentTarget
                        setSelection({ start: selectionStart ?? 0, end: selectionEnd ?? 0 })
                      }}
                      onClick={(event) => {
                        if (event.detail !== 1 || selection.start !== selection.end) return
                        const input = event.currentTarget
                        const bounds = input.getBoundingClientRect()
                        const caret = Math.max(0, Math.min(code.length, Math.round((event.clientX - bounds.left) / bounds.width * codeLength)))
                        input.setSelectionRange(caret, caret)
                        setSelection({ start: caret, end: caret })
                      }}
                    />
                    <div aria-hidden="true" className="pointer-events-none grid grid-cols-6 gap-1.5">
                      {Array.from({ length: codeLength }, (_, index) => {
                        const active = selection.start === selection.end && index === Math.min(selection.start, codeLength - 1)
                        const selected = index >= selection.start && index < selection.end
                        return (
                          <span key={index} className={cn(
                            'grid h-control-large place-items-center rounded-sm border border-ControlStrokeColorDefault border-b-ControlStrokeColorSecondary bg-ControlFillColorDefault typography-body-large-strong tabular-nums forced-colors:border-SystemColorButtonTextColor',
                            active && 'group-focus-within:border-b-2 group-focus-within:border-b-AccentFillColorDefault group-focus-within:bg-ControlFillColorInputActive group-focus-within:forced-colors:border-b-SystemColorHighlightColor',
                            selected && 'group-focus-within:bg-AccentFillColorSelectedTextBackground group-focus-within:text-TextOnAccentFillColorSelectedText group-focus-within:forced-colors:bg-SystemColorHighlightColor group-focus-within:forced-colors:text-SystemColorHighlightTextColor',
                          )}>{code[index]}</span>
                        )
                      })}
                    </div>
                  </div>
                ) : (
                  <TextBox {...codeProps} ref={inputRef} size="large" dir="ltr" className="w-full" clearLabel="Clear verification code" />
                )}
              </div>
              <InfoBar id={`${id}-feedback`} open={feedback !== undefined && feedback.kind !== 'sent'} closable={false} severity="error" message={feedback?.message} />
              {contact && step === 'verify' && <InfoBar open={feedback?.kind === 'sent'} closable={false} message={feedback?.message} />}
              <Button type="submit" size="large" variant="accent" aria-disabled={pending !== undefined}>
                {step === 'request' ? (pending === 'send' ? 'Sending…' : 'Send code') : (pending === 'verify' ? 'Verifying…' : 'Verify and sign in')}
              </Button>
              {step === 'verify' && contact && (
                <div className="flex flex-wrap items-center justify-between gap-1">
                  <Button size="small" variant="subtle" aria-disabled={pending !== undefined} onClick={() => restart('request', true)}>
                    Change {contact.type === 'email' ? 'email' : 'number'}
                  </Button>
                  <Button size="small" variant="subtle" aria-disabled={seconds > 0 || pending !== undefined} className="aria-disabled:text-TextFillColorDisabled" onClick={() => void sendCode(true)}>
                    {pending === 'resend' ? 'Sending…' : seconds > 0 ? `Resend in ${seconds}s` : 'Resend code'}
                  </Button>
                </div>
              )}
            </form>
          )}
        </motion.div>
      </Card.Content>
    </Card>
  )
}
