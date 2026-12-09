import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type SyntheticEvent } from 'react'
import { MusicNoteIcon } from '@/components/icons/MusicNoteIcon'
import { PauseIcon } from '@/components/icons/PauseIcon'
import { PlayIcon } from '@/components/icons/PlayIcon'
import { RepeatIcon } from '@/components/icons/RepeatIcon'
import { SkipTrackIcon } from '@/components/icons/SkipTrackIcon'
import { VolumeIcon } from '@/components/icons/VolumeIcon'
import { VolumeMuteIcon } from '@/components/icons/VolumeMuteIcon'
import { Button } from '@/components/primitives/Button'
import { ScrollView } from '@/components/primitives/ScrollView'
import { Slider } from '@/components/primitives/Slider'

export type MusicTrack = {
  id: string
  src: string
  title: string
  artist: string
  artwork?: string
}

type MusicPlayerProps = {
  tracks: readonly [MusicTrack, ...MusicTrack[]]
  label: string
  variant?: 'mini' | 'artwork' | 'playlist'
  className?: string
}

const coverStyles = cva(
  'grid shrink-0 place-items-center overflow-clip border border-CardStrokeColorDefault bg-ControlAltFillColorTertiary text-AccentTextFillColorPrimary',
  {
    variants: {
      variant: {
        mini: 'size-12 rounded-md',
        artwork: 'aspect-square w-full rounded-lg',
        playlist: 'size-16 rounded-lg',
      },
    },
  },
)

const iconClass = '[&>[data-slot=button-icon]]:size-5'

function formatTime(seconds: number) {
  const total = Math.floor(seconds)
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')}`
}

