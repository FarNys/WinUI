import alpineArtwork from '@/assets/media/alpine-still.webp'
import blueHour from '@/assets/media/blue-hour.mp3'
import desertArtwork from '@/assets/media/desert-light.webp'
import duneLines from '@/assets/media/dune-lines.mp3'
import firstLight from '@/assets/media/first-light.mp3'
import lastGlow from '@/assets/media/last-glow.mp3'
import type { MusicTrack } from '@/components/patterns/MusicPlayer'

const blueHourTrack = {
  id: 'blue-hour',
  title: 'Blue Hour',
  artist: 'Ambient piano',
  src: blueHour,
  artwork: alpineArtwork,
} satisfies MusicTrack

const desertTracks = [
  { id: 'first-light', title: 'First Light', artist: 'Desert Light', src: firstLight, artwork: desertArtwork },
  { id: 'dune-lines', title: 'Dune Lines', artist: 'Desert Light', src: duneLines, artwork: desertArtwork },
  { id: 'last-glow', title: 'Last Glow', artist: 'Desert Light', src: lastGlow, artwork: desertArtwork },
] as const satisfies readonly MusicTrack[]

export const musicPlayerDemos = [
  { id: 'mini', title: 'Mini player', variant: 'mini', tracks: [blueHourTrack, ...desertTracks] },
  { id: 'now-playing', title: 'Now playing', variant: 'artwork', tracks: desertTracks },
  { id: 'playlist', title: 'Playlist', variant: 'playlist', tracks: [...desertTracks, blueHourTrack] },
] as const

export const musicPlayerSources = [
  { label: 'Windows media playback guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/media-playback' },
  { label: 'WinUI Gallery MediaPlayerElement', href: 'https://github.com/microsoft/WinUI-Gallery/tree/main/WinUIGallery/Samples/MediaPlayerElement' },
] as const

export const musicPlayerExample = `import { MusicPlayer, type MusicTrack } from '@/components/patterns/MusicPlayer'
import artwork from '@/assets/media/desert-light.webp'
import firstLight from '@/assets/media/first-light.mp3'
import duneLines from '@/assets/media/dune-lines.mp3'

const tracks = [
  { id: 'first-light', title: 'First Light', artist: 'Desert Light', src: firstLight, artwork },
  { id: 'dune-lines', title: 'Dune Lines', artist: 'Desert Light', src: duneLines, artwork },
] as const satisfies readonly MusicTrack[]

export function MusicPlayerExamples() {
  return (
    <>
      <MusicPlayer label="Mini player" variant="mini" tracks={tracks} />
      <MusicPlayer label="Now playing" variant="artwork" tracks={tracks} />
      <MusicPlayer label="Playlist" variant="playlist" tracks={tracks} />
    </>
  )
}`
