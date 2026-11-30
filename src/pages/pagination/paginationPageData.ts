import type { PaginationSize } from '@/components/blocks/Pagination'

export const paginationSource = 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/PagerControl/PagerControlPage.xaml'
export const paginationReportCount = 34
export const paginationReportsPerPage = 3

export const paginationSizes: readonly { size: PaginationSize; label: string; height: number }[] = [
  { size: 'xsmall', label: 'Extra small', height: 24 },
  { size: 'small', label: 'Small', height: 28 },
  { size: 'medium', label: 'Medium', height: 32 },
  { size: 'large', label: 'Large', height: 40 },
]

export const paginationExample = `import { useState } from 'react'
import { Pagination } from '@/components/blocks/Pagination'

export function ReportPagination() {
  const [page, setPage] = useState(1)

  return (
    <Pagination.Root
      aria-label="Report pages"
      page={page}
      pageCount={12}
      onPageChange={setPage}
    />
  )
}`