export function MusicPlayer({ tracks, label, variant = 'artwork', className }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const queueRef = useRef<HTMLDivElement>(null)
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [repeat, setRepeat] = useState(false)
  const [volume, setVolume] = useState(100)
  const [muted, setMuted] = useState(false)
  const [error, setError] = useState('')
  const reduceMotion = useReducedMotion()
  const index = Math.min(selectedIndex, tracks.length - 1)
  const track = tracks[index]
  const hasNext = index < tracks.length - 1
  const isMini = variant === 'mini'
  const isSilent = muted || volume === 0

  useEffect(() => {
    const audio = audioRef.current
    return () => audio?.pause()
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (audio && audio.getAttribute('src') !== track.src) audio.src = track.src
  }, [track.src])

  useEffect(() => {
    const queue = queueRef.current
    const current = queue?.querySelector('[aria-current="true"]')
    if (!queue || !current) return

    const viewport = queue.getBoundingClientRect()
    const row = current.getBoundingClientRect()
    if (row.top < viewport.top) queue.scrollTop += row.top - viewport.top - 4
    else if (row.bottom > viewport.bottom) queue.scrollTop += row.bottom - viewport.bottom + 4
  }, [index, variant])

  function startPlayback(audio: HTMLAudioElement) {
    setError('')
    if (audio.error) audio.load()
    const source = audio.src
    void audio.play().catch((reason: unknown) => {
      if (audio.src === source && !(reason instanceof DOMException && reason.name === 'AbortError')) {
        setError('Playback could not start. Try playing this track again.')
      }
    })
  }

  function togglePlayback() {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) startPlayback(audio)
    else audio.pause()
  }

  function selectTrack(nextIndex: number, startPlaying: boolean) {
    const audio = audioRef.current
    const next = tracks[nextIndex]
    if (!audio || !next) return

    setSelectedIndex(nextIndex)
    setTime(0)
    setDuration(0)
    setError('')
    // Set the source before playing so a queue click can start playback in the same gesture.
    audio.src = next.src
    if (startPlaying) startPlayback(audio)
  }

  function seek(value: number) {
    const audio = audioRef.current
    if (!audio || !Number.isFinite(audio.duration)) return
    audio.currentTime = Math.min(value, audio.duration)
    setTime(audio.currentTime)
  }

  function previousTrack() {
    const audio = audioRef.current
    if (!audio) return
    if (index === 0 || audio.currentTime > 3) seek(0)
    else selectTrack(index - 1, !audio.paused)
  }

  function syncTimeline({ currentTarget }: SyntheticEvent<HTMLAudioElement>) {
    setTime(currentTarget.currentTime)
    setDuration(Number.isFinite(currentTarget.duration) ? currentTarget.duration : 0)
  }

  function syncPlaying({ currentTarget }: SyntheticEvent<HTMLAudioElement>) {
    setPlaying(!currentTarget.paused && !currentTarget.ended)
  }

  const artwork = (
    <div className={coverStyles({ variant })}>
      {track.artwork ? <img src={track.artwork} alt="" className="size-full object-cover" /> : <MusicNoteIcon className={variant === 'artwork' ? 'size-16' : 'size-6'} />}
    </div>
  )

  const transport = (
    <div role="group" aria-label="Playback controls" className="flex shrink-0 items-center justify-center gap-1 @sm:gap-2">
      <Button variant="subtle" className={iconClass} icon={<SkipTrackIcon direction="previous" />} aria-label="Previous track" title="Previous track" onClick={previousTrack} />
      <Button
        variant="accent"
        size={isMini ? 'medium' : 'large'}
        className={cn('rounded-full', iconClass)}
        icon={playing ? <PauseIcon /> : <PlayIcon />}
        aria-label={playing ? 'Pause' : 'Play'}
        title={playing ? 'Pause' : 'Play'}
        onClick={togglePlayback}
      />
      <Button variant="subtle" className={iconClass} icon={<SkipTrackIcon direction="next" />} aria-label="Next track" title="Next track" disabled={!hasNext} onClick={() => selectTrack(index + 1, audioRef.current?.paused === false)} />
    </div>
  )

  return (
    <div role="group" aria-label={label} className={cn('@container min-w-0 rounded-xl border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault shadow-sm', className)}>
      <audio
        ref={audioRef}
        preload="metadata"
        loop={!isMini && repeat}
        onPlay={syncPlaying}
        onPause={syncPlaying}
        onTimeUpdate={({ currentTarget }) => setTime(currentTarget.currentTime)}
        onDurationChange={syncTimeline}
        onLoadedMetadata={syncTimeline}
        onLoadStart={() => setError('')}
        onEnded={(event) => {
          syncPlaying(event)
          if (hasNext) selectTrack(index + 1, true)
        }}
        onVolumeChange={({ currentTarget }) => {
          setVolume(Math.round(currentTarget.volume * 100))
          setMuted(currentTarget.muted)
        }}
        onError={() => {
          setPlaying(false)
          setError('This track is unavailable.')
        }}
      />
      <div className="space-y-3 p-3 @xs:p-4">
        <div className={cn('flex min-w-0 gap-3', variant === 'artwork' ? 'flex-col' : 'flex-wrap items-center @xs:flex-nowrap')}>
          {artwork}
          <div aria-live="polite" aria-atomic="true" className="min-w-0 flex-1 wrap-anywhere">
            <motion.div key={track.id} initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduceMotion ? 0 : 0.083, ease: 'linear' }}>
              <p className={variant === 'artwork' ? 'typography-subtitle' : 'typography-body-strong'}>{track.title}</p>
              <p className="typography-body text-TextFillColorSecondary">{track.artist}</p>
            </motion.div>
          </div>
          {isMini && transport}
        </div>
        <div className="flex items-center gap-1 typography-caption text-TextFillColorSecondary tabular-nums">
          <span aria-hidden="true">{formatTime(time)}</span>
          <Slider
            size="small"
            className="flex-1"
            aria-label="Playback position"
            getAriaValueText={(_, value) => `${formatTime(value)} of ${formatTime(duration)}`}
            max={duration || 1}
            step={0.1}
            largeStep={5}
            value={Math.min(time, duration)}
            disabled={duration === 0}
            onValueChange={seek}
          />
          <span aria-hidden="true">{duration ? formatTime(duration) : '−:−−'}</span>
        </div>
        {!isMini && (
          <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-1">
            <Button
              variant="subtle"
              icon={<RepeatIcon />}
              aria-label="Repeat track"
              title="Repeat track"
              aria-pressed={repeat}
              onClick={() => setRepeat(value => !value)}
              className={cn(iconClass, 'aria-pressed:[--button-fill:var(--color-SubtleFillColorSecondary)] aria-pressed:[--button-text:var(--color-AccentTextFillColorPrimary)]')}
            />
            {transport}
            <div className="flex items-center">
              <Button
                variant="subtle"
                className={iconClass}
                icon={isSilent ? <VolumeMuteIcon /> : <VolumeIcon />}
                aria-label={isSilent ? 'Unmute' : 'Mute'}
                title={isSilent ? 'Unmute' : 'Mute'}
                onClick={() => {
                  const audio = audioRef.current
                  if (!audio) return
                  if (audio.volume === 0) audio.volume = 1
                  audio.muted = !isSilent
                }}
              />
              <Slider
                size="small"
                className="w-12 @sm:w-16 @lg:w-20"
                aria-label="Volume"
                getAriaValueText={(_, value) => `${value}%`}
                value={isSilent ? 0 : volume}
                onValueChange={value => {
                  const audio = audioRef.current
                  if (!audio) return
                  audio.volume = value / 100
                  audio.muted = false
                }}
              />
            </div>
          </div>
        )}
        {error && <p role="alert" className="typography-body text-TextFillColorSecondary">{error}</p>}
      </div>
      {variant === 'playlist' && (
        <div className="border-t border-DividerStrokeColorDefault px-3 pt-3 pb-2 @xs:px-4">
          <div className="mb-2 flex items-baseline justify-between gap-2">
            <p className="typography-body-strong">Playback queue</p>
            <p className="typography-caption text-TextFillColorSecondary">{tracks.length} {tracks.length === 1 ? 'track' : 'tracks'}</p>
          </div>
          <ScrollView ref={queueRef} orientation="vertical" aria-label="Playback queue" className="max-h-44" contentClassName="pr-3">
            <ol className="space-y-1 px-1 pb-1">
              {tracks.map((item, position) => {
                const active = position === index
                const action = active && playing ? 'Pause' : 'Play'
                return (
                  <li key={item.id}>
                    <Button
                      aria-current={active || undefined}
                      aria-label={`${action} ${item.title} by ${item.artist}`}
                      variant="subtle"
                      onClick={() => active ? togglePlayback() : selectTrack(position, true)}
                      className="h-auto min-h-control-large w-full justify-start gap-3 px-2 py-1 text-start aria-current:[--button-fill:var(--color-SubtleFillColorSecondary)]"
                    >
                      <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center typography-caption text-TextFillColorSecondary tabular-nums">
                        {active ? <MusicNoteIcon filled className="size-4 text-AccentTextFillColorPrimary" /> : position + 1}
                      </span>
                      <span className="min-w-0">
                        <span className="block typography-body-strong wrap-anywhere">{item.title}</span>
                        <span className="block typography-caption wrap-anywhere text-TextFillColorSecondary">{item.artist}</span>
                      </span>
                    </Button>
                  </li>
                )
              })}
            </ol>
          </ScrollView>
        </div>
      )}
    </div>
  )
}
