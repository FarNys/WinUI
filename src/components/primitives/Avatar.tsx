import { Avatar as BaseAvatar } from '@base-ui/react/avatar'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import type { ComponentPropsWithRef } from 'react'
import { PersonIcon } from '@/components/icons/PersonIcon'

const avatarStyles = cva(
  'relative inline-flex h-(--avatar-size) w-(--avatar-size) shrink-0 items-center justify-center overflow-clip border border-ControlStrokeColorDefault bg-ControlSolidFillColorDefault align-middle text-TextFillColorSecondary forced-colors:border-current',
  {
    variants: {
      size: {
        xsmall: '[--avatar-size:var(--spacing-control-xsmall)] [--avatar-icon-size:--spacing(4)] typography-caption font-semibold',
        small: '[--avatar-size:var(--spacing-control-small)] [--avatar-icon-size:--spacing(4)] typography-caption font-semibold',
        medium: '[--avatar-size:var(--spacing-control-medium)] [--avatar-icon-size:--spacing(5)] typography-body-strong',
        large: '[--avatar-size:var(--spacing-control-large)] [--avatar-icon-size:--spacing(6)] typography-body-strong',
      },
      shape: {
        circular: 'rounded-full',
        rounded: 'rounded-md',
      },
    },
    defaultVariants: { size: 'medium', shape: 'circular' },
  },
)

type AvatarStyleProps = VariantProps<typeof avatarStyles>

export type AvatarProps = Omit<ComponentPropsWithRef<'span'>, 'children'> & {
  name?: string
  src?: string
  initials?: string
  size?: NonNullable<AvatarStyleProps['size']>
  shape?: NonNullable<AvatarStyleProps['shape']>
}

function getInitials(name: string) {
  const words = name.split(/\s+/).filter((word) => /\p{L}/u.test(word))
  const initials = words.length > 1 ? [words[0], words[words.length - 1]] : words
  return initials.map((word) => word.match(/\p{L}\p{M}*/u)?.[0]).join('').toUpperCase()
}

export function Avatar({ name, src, initials, size, shape, className, 'aria-label': label, ...props }: AvatarProps) {
  const displayName = name?.trim() ?? ''
  const fallbackText = initials?.trim() || getInitials(displayName)

  return (
    <BaseAvatar.Root
      role="img"
      aria-label={label ?? (displayName || fallbackText || 'Person')}
      {...props}
      className={cn(avatarStyles({ size, shape }), className)}
    >
      {src && <BaseAvatar.Image src={src} alt="" className="absolute inset-0 size-full object-cover" />}
      <BaseAvatar.Fallback aria-hidden="true">
        {fallbackText || <PersonIcon className="block size-(--avatar-icon-size)" />}
      </BaseAvatar.Fallback>
    </BaseAvatar.Root>
  )
}
