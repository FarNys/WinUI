import { motion, useReducedMotion } from 'motion/react'
import { useId } from 'react'
import { Select } from '@/components/blocks/Select'
import { Avatar } from '@/components/primitives/Avatar'
import { Badge } from '@/components/primitives/Badge'
import { Checkbox } from '@/components/primitives/Checkbox'
import { RadioCardButton } from '@/components/primitives/RadioCardButton'

type AccessOption<Value extends string> = { value: Value; label: string }

export type AccessRole<Value extends string> = AccessOption<Value> & {
  description: string
  capabilities: string
}

export function AccessRolePicker<Value extends string>({ roles, value, onValueChange }: {
  roles: readonly AccessRole<Value>[]
  value: Value
  onValueChange: (value: Value) => void
}) {
  const name = useId()
  const reduceMotion = useReducedMotion()
  const selected = roles.find((role) => role.value === value)

  return (
    <div className="@container/roles rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault">
      <fieldset className="min-w-0 p-4">
        <legend className="sr-only">Project role</legend>
        <div className="grid gap-3 @min-[38rem]/roles:grid-cols-3">
          {roles.map((role) => (
            <RadioCardButton
              key={role.value}
              name={name}
              value={role.value}
              checked={role.value === value}
              description={role.description}
              onChange={() => onValueChange(role.value)}
              className="p-4"
            >
              {role.label}
            </RadioCardButton>
          ))}
        </div>
      </fieldset>
      <div role="status" className="border-t border-DividerStrokeColorDefault px-4 py-3 typography-body text-TextFillColorSecondary">
        {selected && (
          <motion.p
            key={selected.value}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.083, ease: 'linear' }}
          >
            <strong className="me-1 typography-body-strong text-TextFillColorPrimary">{selected.label} access</strong>{' '}
            {selected.capabilities}
          </motion.p>
        )}
      </div>
    </div>
  )
}

export type AccessMember<Value extends string> = {
  id: string
  name: string
  email: string
  role: Value | 'owner'
}

export function MemberAccessList<Value extends string>({ members, roles, onRoleChange }: {
  members: readonly AccessMember<Value>[]
  roles: readonly AccessOption<Value>[]
  onRoleChange: (memberId: string, value: Value) => void
}) {
  return (
    <ul aria-label="Project members" className="divide-y divide-DividerStrokeColorDefault rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault">
      {members.map(({ id, name, email, role }) => (
        <li key={id} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 py-3">
          <div className="flex min-w-[min(100%,10rem)] flex-1 items-center gap-3">
            <Avatar size="large" name={name} aria-hidden="true" />
            <div className="min-w-0 wrap-anywhere">
              <p className="typography-body-strong">{name}</p>
              <p className="typography-caption text-TextFillColorSecondary">{email}</p>
            </div>
          </div>
          {role === 'owner' ? (
            <Badge variant="tint" color="informative" size="small">Owner</Badge>
          ) : (
            <Select.Root<Value>
              items={roles}
              value={role}
              onValueChange={(nextRole) => { if (nextRole !== null) onRoleChange(id, nextRole) }}
            >
              <Select.Trigger aria-label={`Access for ${name}`} className="w-28" />
              <Select.Content align="end">
                {roles.map(({ value, label }) => <Select.Item key={value} value={value}>{label}</Select.Item>)}
              </Select.Content>
            </Select.Root>
          )}
        </li>
      ))}
    </ul>
  )
}

export type AccessPermission<Value extends string> = AccessOption<Value> & {
  description: string
  required?: boolean
}

export function PermissionChecklist<Value extends string>({ label, permissions, value, onValueChange }: {
  label: string
  permissions: readonly AccessPermission<Value>[]
  value: readonly Value[]
  onValueChange: (value: Value[]) => void
}) {
  const id = useId()

  return (
    <fieldset className="min-w-0 px-4">
      <legend className="sr-only">{label}</legend>
      <div className="divide-y divide-DividerStrokeColorDefault">
        {permissions.map((permission) => {
          const labelId = `${id}-${permission.value}-label`
          const descriptionId = `${id}-${permission.value}-description`

          return (
            <div key={permission.value} className="flex items-center gap-2">
              <Checkbox
                checked={permission.required || value.includes(permission.value)}
                disabled={permission.required}
                aria-labelledby={labelId}
                aria-describedby={descriptionId}
                onCheckedChange={(checked) => onValueChange(checked
                  ? [...value, permission.value]
                  : value.filter((item) => item !== permission.value))}
                className="min-w-0 flex-1 items-start py-3 [&>[aria-hidden]]:mt-0.5"
              >
                <span id={labelId} className="block typography-body-strong text-TextFillColorPrimary">{permission.label}</span>
                <span id={descriptionId} className="block typography-caption text-TextFillColorSecondary">{permission.description}</span>
              </Checkbox>
              {permission.required && <Badge variant="tint" color="informative" size="xsmall">Required</Badge>}
            </div>
          )
        })}
      </div>
    </fieldset>
  )
}
