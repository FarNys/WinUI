import { VideoPlayer } from '@/components/blocks/MediaPlayer'
import { GalleryLayout } from '@/pages/GalleryLayout'
import { MediaFileExample } from '@/pages/MediaFileExample'
import { videoPlayerPage } from './videoPlayerPageData'

export function VideoPlayerPage() {
  return (
    <GalleryLayout {...videoPlayerPage}>
      <MediaFileExample kind="video">
        {(file) => <VideoPlayer {...(file ?? videoPlayerPage.sample)} />}
      </MediaFileExample>
    </GalleryLayout>
  )
}
