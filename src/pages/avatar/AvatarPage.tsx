import { Avatar } from '@/components/primitives/Avatar'
import { GalleryLayout, GallerySamples } from '@/pages/GalleryLayout'
import { avatarContentSamples, avatarExample, avatarShapes, avatarSizes, avatarSource } from './avatarPageData'

export function AvatarPage() {
  return (
    <GalleryLayout
      title="Avatar"
      description="Represent a person or team with a profile photo, initials, or a generic icon."
      source={avatarSource}
      sourceLabel="WinUI Person picture"
      example={avatarExample}
    >
      <GallerySamples title="Content and fallbacks" samples={avatarContentSamples} renderSample={({ label: _label, ...avatar }) => <Avatar {...avatar} size="large" />} />
      <GallerySamples title="Sizes" samples={avatarSizes} renderSample={({ size }) => <Avatar name="Jordan Lee" size={size} />} />
      <GallerySamples title="Shapes" samples={avatarShapes} renderSample={({ shape }) => <Avatar name="Design team" initials="UX" shape={shape} />} />
    </GalleryLayout>
  )
}
