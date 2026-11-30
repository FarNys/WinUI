import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { useRef, type ComponentPropsWithRef } from 'react'
import { Popover } from '@/components/blocks/Popover'
import { Avatar, type AvatarProps } from '@/components/primitives/Avatar'

const groupStyles = cva('inline-flex max-w-full flex-wrap items-center gap-y-2 align-middle', {
  variants: {
    layout: {
      spread: 'gap-x-2',
      stack: 'isolate [&>li:not(:last-child)]:-me-2',
    },
  },
})

const stackRing = 'ring-2 ring-(--avatar-group-ring,var(--color-SolidBackgroundFillColorTertiary))'

export type AvatarGroupItem = Pick<AvatarProps, 'src' | 'initials'> & {
  id: string
  name: string
}

export type AvatarGroupProps = Omit<ComponentPropsWithRef<'ul'>, 'children'> & {
  items: readonly AvatarGroupItem[]
  size?: AvatarProps['size']
  layout?: NonNullable<VariantProps<typeof groupStyles>['layout']>
  /** Maximum number of avatars beside the overflow button. */
  maxVisible?: number
  overflowLabel?: (count: number) => string
  overflowTitle?: string
}

function defaultOverflowLabel(count: number) {
  return `Show ${count} more ${count === 1 ? 'member' : 'members'}`
}

export function AvatarGroup({
  items,
  size,
  layout = 'spread',
  maxVisible = 4,
  overflowLabel = defaultOverflowLabel,
  overflowTitle = 'Additional members',
  className,
  dir,
  ...props
}: AvatarGroupProps) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const limit = Math.max(0, Math.floor(maxVisible))
  const visible = items.slice(0, limit)
  const overflow = items.slice(visible.length)
  const ring = layout === 'stack' ? stackRing : undefined

  return (
    <ul role="list" {...props} dir={dir} className={cn(groupStyles({ layout }), className)}>
      {visible.map(({ id, ...avatar }) => (
        <li key={id} className="relative shrink-0">
          <Avatar {...avatar} size={size} className={ring} />
        </li>
      ))}
      {overflow.length > 0 && (
        <li className="relative shrink-0">
          <Popover.Root>
            <Popover.Trigger
              aria-label={overflowLabel(overflow.length)}
              className="group/overflow inline-flex cursor-pointer rounded-full align-middle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter"
            >
              <Avatar
                aria-hidden="true"
                initials={`+${overflow.length}`}
                size={size}
                dir="ltr"
                className={cn('w-auto min-w-(--avatar-size) px-1 tabular-nums group-hover/overflow:bg-SolidBackgroundFillColorSecondary group-active/overflow:bg-SolidBackgroundFillColorBaseAlt', ring)}
              />
            </Popover.Trigger>
            <Popover.Content
              className="max-h-[min(--spacing(64),var(--available-height))] w-60"
              dir={dir}
              viewportRef={viewportRef}
              initialFocus={viewportRef}
            >
              <Popover.Title>{overflowTitle}</Popover.Title>
              <ul role="list" className="mt-3 space-y-2">
                {overflow.map(({ id, ...avatar }) => (
                  <li key={id} className="flex items-center gap-2 typography-body">
                    <Avatar {...avatar} aria-hidden="true" size="small" />
                    <bdi className="min-w-0 wrap-anywhere">{avatar.name}</bdi>
                  </li>
                ))}
              </ul>
            </Popover.Content>
          </Popover.Root>
        </li>
      )}
    </ul>
  )
}
