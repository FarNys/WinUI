import { useId, useRef, useState, type FormEvent } from 'react'
import { AlertDialog } from '@/components/blocks/AlertDialog'
import { Dialog, DialogFooter } from '@/components/blocks/Dialog'
import { SignOutIcon } from '@/components/icons/SignOutIcon'
import { AccountSettingsRow } from '@/components/patterns/AccountSettingsRow'
import { Avatar } from '@/components/primitives/Avatar'
import { Badge } from '@/components/primitives/Badge'
import { Button } from '@/components/primitives/Button'
import { TextBox } from '@/components/primitives/TextBox'
import { ToggleSwitch } from '@/components/primitives/ToggleSwitch'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import {
  accountSettingsExample, accountSettingsSources, sampleDevices, sampleNotifications, sampleProfile,
} from './accountSettingsPageData'

function ProfileExample() {
  const [profile, setProfile] = useState(sampleProfile)
  const [open, setOpen] = useState(false)
  const [saved, setSaved] = useState(false)
  const nameInput = useRef<HTMLInputElement>(null)
  const formId = useId()
  const nameId = useId()
  const emailId = useId()

  function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()

    if (!name) {
      nameInput.current?.setCustomValidity('Enter a display name.')
      nameInput.current?.reportValidity()
      return
    }

    setProfile({ name, email })
    setSaved(true)
    setOpen(false)
  }

  return (
    <section aria-labelledby="account-profile" className="space-y-3">
      <h2 id="account-profile" className="typography-subtitle">Profile</h2>
      <Dialog.Root open={open} onOpenChange={(nextOpen) => {
        if (nextOpen) setSaved(false)
        setOpen(nextOpen)
      }}>
        <AccountSettingsRow label={profile.name} description={profile.email} icon={<Avatar size="large" name={profile.name} />}>
          <Dialog.Trigger render={<Button />}>Edit profile</Dialog.Trigger>
        </AccountSettingsRow>
        <Dialog.Content initialFocus={nameInput}>
          <Dialog.Body title="Edit profile" description="Update your display name and email address.">
            <form id={formId} onSubmit={saveProfile} className="space-y-3">
              <div className="grid gap-1">
                <label htmlFor={nameId} className="typography-body">Display name</label>
                <TextBox
                  ref={nameInput}
                  id={nameId}
                  name="name"
                  autoComplete="name"
                  defaultValue={profile.name}
                  onChange={(event) => event.currentTarget.setCustomValidity('')}
                  required
                  className="w-full"
                />
              </div>
              <div className="grid gap-1">
                <label htmlFor={emailId} className="typography-body">Email address</label>
                <TextBox id={emailId} name="email" type="email" autoComplete="email" defaultValue={profile.email} required className="w-full" />
              </div>
            </form>
          </Dialog.Body>
          <DialogFooter>
            <Button form={formId} type="submit" variant="accent">Save changes</Button>
            <Dialog.Action>Cancel</Dialog.Action>
          </DialogFooter>
        </Dialog.Content>
      </Dialog.Root>
      <p role="status" className="typography-caption text-TextFillColorSecondary empty:sr-only">
        {saved && 'Profile updated.'}
      </p>
    </section>
  )
}

function DevicesExample() {
  const [signedIn, setSignedIn] = useState(true)
  const heading = useRef<HTMLHeadingElement>(null)
  const cancel = useRef<HTMLButtonElement>(null)
  const { current, other } = sampleDevices

  return (
    <section aria-labelledby="account-devices" className="space-y-3">
      <div>
        <h2 ref={heading} id="account-devices" tabIndex={-1} className="w-fit rounded-sm typography-subtitle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">Signed-in devices</h2>
        <p className="mt-1 typography-body text-TextFillColorSecondary">See where you’re signed in and end a session on another device.</p>
      </div>
      <AlertDialog.Root>
        <ul className="space-y-1">
          <li>
            <AccountSettingsRow label={current.name} description={current.description}>
              <Badge variant="tint" color="success" size="xsmall">Current device</Badge>
            </AccountSettingsRow>
          </li>
          {signedIn && (
            <li>
              <AccountSettingsRow label={other.name} description={other.description}>
                <AlertDialog.Trigger render={<Button aria-label={`Sign out of ${other.name}`} />}>Sign out</AlertDialog.Trigger>
              </AccountSettingsRow>
            </li>
          )}
        </ul>
        <AlertDialog.Content initialFocus={cancel} finalFocus={() => signedIn ? true : heading.current}>
          <AlertDialog.Body>
            <AlertDialog.Icon className="rounded-full bg-SubtleFillColorSecondary text-TextFillColorPrimary forced-colors:border forced-colors:border-current">
              <SignOutIcon className="rtl:-scale-x-100" />
            </AlertDialog.Icon>
            <AlertDialog.Title>Sign out of {other.name}?</AlertDialog.Title>
            <AlertDialog.Description>You’ll need to sign in again to use your account on that device.</AlertDialog.Description>
          </AlertDialog.Body>
          <AlertDialog.Footer>
            <AlertDialog.Action ref={cancel}>Cancel</AlertDialog.Action>
            <AlertDialog.Action onClick={() => setSignedIn(false)} variant="accent">Sign out</AlertDialog.Action>
          </AlertDialog.Footer>
        </AlertDialog.Content>
      </AlertDialog.Root>
      <p role="status" className="typography-caption text-TextFillColorSecondary empty:sr-only">
        {!signedIn && `Signed out of ${other.name}.`}
      </p>
    </section>
  )
}

function NotificationSetting({ label, description, defaultChecked }: (typeof sampleNotifications)[number]) {
  const labelId = useId()
  const descriptionId = useId()

  return (
    <AccountSettingsRow label={label} description={description} labelId={labelId} descriptionId={descriptionId}>
      <ToggleSwitch aria-labelledby={labelId} aria-describedby={descriptionId} defaultChecked={defaultChecked} className="min-w-18" />
    </AccountSettingsRow>
  )
}

export function AccountSettingsPage() {
  return (
    <div className="space-y-8">
      <GalleryHeader
        title="Account Settings"
        description="Manage a profile, signed-in devices, and email preferences in three interactive examples."
        sources={accountSettingsSources}
      />
      <div className="max-w-3xl space-y-8">
        <ProfileExample />
        <DevicesExample />
        <section aria-labelledby="account-notifications" className="space-y-3">
          <h2 id="account-notifications" className="typography-subtitle">Email notifications</h2>
          <ul className="space-y-1">
            {sampleNotifications.map((setting) => (
              <li key={setting.label}><NotificationSetting {...setting} /></li>
            ))}
          </ul>
        </section>
        <GalleryExample summary="React example · Toggle a preference">{accountSettingsExample}</GalleryExample>
      </div>
    </div>
  )
}
