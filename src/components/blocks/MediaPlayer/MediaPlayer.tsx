import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { useEffect, useRef, useState, useSyncExternalStore, type SyntheticEvent } from 'react'
import { FullScreenExitIcon } from '@/components/icons/FullScreenExitIcon'
import { FullScreenIcon } from '@/components/icons/FullScreenIcon'
import { MusicNoteIcon } from '@/components/icons/MusicNoteIcon'
import { PauseIcon } from '@/components/icons/PauseIcon'
import { PlayIcon } from '@/components/icons/PlayIcon'
import { RepeatIcon } from '@/components/icons/RepeatIcon'
import { SeekBackIcon } from '@/components/icons/SeekBackIcon'
import { SeekForwardIcon } from '@/components/icons/SeekForwardIcon'
import { VolumeIcon } from '@/components/icons/VolumeIcon'
import { VolumeMuteIcon } from '@/components/icons/VolumeMuteIcon'
import { Button } from '@/components/primitives/Button'
import { Slider } from '@/components/primitives/Slider'

type MediaPlayerProps = {
  src?: string
  title: string
  className?: string
}

export type AudioPlayerProps = MediaPlayerProps & {
  artist?: string
  artwork?: string
}

export type VideoPlayerProps = MediaPlayerProps & {
  poster?: string
}

type PlayerProps =
  | (AudioPlayerProps & { kind: 'audio' })
  | (VideoPlayerProps & { kind: 'video' })

const playerStyles = cva(
  'group/player @container min-w-0 overflow-clip rounded-lg border border-CardStrokeColorDefault bg-SolidBackgroundFillColorBase text-TextFillColorPrimary',
  {
    variants: {
      kind: {
        audio: '',
        video: '[&:fullscreen]:grid [&:fullscreen]:grid-rows-[minmax(0,1fr)_auto] [&:fullscreen]:rounded-none [&:fullscreen]:border-0',
      },
    },
  },
)

const iconButtonClass = '[&>[data-slot=button-icon]]:size-5'
const skipInterval = 10

function subscribeToFullscreen(onChange: () => void) {
  document.addEventListener('fullscreenchange', onChange)
  return () => document.removeEventListener('fullscreenchange', onChange)
}

function formatTime(seconds: number) {
  const total = Math.floor(seconds)
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor(total / 60) % 60
  const remaining = String(total % 60).padStart(2, '0')

  return hours > 0
    ? `${hours}:${String(minutes).padStart(2, '0')}:${remaining}`
    : `${minutes}:${remaining}`
}

export function AudioPlayer(props: AudioPlayerProps) {
  return <MediaPlayer key={props.src} {...props} kind="audio" />
}

export function VideoPlayer(props: VideoPlayerProps) {
  return <MediaPlayer key={props.src} {...props} kind="video" />
}

