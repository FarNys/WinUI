import { GridIcon } from '@/components/icons/GridIcon'
import { LightbulbIcon } from '@/components/icons/LightbulbIcon'
import { MusicNoteIcon } from '@/components/icons/MusicNoteIcon'
import { productCardSamples } from '@/pages/product-card/productCardPageData'

const categoryDetails = [
  { id: 'audio', productId: 'headphones', title: 'Audio', description: 'Headphones and listening gear', Icon: MusicNoteIcon },
  { id: 'keyboards', productId: 'keyboard', title: 'Keyboards', description: 'Mechanical and compact keyboards', Icon: GridIcon },
  { id: 'desk-lighting', productId: 'lamp', title: 'Desk lighting', description: 'Task lamps and workspace lighting', Icon: LightbulbIcon },
] as const

export const categoryCardSamples = categoryDetails.flatMap(({ productId, ...category }) => {
  const sample = productCardSamples.find(({ id }) => id === productId)
  return sample ? [{ ...category, product: sample.product }] : []
})

export const categoryCardSources = [
  {
    label: 'WinUI · List view and grid view',
    href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/listview-and-gridview',
  },
]

export const categoryCardExample = `import { CategoryCard } from '@/components/patterns/CategoryCard'
import { MusicNoteIcon } from '@/components/icons/MusicNoteIcon'
import headphones from '@/pages/product-card/assets/studio-headphones.webp'

export function AudioCategoryExamples() {
  const to = '/patterns/category-card?category=audio'

  return (
    <>
      <CategoryCard variant="image" to={to} title="Audio" image={headphones} />
      <CategoryCard to={to} title="Audio" icon={<MusicNoteIcon />}
        description="Headphones and listening gear" />
      <CategoryCard variant="compact" to={to} title="Audio" icon={<MusicNoteIcon />} />
    </>
  )
}`
