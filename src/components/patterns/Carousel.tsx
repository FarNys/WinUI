import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { AnimatePresence, motion, useInView, useIsPresent, useReducedMotion, type Variants } from 'motion/react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { ChevronDownIcon } from '@/components/icons/ChevronDownIcon'
import { PauseIcon } from '@/components/icons/PauseIcon'
import { PlayIcon } from '@/components/icons/PlayIcon'
import { Button } from '@/components/primitives/Button'

const viewportStyles = cva('relative grid w-full touch-pan-y overflow-clip bg-SolidBackgroundFillColorSecondary', {
  variants: {
    variant: {
      hero: 'aspect-video',
      fade: 'aspect-video',
      filmstrip: 'aspect-video',
      cards: '',
    },
  },
})

const slideMotion = {
  enter: (offset: number) => ({ opacity: 0, x: `${offset}%`, scale: offset ? 1.04 : 1, zIndex: 1 }),
  active: { opacity: 1, x: '0%', scale: 1, zIndex: 1 },
  exit: (offset: number) => ({ opacity: 0, x: `${offset / -2}%`, scale: 1, zIndex: 0 }),
} satisfies Variants

export type CarouselSlide = {
  id: string
  title: string
} & ({ src: string; alt: string } | { content: ReactNode })

export type CarouselProps = {
  label: string
  slides: readonly CarouselSlide[]
  autoPlay?: boolean
  intervalMs?: number
  className?: string
  variant?: NonNullable<VariantProps<typeof viewportStyles>['variant']>
}

function SlideBody({ slide, offset, reduceMotion, position }: {
  slide: CarouselSlide
  offset: number
  reduceMotion: boolean
  position: string
}) {
  const isPresent = useIsPresent()

  return (
    <motion.div
      role="group"
      aria-roledescription="slide"
      aria-label={`${position}: ${slide.title}`}
      aria-hidden={!isPresent || undefined}
      inert={!isPresent}
      className="relative col-start-1 row-start-1 min-w-0"
      custom={offset}
      variants={slideMotion}
      initial="enter"
      animate="active"
      exit="exit"
      transition={{ type: 'tween', duration: reduceMotion ? 0 : 0.333, ease: [0, 0, 0, 1] }}
    >
      {'content' in slide ? slide.content : (
        <img src={slide.src} alt={slide.alt} draggable={false} className="pointer-events-none absolute inset-0 size-full select-none object-cover" />
      )}
    </motion.div>
  )
}

