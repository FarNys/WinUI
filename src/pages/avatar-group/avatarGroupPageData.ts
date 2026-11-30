import type { AvatarGroupItem, AvatarGroupProps } from '@/components/blocks/AvatarGroup'
import personPicture from '@/pages/app-notification/assets/person-picture.png'

export const avatarGroupSource = 'https://fluent2.microsoft.design/components/web/react/core/avatargroup/usage'

export const avatarGroupMembers = [
  { id: 'avery', name: 'Avery Morgan', src: personPicture },
  { id: 'jordan', name: 'Jordan Lee' },
  { id: 'sara', name: 'سارا کریمی' },
  { id: 'sam', name: 'Sam Rivera' },
  { id: 'lena', name: 'Lena Brooks' },
  { id: 'marco', name: 'Marco Silva' },
  { id: 'noor', name: 'Noor Ali' },
  { id: 'taylor', name: 'Taylor Chen' },
  { id: 'morgan', name: 'Morgan Hall' },
  { id: 'nina', name: 'Nina Patel' },
] as const satisfies readonly AvatarGroupItem[]

export const avatarGroupLayouts = [
  { label: 'Spread', layout: 'spread' },
  { label: 'Stack', layout: 'stack' },
] as const satisfies readonly { label: string; layout: AvatarGroupProps['layout'] }[]

export const avatarGroupExample = `import { AvatarGroup } from '@/components/blocks/AvatarGroup'
import profilePhoto from '@/pages/app-notification/assets/person-picture.png'

const members = [
  { id: 'avery', name: 'Avery Morgan', src: profilePhoto },
  { id: 'jordan', name: 'Jordan Lee' },
  { id: 'sam', name: 'Sam Rivera' },
]

<AvatarGroup aria-label="Design team" items={members} />
<AvatarGroup aria-label="Design team" items={members} layout="stack" maxVisible={2} />`
