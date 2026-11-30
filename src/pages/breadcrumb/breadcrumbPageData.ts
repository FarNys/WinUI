import type { BreadcrumbSize } from '@/components/blocks/Breadcrumb'

export const breadcrumbDemoItems = [
  { to: '/components/breadcrumb/workspace', label: 'Workspace' },
  { to: '/components/breadcrumb/workspace/projects', label: 'Projects' },
  { to: '/components/breadcrumb', label: 'Brand assets' },
] as const

export const breadcrumbSizes: readonly BreadcrumbSize[] = ['xsmall', 'small', 'medium', 'large']

export const breadcrumbSources = [
  { label: 'WinUI Gallery', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/BreadcrumbBar/BreadcrumbBarPage.xaml' },
  { label: 'BreadcrumbBar guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/breadcrumbbar' },
]

export const breadcrumbExample = `import { Breadcrumb } from '@/components/blocks/Breadcrumb'
import { FolderIcon } from '@/components/icons/FolderIcon'

export function ProjectBreadcrumb() {
  return (
    <Breadcrumb.Root aria-label="Project path">
      <Breadcrumb.Item to="/workspace">Workspace</Breadcrumb.Item>
      <Breadcrumb.Item to="/workspace/projects" icon={<FolderIcon />}>
        Projects
      </Breadcrumb.Item>
      <Breadcrumb.Current icon={<FolderIcon />}>Brand assets</Breadcrumb.Current>
    </Breadcrumb.Root>
  )
}`