export function Carousel({
  label,
  slides,
  autoPlay = false,
  intervalMs = 5000,
  className,
  variant = 'hero',
}: CarouselProps) {
  const viewport = useRef<HTMLDivElement>(null)
  const inView = useInView(viewport, { amount: 0.25 })
  const reduceMotion = useReducedMotion() ?? false
  const [{ index, direction }, setSelection] = useState({ index: 0, direction: 1 })
  const [playback, setPlayback] = useState<boolean | null>(null)
  const [hovered, setHovered] = useState(false)
  const count = slides.length
  const activeIndex = Math.min(index, count - 1)
  const current = slides[activeIndex]
  const canNavigate = count > 1
  const playing = canNavigate && (playback ?? (autoPlay && !reduceMotion))
  const rotating = playing && inView && !hovered
  const offset = variant === 'hero' && !reduceMotion ? direction * 16 : 0

  useEffect(() => {
    if (!rotating) return

    let timer: number | undefined
    function schedule() {
      window.clearTimeout(timer)
      if (document.hidden) return

      timer = window.setTimeout(() => {
        setSelection({ index: (activeIndex + 1) % count, direction: 1 })
      }, intervalMs)
    }

    schedule()
    document.addEventListener('visibilitychange', schedule)
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', schedule)
    }
  }, [activeIndex, count, intervalMs, rotating])

  function select(index: number, direction: number) {
    setPlayback(false)
    setSelection({ index, direction })
  }

  function step(direction: number) {
    select((activeIndex + direction + count) % count, direction)
  }

  if (!current) return null

  return (
    <section
      aria-label={label}
      aria-roledescription="carousel"
      className={cn('@container min-w-0 overflow-clip rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault', className)}
      onPointerEnter={(event) => {
        if (event.pointerType === 'mouse') setHovered(true)
      }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={(event) => {
        if (event.target.matches(':focus-visible')) setPlayback(false)
      }}
      onKeyDown={(event) => {
        if (!canNavigate || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          const right = getComputedStyle(event.currentTarget).direction === 'rtl' ? -1 : 1
          step(event.key === 'ArrowRight' ? right : -right)
        }
      }}
    >
      <div className={cn(variant === 'hero' && '@min-[42rem]:grid @min-[42rem]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]')}>
        <motion.div
          ref={viewport}
          className={viewportStyles({ variant })}
          onPanEnd={canNavigate ? (event, { offset: { x, y } }) => {
            if (event.pointerType === 'mouse' || Math.abs(x) < 40 || Math.abs(x) <= Math.abs(y)) return
            const right = viewport.current && getComputedStyle(viewport.current).direction === 'rtl' ? -1 : 1
            step(x < 0 ? right : -right)
          } : undefined}
        >
          <AnimatePresence initial={false} custom={offset}>
            <SlideBody key={current.id} slide={current} offset={offset} reduceMotion={reduceMotion} position={`${activeIndex + 1} of ${count}`} />
          </AnimatePresence>
        </motion.div>

        <div className={cn(
          'space-y-2 border-t border-DividerStrokeColorDefault p-3 sm:px-4',
          variant === 'hero' && '@min-[42rem]:flex @min-[42rem]:flex-col @min-[42rem]:justify-center @min-[42rem]:border-s @min-[42rem]:border-t-0 @min-[42rem]:p-6',
        )}>
          <div className={cn(
            'flex flex-wrap items-center justify-between gap-x-4 gap-y-2',
            variant === 'hero' && '@min-[42rem]:flex-col @min-[42rem]:items-start @min-[42rem]:gap-y-4',
          )}>
            <div className="min-w-0" aria-live={playing ? 'off' : 'polite'} aria-atomic="true">
              <p className={cn('wrap-anywhere', variant === 'hero' ? 'typography-subtitle @min-[42rem]:typography-title' : 'typography-body-strong')}>{current.title}</p>
              {canNavigate && (
                <p className="typography-caption tabular-nums text-TextFillColorSecondary">{activeIndex + 1} of {count}</p>
              )}
            </div>
            {canNavigate && (
              <div className="flex shrink-0 items-center gap-1" role="group" aria-label="Playback and navigation">
                <Button
                  aria-label={playing ? 'Pause autoplay' : 'Start autoplay'}
                  title={playing ? 'Pause autoplay' : 'Start autoplay'}
                  variant="subtle"
                  icon={playing ? <PauseIcon /> : <PlayIcon />}
                  onClick={() => setPlayback(!playing)}
                />
                <Button aria-label="Previous slide" title="Previous slide" icon={<ChevronDownIcon className="rotate-90 rtl:-rotate-90" />} onClick={() => step(-1)} />
                <Button aria-label="Next slide" title="Next slide" icon={<ChevronDownIcon className="-rotate-90 rtl:rotate-90" />} onClick={() => step(1)} />
              </div>
            )}
          </div>
          {canNavigate && (
            <div role="group" aria-label="Choose a slide" className={cn('flex flex-wrap items-center', variant === 'filmstrip' && 'gap-2')}>
              {slides.map((slide, slideIndex) => {
                const isCurrent = slideIndex === activeIndex
                return (
                  <Button
                    key={slide.id}
                    variant="subtle"
                    aria-label={`Show slide ${slideIndex + 1}: ${slide.title}`}
                    aria-current={isCurrent || undefined}
                    onClick={() => select(slideIndex, slideIndex < activeIndex ? -1 : 1)}
                    className={variant === 'filmstrip'
                      ? 'h-10 w-16 p-0.5 aria-current:border-AccentFillColorDefault forced-colors:aria-current:border-SystemColorHighlightColor'
                      : 'size-8 p-0'}
                  >
                    {variant === 'filmstrip' && 'src' in slide ? (
                      <img src={slide.src} alt="" draggable={false} loading="lazy" className="size-full rounded-xs object-cover" />
                    ) : (
                      <span aria-hidden="true" className={cn(
                        'h-1.5 rounded-full transition-[width,background-color] duration-166 motion-reduce:transition-none forced-colors:[forced-color-adjust:none]',
                        isCurrent ? 'w-5 bg-AccentFillColorDefault forced-colors:bg-SystemColorHighlightColor' : 'w-1.5 bg-ControlStrongFillColorDefault forced-colors:bg-SystemColorButtonTextColor',
                      )} />
                    )}
                  </Button>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
