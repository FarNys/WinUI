import { useState } from 'react'
import { Pagination } from '@/components/blocks/Pagination'
import { ButtonGalleryLayout } from '@/pages/button/ButtonGalleryLayout'
import {
  paginationExample,
  paginationReportCount,
  paginationReportsPerPage,
  paginationSizes,
  paginationSource,
} from './paginationPageData'

const panelStyle = 'min-w-0 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-3 sm:p-4'
const pageCount = Math.ceil(paginationReportCount / paginationReportsPerPage)

export function PaginationPage() {
  const [page, setPage] = useState(1)
  const firstReport = (page - 1) * paginationReportsPerPage + 1
  const lastReport = Math.min(firstReport + paginationReportsPerPage - 1, paginationReportCount)

  return (
    <ButtonGalleryLayout
      title="Pagination"
      description="Navigate a list or table by page. Select a page number or move one page at a time."
      source={paginationSource}
      sourceLabel="WinUI Gallery PagerControl"
      example={paginationExample}
    >
      <section aria-labelledby="pagination-reports-title">
        <h2 id="pagination-reports-title" className="mb-4 typography-subtitle">Browse reports</h2>
        <div className={panelStyle}>
          <ul id="pagination-reports" aria-label="Reports" className="divide-y divide-CardStrokeColorDefault">
            {Array.from({ length: lastReport - firstReport + 1 }, (_, index) => firstReport + index).map((report) => (
              <li key={report} className="px-2 py-2 typography-body">Report {String(report).padStart(2, '0')}</li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-CardStrokeColorDefault pt-3">
            <p role="status" className="typography-caption text-TextFillColorSecondary">
              {firstReport === lastReport ? `Report ${firstReport}` : `Reports ${firstReport}–${lastReport}`} of {paginationReportCount}
            </p>
            <Pagination.Root
              aria-label="Report pages"
              aria-controls="pagination-reports"
              page={page}
              pageCount={pageCount}
              onPageChange={setPage}
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="pagination-sizes-title">
        <h2 id="pagination-sizes-title" className="mb-4 typography-subtitle">Sizes</h2>
        <ul className={`${panelStyle} grid gap-2 xl:grid-cols-2`}>
          {paginationSizes.map(({ size, label, height }) => (
            <li key={size} className="flex min-w-0 flex-wrap items-center justify-between gap-2 rounded-sm bg-SolidBackgroundFillColorBase px-2 py-2">
              <span className="typography-caption text-TextFillColorSecondary">{label} · {height} px</span>
              <Pagination.Root aria-label={`${label} pagination`} size={size} pageCount={3} defaultPage={2} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="pagination-disabled-title">
        <h2 id="pagination-disabled-title" className="mb-4 typography-subtitle">Disabled</h2>
        <div className={panelStyle}>
          <Pagination.Root aria-label="Disabled pagination" pageCount={3} defaultPage={2} disabled />
        </div>
      </section>
    </ButtonGalleryLayout>
  )
}
