import artwork from '@/assets/media/alpine-still.webp'
import track from '@/assets/media/blue-hour.mp3'
import type { AudioPlayerProps } from '@/components/blocks/MediaPlayer'

export const audioPlayerPage = {
  title: 'AudioPlayer',
  description: 'Play a track with album artwork, a timeline, and controls for volume and repeat.',
  source: 'https://github.com/microsoft/WinUI-Gallery/tree/main/WinUIGallery/Samples/MediaPlayerElement',
  sample: {
    src: track,
    title: 'Blue Hour',
    artist: 'Ambient piano',
    artwork,
  } satisfies AudioPlayerProps,
  example: `import { AudioPlayer } from '@/components/blocks/MediaPlayer'
import artwork from '@/assets/media/alpine-still.webp'
import track from '@/assets/media/blue-hour.mp3'

<AudioPlayer
  src={track}
  title="Blue Hour"
  artist="Ambient piano"
  artwork={artwork}
/>`,
}
