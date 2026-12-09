import { MusicPlayer } from '@/components/patterns/MusicPlayer'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { musicPlayerDemos, musicPlayerExample, musicPlayerSources } from './musicPlayerPageData'

export function MusicPlayerPage() {
  return (
    <div className="space-y-8">
      <GalleryHeader
        title="MusicPlayer"
        description="Keep music controls close at hand with a mini player, an artwork view, or a selectable playback queue."
        sources={musicPlayerSources}
      />
      <div
        className="@container max-w-3xl space-y-6"
        onPlayCapture={({ currentTarget, target }) => {
          for (const audio of currentTarget.querySelectorAll('audio')) {
            if (audio !== target && !audio.paused) audio.pause()
          }
        }}
      >
        <div className="grid items-start gap-6 @min-[38rem]:grid-cols-[minmax(0,4fr)_minmax(0,5fr)]">
          {musicPlayerDemos.map(({ id, title, variant, tracks }) => (
            <section key={id} aria-labelledby={`${id}-demo`} className={variant === 'mini' ? 'min-w-0 space-y-3 @min-[38rem]:col-span-2' : 'min-w-0 space-y-3'}>
              <h2 id={`${id}-demo`} className="typography-subtitle">{title}</h2>
              <MusicPlayer label={title} variant={variant} tracks={tracks} className={variant === 'artwork' ? 'max-w-sm' : undefined} />
            </section>
          ))}
        </div>
        <GalleryExample>{musicPlayerExample}</GalleryExample>
      </div>
    </div>
  )
}