function MediaPlayer(props: PlayerProps) {
  const { kind, src, title, className } = props
  const playerRef = useRef<HTMLElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const mediaRef = kind === 'audio' ? audioRef : videoRef
  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState(1)
  const [muted, setMuted] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [repeat, setRepeat] = useState(false)
  const fullscreenStatus = useSyncExternalStore(
    subscribeToFullscreen,
    () => {
      if (kind !== 'video' || !document.fullscreenEnabled) return 'unavailable'
      return playerRef.current === document.fullscreenElement && document.fullscreenElement !== null ? 'active' : 'available'
    },
    () => 'unavailable',
  )
  const fullscreen = fullscreenStatus === 'active'
  const canFullscreen = fullscreenStatus !== 'unavailable'
  const [loadFailed, setLoadFailed] = useState(false)
  const [actionError, setActionError] = useState('')

  const canPlay = Boolean(src) && !loadFailed
  const canSeek = canPlay && duration > 0
  const isSilent = muted || volume === 0

  useEffect(() => {
    const media = mediaRef.current
    if (!media) return

    const syncTimeline = () => {
      setDuration(Number.isFinite(media.duration) ? media.duration : 0)
      setCurrentTime(media.currentTime)
    }

    media.addEventListener('durationchange', syncTimeline)
    media.addEventListener('loadedmetadata', syncTimeline)
    syncTimeline()
    setLoadFailed(Boolean(media.error))

    return () => {
      media.removeEventListener('durationchange', syncTimeline)
      media.removeEventListener('loadedmetadata', syncTimeline)
    }
  }, [mediaRef])

  async function togglePlayback() {
    const media = mediaRef.current
    if (!media || !canPlay) return

    setActionError('')
    if (!media.paused) {
      media.pause()
      return
    }

    try {
      await media.play()
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) {
        setActionError('Playback could not start. Try playing the file again.')
      }
    }
  }

  function seek(time: number) {
    const media = mediaRef.current
    if (!media || !canSeek) return

    media.currentTime = Math.max(0, Math.min(time, duration))
    setCurrentTime(media.currentTime)
  }

  function skip(offset: number) {
    if (mediaRef.current) seek(mediaRef.current.currentTime + offset)
  }

  function changeVolume(value: number) {
    const media = mediaRef.current
    if (!media) return

    media.volume = value / 100
    media.muted = false
  }

  function toggleMute() {
    const media = mediaRef.current
    if (!media) return

    if (media.volume === 0) media.volume = 1
    media.muted = !isSilent
  }

  async function toggleFullscreen() {
    const player = playerRef.current
    if (!player) return

    setActionError('')
    try {
      if (document.fullscreenElement === player) {
        await document.exitFullscreen()
      } else {
        await player.requestFullscreen()
      }
    } catch {
      setActionError('Full screen is unavailable.')
    }
  }

  const mediaEvents = {
    onTimeUpdate: ({ currentTarget }: SyntheticEvent<HTMLMediaElement>) => setCurrentTime(currentTarget.currentTime),
    onVolumeChange: ({ currentTarget }: SyntheticEvent<HTMLMediaElement>) => {
      setVolume(currentTarget.volume)
      setMuted(currentTarget.muted)
    },
    onPlay: () => setPlaying(true),
    onPause: () => setPlaying(false),
    onEnded: () => setPlaying(false),
    onError: () => {
      setLoadFailed(true)
      setPlaying(false)
    },
  }

  const playLabel = playing ? 'Pause' : 'Play'
  const volumeLabel = isSilent ? 'Unmute' : 'Mute'
  const fullscreenLabel = fullscreen ? 'Exit full screen' : 'Full screen'
  const error = loadFailed ? 'This file could not be played. Try a supported media format.' : actionError

  return (
    <section ref={playerRef} aria-label={`${title} — ${kind} player`} className={cn(playerStyles({ kind }), className)}>
      {kind === 'audio' ? (
        <div className="flex items-center gap-4 px-4 py-4 @sm:px-5">
          <div className="grid size-16 shrink-0 place-items-center overflow-clip rounded-sm bg-ControlAltFillColorTertiary text-AccentTextFillColorPrimary @sm:size-20">
            {props.artwork ? <img src={props.artwork} alt="" className="size-full object-cover" /> : <MusicNoteIcon className="size-8" />}
          </div>
          <div className="min-w-0 wrap-anywhere">
            <p className="typography-subtitle">{title}</p>
            {props.artist && <p className="typography-body text-TextFillColorSecondary">{props.artist}</p>}
          </div>
          <audio
            ref={audioRef}
            src={src || undefined}
            loop={repeat}
            preload="metadata"
            {...mediaEvents}
          />
        </div>
      ) : (
        <div className="relative grid aspect-video min-h-0 place-items-center bg-black group-[:fullscreen]/player:aspect-auto">
          <video
            ref={videoRef}
            src={src || undefined}
            poster={props.poster}
            preload="metadata"
            playsInline
            className="absolute inset-0 size-full object-contain"
            {...mediaEvents}
          />
          {!src && <p className="relative rounded-sm bg-SolidBackgroundFillColorBase px-3 py-2 typography-body">No video selected</p>}
        </div>
      )}

      <div className="border-t border-CardStrokeColorDefault bg-ControlAltFillColorSecondary px-3 pt-1 pb-3 @sm:px-5">
        <div className="flex items-center gap-1 typography-caption text-TextFillColorSecondary tabular-nums">
          <span aria-hidden="true">{formatTime(currentTime)}</span>
          <Slider
            size="small"
            aria-label="Playback position"
            className="flex-1"
            value={canSeek ? Math.min(currentTime, duration) : 0}
            max={canSeek ? duration : 1}
            largeStep={skipInterval}
            disabled={!canSeek}
            getAriaValueText={(_, value) => `${formatTime(value)} of ${formatTime(duration)}`}
            onValueChange={seek}
          />
          <span aria-hidden="true">{duration > 0 ? formatTime(duration) : '−:−−'}</span>
        </div>

        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-y-2 @min-[25rem]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
          <div className="col-span-2 flex items-center justify-center gap-1 @min-[25rem]:col-span-1 @min-[25rem]:col-start-2 @min-[25rem]:row-start-1 @sm:gap-2">
            <Button variant="subtle" disabled={!canSeek} icon={<SeekBackIcon />} aria-label="Back 10 seconds" title="Back 10 seconds" className={iconButtonClass} onClick={() => skip(-skipInterval)} />
            <Button variant="accent" size="large" disabled={!canPlay} icon={playing ? <PauseIcon /> : <PlayIcon />} aria-label={playLabel} title={playLabel} className={cn('rounded-full', iconButtonClass)} onClick={togglePlayback} />
            <Button variant="subtle" disabled={!canSeek} icon={<SeekForwardIcon />} aria-label="Forward 10 seconds" title="Forward 10 seconds" className={iconButtonClass} onClick={() => skip(skipInterval)} />
          </div>

          <div className="col-start-1 min-w-0 @min-[25rem]:row-start-1">
            {kind === 'audio' ? (
              <Button
                variant="subtle"
                disabled={!canPlay}
                icon={<RepeatIcon />}
                aria-label="Repeat"
                aria-pressed={repeat}
                title="Repeat"
                onClick={() => setRepeat(!repeat)}
                className={cn(iconButtonClass, 'aria-pressed:[--button-text:var(--color-AccentTextFillColorPrimary)] aria-pressed:[--button-fill:var(--color-SubtleFillColorSecondary)]')}
              />
            ) : (
              <p className="truncate pr-2 typography-body-strong">{title}</p>
            )}
          </div>

          <div className="col-start-2 flex min-w-0 items-center justify-end @min-[25rem]:col-start-3 @min-[25rem]:row-start-1">
            <Button variant="subtle" disabled={!canPlay} icon={isSilent ? <VolumeMuteIcon /> : <VolumeIcon />} aria-label={volumeLabel} title={volumeLabel} className={iconButtonClass} onClick={toggleMute} />
            <Slider size="small" aria-label="Volume" value={muted ? 0 : Math.round(volume * 100)} disabled={!canPlay} getAriaValueText={(_, value) => `${value}%`} onValueChange={changeVolume} className="w-16 shrink @sm:w-20" />
            {canFullscreen && (
              <Button variant="subtle" disabled={!canPlay} icon={fullscreen ? <FullScreenExitIcon /> : <FullScreenIcon />} aria-label={fullscreenLabel} title={fullscreenLabel} className={iconButtonClass} onClick={toggleFullscreen} />
            )}
          </div>
        </div>

        {error && <p role="alert" className="mt-2 typography-body text-TextFillColorSecondary">{error}</p>}
      </div>
    </section>
  )
}
