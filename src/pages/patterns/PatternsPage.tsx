import { ProfileCard } from '@/components/patterns/ProfileCard'
import { HyperlinkButton } from '@/components/primitives/HyperlinkButton'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { profileCardExample, profileCardSamples } from './patternsPageData'

export function PatternsPage() {
  return (
    <div className="space-y-10">
      <GalleryHeader
        title="Patterns"
        description="Reusable examples that combine WinUI components into common interface patterns."
      />
      <section aria-labelledby="profile-card-title" className="space-y-4">
        <div>
          <h2 id="profile-card-title" className="typography-subtitle">Profile Card</h2>
          <p className="mt-1 typography-body text-TextFillColorSecondary">
            Show who someone is, what they do, and how to reach them.
          </p>
        </div>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-4">
          {profileCardSamples.map(({ label, profile, email }) => (
            <li key={label} className="min-w-0 space-y-2">
              <h3 className="typography-caption text-TextFillColorSecondary">{label}</h3>
              <ProfileCard
                {...profile}
                actions={email && (
                  <HyperlinkButton href={`mailto:${email}`} size="small" className="px-0">
                    Email {profile.name}
                  </HyperlinkButton>
                )}
              />
            </li>
          ))}
        </ul>
        <GalleryExample>{profileCardExample}</GalleryExample>
      </section>
    </div>
  )
}
