import { PaginationNext, PaginationPages, PaginationPrevious, PaginationRoot } from './Pagination'

export type { PaginationPagesProps, PaginationRootProps, PaginationSize, PaginationStepProps } from './Pagination'

export const Pagination = {
  Root: PaginationRoot,
  Previous: PaginationPrevious,
  Pages: PaginationPages,
  Next: PaginationNext,
}
