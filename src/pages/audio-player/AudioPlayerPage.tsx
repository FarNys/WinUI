import { AudioPlayer } from '@/components/blocks/MediaPlayer'
import { GalleryLayout } from '@/pages/GalleryLayout'
import { MediaFileExample } from '@/pages/MediaFileExample'
import { audioPlayerPage } from './audioPlayerPageData'

export function AudioPlayerPage() {
  return (
    <GalleryLayout {...audioPlayerPage}>
      <MediaFileExample kind="audio">
        {(file) => <AudioPlayer {...(file ?? audioPlayerPage.sample)} />}
      </MediaFileExample>
    </GalleryLayout>
  )
}
