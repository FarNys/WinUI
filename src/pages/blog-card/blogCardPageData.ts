import alpineCover from '@/assets/media/alpine-still.webp'
import type { BlogCardProps } from '@/components/patterns/BlogCard'
import harborCover from '@/pages/app-notification/assets/harbor.jpg'

export const blogCardSamples = [
  {
    label: 'Featured',
    post: {
      variant: 'featured',
      title: 'Hike Smart',
      to: 'https://www.nps.gov/articles/hiking-safety.htm',
      category: 'Trail guides',
      description: 'Choose a route that fits your experience, check conditions, and pack for a day on the trail.',
      author: 'National Park Service',
      readingTime: '6 min read',
      image: { src: alpineCover, alt: 'A snow-covered peak reflected in an alpine lake at dusk' },
    },
  },
  {
    label: 'With cover image',
    post: {
      title: 'What are tides?',
      to: 'https://oceanservice.noaa.gov/facts/tides.html',
      category: 'Ocean science',
      description: 'See how the moon and sun shape the rise and fall of water along the coast.',
      author: 'NOAA',
      readingTime: '2 min read',
      image: { src: harborCover, alt: 'Sailboats moored along a harbor walkway' },
    },
  },
  {
    label: 'Compact',
    post: {
      variant: 'compact',
      title: 'Astronomy',
      to: 'https://www.nps.gov/articles/000/astronomy.htm',
      category: 'Night sky',
      description: 'Plan an evening of stargazing around clear skies and the phases of the moon.',
      author: 'National Park Service',
      readingTime: '3 min read',
    },
  },
] satisfies readonly { label: string; post: BlogCardProps }[]

export const blogCardExample = `import alpineCover from '@/assets/media/alpine-still.webp'
import { BlogCard } from '@/components/patterns/BlogCard'

<BlogCard
  variant="featured"
  title="Hike Smart"
  to="https://www.nps.gov/articles/hiking-safety.htm"
  category="Trail guides"
  description="Choose a route that fits your experience, check conditions, and pack for a day on the trail."
  author="National Park Service"
  readingTime="6 min read"
  image={{ src: alpineCover, alt: 'A snow-covered peak reflected in an alpine lake at dusk' }}
/>`
