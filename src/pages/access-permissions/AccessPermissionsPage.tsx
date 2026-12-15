import { useState } from 'react'
import { AccessRolePicker, MemberAccessList, PermissionChecklist } from '@/components/patterns/AccessPermissions'
import { Button } from '@/components/primitives/Button'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import {
  accessPermissionsSources,
  customPermissionsExample,
  initialPermissions,
  memberAccessExample,
  projectMembers,
  projectPermissions,
  projectRoles,
  rolePickerExample,
  type ProjectRole,
} from './accessPermissionsPageData'

function MemberAccessExample() {
  const [members, setMembers] = useState(projectMembers)

  function changeRole(id: string, role: ProjectRole) {
    setMembers((current) => current.map((member) => member.id === id ? { ...member, role } : member))
  }

  return (
    <section aria-labelledby="member-access" className="min-w-0 space-y-3">
      <div>
        <h2 id="member-access" className="typography-subtitle">Member access</h2>
        <p className="mt-1 typography-body text-TextFillColorSecondary">Set the access level for each project member.</p>
      </div>
      <MemberAccessList members={members} roles={projectRoles} onRoleChange={changeRole} />
      <GalleryExample>{memberAccessExample}</GalleryExample>
    </section>
  )
}

function CustomPermissionsExample() {
  const [saved, setSaved] = useState(initialPermissions)
  const [draft, setDraft] = useState(initialPermissions)
  const [feedback, setFeedback] = useState('')
  const isDirty = draft.length !== saved.length || draft.some((permission) => !saved.includes(permission))

  return (
    <section aria-labelledby="custom-permissions" className="min-w-0 space-y-3">
      <div>
        <h2 id="custom-permissions" className="typography-subtitle">Custom permissions</h2>
        <p className="mt-1 typography-body text-TextFillColorSecondary">Choose individual actions for a custom project role.</p>
      </div>
      <form
        className="rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault"
        onSubmit={(event) => {
          event.preventDefault()
          setSaved(draft)
          setFeedback('Permissions saved.')
        }}
      >
        <PermissionChecklist
          label="Project permissions"
          permissions={projectPermissions}
          value={draft}
          onValueChange={(nextDraft) => {
            setDraft(nextDraft)
            setFeedback('')
          }}
        />
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-DividerStrokeColorDefault px-4 py-3">
          <p role="status" className="typography-caption text-TextFillColorSecondary empty:sr-only">
            {isDirty ? 'Unsaved changes' : feedback}
          </p>
          <div className="ms-auto flex flex-wrap gap-2">
            <Button onClick={() => {
              setDraft(saved)
              setFeedback('Saved permissions restored.')
            }}>Reset</Button>
            <Button type="submit" variant="accent">Save permissions</Button>
          </div>
        </div>
      </form>
      <GalleryExample>{customPermissionsExample}</GalleryExample>
    </section>
  )
}

export function AccessPermissionsPage() {
  const [role, setRole] = useState<ProjectRole>('viewer')

  return (
    <div className="@container space-y-8">
      <GalleryHeader
        title="Access & Permissions"
        description="Choose a project role, manage access for individual members, or grant specific permissions. These examples use sample data."
        sources={accessPermissionsSources}
      />
      <section aria-labelledby="choose-role" className="space-y-3">
        <div>
          <h2 id="choose-role" className="typography-subtitle">Choose a role</h2>
          <p className="mt-1 typography-body text-TextFillColorSecondary">Compare preset roles and preview what each one allows.</p>
        </div>
        <AccessRolePicker roles={projectRoles} value={role} onValueChange={setRole} />
        <GalleryExample>{rolePickerExample}</GalleryExample>
      </section>
      <div className="grid items-start gap-x-4 gap-y-8 @min-[46rem]:grid-cols-2">
        <MemberAccessExample />
        <CustomPermissionsExample />
      </div>
    </div>
  )
}
