import poster from '@/assets/media/alpine-still.webp'
import clip from '@/assets/media/alpine-still.mp4'
import type { VideoPlayerProps } from '@/components/blocks/MediaPlayer'

export const videoPlayerPage = {
  title: 'VideoPlayer',
  description: 'Play a video inline or full screen, with a poster and familiar playback controls.',
  source: 'https://github.com/microsoft/WinUI-Gallery/tree/main/WinUIGallery/Samples/MediaPlayerElement',
  sample: {
    src: clip,
    title: 'Alpine Still',
    poster,
  } satisfies VideoPlayerProps,
  example: `import { VideoPlayer } from '@/components/blocks/MediaPlayer'
import poster from '@/assets/media/alpine-still.webp'
import clip from '@/assets/media/alpine-still.mp4'

<VideoPlayer src={clip} title="Alpine Still" poster={poster} />`,
}
