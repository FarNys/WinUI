import alpineCover from '@/assets/media/alpine-still.webp'
import { CalendarIcon } from '@/components/icons/CalendarIcon'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { FolderIcon } from '@/components/icons/FolderIcon'
import { PersonIcon } from '@/components/icons/PersonIcon'
import type { CarouselProps, CarouselSlide } from '@/components/patterns/Carousel'
import harborCover from '@/pages/app-notification/assets/harbor.jpg'
import keyboard from '@/pages/product-card/assets/compact-keyboard.webp'
import lamp from '@/pages/product-card/assets/desk-lamp.webp'
import headphones from '@/pages/product-card/assets/studio-headphones.webp'

const audio = {
  id: 'headphones',
  title: 'Studio Headphones',
  src: headphones,
  alt: 'Charcoal over-ear headphones on a slate-blue background',
} satisfies CarouselSlide

const typing = {
  id: 'keyboard',
  title: 'Compact Mechanical Keyboard',
  src: keyboard,
  alt: 'Cream mechanical keyboard with orange accent keys',
} satisfies CarouselSlide

const lighting = {
  id: 'lamp',
  title: 'Arc Desk Lamp',
  src: lamp,
  alt: 'Sage-green desk lamp with a round base and an angled stem',
} satisfies CarouselSlide

export const carouselSamples = [
  {
    variant: 'hero',
    label: 'Featured Carousel',
    description: 'Showcase images with a directional slide and a subtle zoom.',
    slides: [
      { id: 'alpine', title: 'Alpine lakes', src: alpineCover, alt: 'A snow-covered peak reflected in an alpine lake at dusk' },
      { id: 'harbor', title: 'Harbor walks', src: harborCover, alt: 'Sailboats moored along a harbor walkway' },
    ],
    autoPlay: true,
    intervalMs: 5000,
  },
  {
    variant: 'fade',
    label: 'Crossfade',
    description: 'Blend between images without moving the frame.',
    slides: [typing, lighting, audio],
    autoPlay: true,
    intervalMs: 6000,
  },
  {
    variant: 'filmstrip',
    label: 'Filmstrip',
    description: 'Let people preview and select slides from thumbnails.',
    slides: [lighting, audio, typing],
    autoPlay: true,
    intervalMs: 7000,
  },
] satisfies readonly (CarouselProps & { description: string })[]

export const templateCollections = [
  {
    id: 'planning',
    title: 'Planning templates',
    cards: [
      { title: 'Weekly planner', description: 'Plan priorities and meetings for the week ahead.', icon: CalendarIcon },
      { title: 'Task checklist', description: 'Track the steps needed to finish a project.', icon: CheckIcon },
    ],
  },
  {
    id: 'collaboration',
    title: 'Collaboration templates',
    cards: [
      { title: 'Project brief', description: 'Record goals, scope, and key decisions.', icon: FolderIcon },
      { title: 'Team directory', description: 'Find teammates and see what they own.', icon: PersonIcon },
    ],
  },
] as const

export const carouselSources = [
  {
    label: 'WinUI Gallery · FlipView',
    href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/FlipView/FlipViewPage.xaml',
  },
  {
    label: 'Microsoft Learn · PipsPager',
    href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/pipspager',
  },
  {
    label: 'ARIA carousel pattern',
    href: 'https://www.w3.org/WAI/ARIA/apg/patterns/carousel/',
  },
] as const

export const carouselExample = `import { Carousel } from '@/components/patterns/Carousel'
import headphones from '@/pages/product-card/assets/studio-headphones.webp'
import keyboard from '@/pages/product-card/assets/compact-keyboard.webp'
import lamp from '@/pages/product-card/assets/desk-lamp.webp'

const slides = [
  { id: 'audio', src: headphones, alt: 'Charcoal over-ear headphones', title: 'Studio Headphones' },
  { id: 'typing', src: keyboard, alt: 'Cream keyboard with orange keys', title: 'Compact Keyboard' },
  { id: 'lighting', src: lamp, alt: 'Sage-green adjustable desk lamp', title: 'Arc Desk Lamp' },
]

export function CarouselExamples() {
  return (
    <>
      <Carousel label="Featured products" variant="hero" slides={slides} autoPlay />
      <Carousel label="Product slideshow" variant="fade" slides={slides} autoPlay intervalMs={6000} />
      <Carousel label="Product gallery" variant="filmstrip" slides={slides} autoPlay intervalMs={7000} />
    </>
  )
}`
