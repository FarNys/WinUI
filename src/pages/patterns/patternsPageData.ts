import type { ProfileCardProps } from '@/components/patterns/ProfileCard'
import profilePhoto from '@/pages/app-notification/assets/person-picture.png'

export const profileCardSamples = [
  {
    label: 'Compact',
    profile: { name: 'Jordan Lee', role: 'Product Designer', variant: 'compact' },
  },
  {
    label: 'With status',
    profile: {
      name: 'Avery Morgan',
      role: 'Design Lead',
      photo: profilePhoto,
      description: 'Leads the design systems team.',
      status: { label: 'Available', color: 'success' },
    },
  },
  {
    label: 'With contact action',
    profile: {
      name: 'Sam Rivera',
      role: 'Frontend Engineer',
      description: 'Builds accessible experiences for the web.',
    },
    email: 'sam.rivera@example.com',
  },
] satisfies readonly { label: string; profile: ProfileCardProps; email?: string }[]

export const profileCardExample = `import { ProfileCard } from '@/components/patterns/ProfileCard'
import { HyperlinkButton } from '@/components/primitives/HyperlinkButton'

<ProfileCard
  name="Sam Rivera"
  role="Frontend Engineer"
  description="Builds accessible experiences for the web."
  actions={
    <HyperlinkButton href="mailto:sam.rivera@example.com">
      Email Sam Rivera
    </HyperlinkButton>
  }
/>`
