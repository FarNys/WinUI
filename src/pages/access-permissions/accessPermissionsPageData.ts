import type { AccessMember, AccessPermission, AccessRole } from '@/components/patterns/AccessPermissions'

export type ProjectRole = 'viewer' | 'editor' | 'admin'

export const projectRoles: readonly AccessRole<ProjectRole>[] = [
  { value: 'viewer', label: 'Viewer', description: 'For people following the work.', capabilities: 'Open the project and view its files.' },
  { value: 'editor', label: 'Editor', description: 'For teammates contributing to the project.', capabilities: 'View, edit, and comment on project files.' },
  { value: 'admin', label: 'Admin', description: 'For people who manage the project.', capabilities: 'Edit project files and manage members and permissions.' },
]

export const projectMembers: readonly AccessMember<ProjectRole>[] = [
  { id: 'morgan', name: 'Morgan Ellis', email: 'morgan@example.com', role: 'owner' },
  { id: 'jamie', name: 'Jamie Chen', email: 'jamie@example.com', role: 'editor' },
  { id: 'ari', name: 'Ari Patel', email: 'ari@example.com', role: 'viewer' },
]

export type ProjectPermission = 'view' | 'comment' | 'edit' | 'invite'

export const projectPermissions: readonly AccessPermission<ProjectPermission>[] = [
  { value: 'view', label: 'View project', description: 'Included for all project members.', required: true },
  { value: 'comment', label: 'Comment on files', description: 'Add comments and reply to discussions.' },
  { value: 'edit', label: 'Edit files', description: 'Upload files and update existing ones.' },
  { value: 'invite', label: 'Invite teammates', description: 'Give new teammates Viewer access.' },
]

export const initialPermissions: readonly ProjectPermission[] = ['comment']

export const accessPermissionsSources = [
  { label: 'WinUI radio buttons', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/radio-button' },
  { label: 'WinUI combo boxes', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/combo-box' },
  { label: 'WinUI check boxes', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/checkbox' },
]

export const rolePickerExample = `import { useState } from 'react'
import { AccessRolePicker } from '@/components/patterns/AccessPermissions'

const roles = [
  { value: 'viewer', label: 'Viewer', description: 'Follow the work.', capabilities: 'View project files.' },
  { value: 'editor', label: 'Editor', description: 'Contribute to the project.', capabilities: 'View and edit project files.' },
] as const

export function ProjectRoleField() {
  const [role, setRole] = useState<'viewer' | 'editor'>('viewer')

  return <AccessRolePicker roles={roles} value={role} onValueChange={setRole} />
}`

export const memberAccessExample = `import { useState } from 'react'
import { MemberAccessList, type AccessMember } from '@/components/patterns/AccessPermissions'

type Role = 'viewer' | 'editor'
const roles = [{ value: 'viewer', label: 'Viewer' }, { value: 'editor', label: 'Editor' }] as const

export function ProjectMembers() {
  const [members, setMembers] = useState<AccessMember<Role>[]>([
    { id: 'morgan', name: 'Morgan Ellis', email: 'morgan@example.com', role: 'owner' },
    { id: 'jamie', name: 'Jamie Chen', email: 'jamie@example.com', role: 'editor' },
  ])

  return (
    <MemberAccessList
      members={members}
      roles={roles}
      onRoleChange={(id, role) => setMembers((current) => current.map((member) =>
        member.id === id ? { ...member, role } : member,
      ))}
    />
  )
}`

export const customPermissionsExample = `import { useState } from 'react'
import { PermissionChecklist, type AccessPermission } from '@/components/patterns/AccessPermissions'

type Permission = 'view' | 'comment'
const permissions: AccessPermission<Permission>[] = [
  { value: 'view', label: 'View project', description: 'Included for all project members.', required: true },
  { value: 'comment', label: 'Comment on files', description: 'Add comments and replies.' },
]

export function ProjectPermissionFields() {
  const [selection, setSelection] = useState<Permission[]>(['comment'])

  return (
    <PermissionChecklist
      label="Project permissions"
      permissions={permissions}
      value={selection}
      onValueChange={setSelection}
    />
  )
}`
