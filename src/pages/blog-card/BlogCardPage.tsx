import { BlogCard } from '@/components/patterns/BlogCard'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { blogCardExample, blogCardSamples } from './blogCardPageData'

export function BlogCardPage() {
  return (
    <div className="space-y-8">
      <GalleryHeader
        title="Blog Card"
        description="Preview articles with a linked title, a short excerpt, and reading details."
      />
      <div className="@container">
        <div className="grid items-start gap-x-4 gap-y-6 @min-[36rem]:grid-cols-2">
          {blogCardSamples.map(({ label, post }) => (
            <section
              key={label}
              className={post.variant === 'featured' ? 'min-w-0 space-y-2 @min-[36rem]:col-span-2' : 'min-w-0 space-y-2'}
            >
              <h2 className="typography-body-strong">{label}</h2>
              <BlogCard {...post} heading="h3" />
            </section>
          ))}
        </div>
      </div>
      <GalleryExample>{blogCardExample}</GalleryExample>
    </div>
  )
}
