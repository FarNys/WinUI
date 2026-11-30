import { AvatarGroup } from '@/components/blocks/AvatarGroup'
import { avatarSizes } from '@/pages/avatar/avatarPageData'
import { ButtonGalleryLayout, ButtonGallerySamples } from '@/pages/button/ButtonGalleryLayout'
import { avatarGroupExample, avatarGroupLayouts, avatarGroupMembers, avatarGroupSource } from './avatarGroupPageData'

export function AvatarGroupPage() {
  return (
    <ButtonGalleryLayout
      title="AvatarGroup"
      description="Show members side by side or in a compact stack. Open the count to see additional members."
      source={avatarGroupSource}
      sourceLabel="Fluent 2 Avatar group"
      example={avatarGroupExample}
    >
      <ButtonGallerySamples
        title="Layouts"
        samples={avatarGroupLayouts}
        renderSample={({ label, layout }) => (
          <AvatarGroup
            aria-label={`${label} members`}
            items={avatarGroupMembers}
            layout={layout}
            size="small"
            maxVisible={2}
            className="justify-center [--avatar-group-ring:var(--color-SolidBackgroundFillColorBase)]"
          />
        )}
      />
      <ButtonGallerySamples
        title="Sizes"
        samples={avatarSizes}
        renderSample={({ size }) => <AvatarGroup aria-label="Team members" items={avatarGroupMembers.slice(0, 2)} size={size} />}
      />
    </ButtonGalleryLayout>
  )
}
