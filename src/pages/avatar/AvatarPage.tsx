import { Avatar } from '@/components/primitives/Avatar'
import { ButtonGalleryLayout, ButtonGallerySamples } from '@/pages/button/ButtonGalleryLayout'
import { avatarContentSamples, avatarExample, avatarShapes, avatarSizes, avatarSource } from './avatarPageData'

export function AvatarPage() {
  return (
    <ButtonGalleryLayout
      title="Avatar"
      description="Represent a person or team with a profile photo, initials, or a generic icon."
      source={avatarSource}
      sourceLabel="WinUI Person picture"
      example={avatarExample}
    >
      <ButtonGallerySamples title="Content and fallbacks" samples={avatarContentSamples} renderSample={({ label: _label, ...avatar }) => <Avatar {...avatar} size="large" />} />
      <ButtonGallerySamples title="Sizes" samples={avatarSizes} renderSample={({ size }) => <Avatar name="Jordan Lee" size={size} />} />
      <ButtonGallerySamples title="Shapes" samples={avatarShapes} renderSample={({ shape }) => <Avatar name="Design team" initials="UX" shape={shape} />} />
    </ButtonGalleryLayout>
  )
}
