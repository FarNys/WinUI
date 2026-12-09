export function formatFileSize(bytes: number) {
  if (bytes < 1_000) return `${bytes} B`
  if (bytes < 1_000_000) return `${Number((bytes / 1_000).toFixed(1))} KB`
  return `${Number((bytes / 1_000_000).toFixed(1))} MB`
}

export function formatFileExtensions(extensions: readonly string[]) {
  return extensions.map(extension => extension.slice(1).toUpperCase()).join(', ')
}
