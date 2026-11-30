import type { AvatarProps } from '@/components/primitives/Avatar'
import personPicture from '@/pages/app-notification/assets/person-picture.png'

export const avatarSource = 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/PersonPicture/PersonPicturePage.xaml'

export const avatarContentSamples = [
  { label: 'Profile image', name: 'Avery Morgan', src: personPicture },
  { label: 'Initials', name: 'Jordan Lee' },
  { label: 'Photo unavailable', name: 'Sam Rivera', src: 'data:image/png;base64,AA==' },
  { label: 'Generic person' },
] as const satisfies readonly (Pick<AvatarProps, 'name' | 'src'> & { label: string })[]

export const avatarSizes = [
  { label: 'Extra small', size: 'xsmall' },
  { label: 'Small', size: 'small' },
  { label: 'Medium', size: 'medium' },
  { label: 'Large', size: 'large' },
] as const satisfies readonly { label: string; size: AvatarProps['size'] }[]

export const avatarShapes = [
  { label: 'Circular', shape: 'circular' },
  { label: 'Rounded', shape: 'rounded' },
] as const satisfies readonly { label: string; shape: AvatarProps['shape'] }[]

export const avatarExample = `import { Avatar } from '@/components/primitives/Avatar'
import profilePhoto from '@/pages/app-notification/assets/person-picture.png'

<Avatar name="Avery Morgan" src={profilePhoto} />
<Avatar name="Jordan Lee" size="large" />
<Avatar name="Design team" initials="UX" shape="rounded" />
<Avatar aria-label="Guest" />`
