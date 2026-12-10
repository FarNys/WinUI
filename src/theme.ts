type Theme = 'light' | 'dark'
type ThemePreference = Theme | 'system'

const storageKey = 'winui-theme'
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)')
const themeListeners = new Set<() => void>()
let themePreference = readThemePreference()

function readThemePreference(): ThemePreference {
  try {
    const savedTheme = window.localStorage.getItem(storageKey)
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme
  } catch {
    // The theme can still change for this visit when storage is disabled.
  }
  return 'system'
}

function applyTheme() {
  const theme = getActiveTheme()
  const root = document.documentElement
  if (root.dataset.theme === theme) return

  root.dataset.theme = theme
  themeListeners.forEach((listener) => listener())
}

export function getActiveTheme(): Theme {
  const systemColorScheme = systemTheme.matches ? 'dark' : 'light'
  return themePreference === 'system' ? systemColorScheme : themePreference
}

export function subscribeToTheme(listener: () => void) {
  themeListeners.add(listener)
  return () => { themeListeners.delete(listener) }
}

export function toggleTheme() {
  themePreference = getActiveTheme() === 'dark' ? 'light' : 'dark'
  applyTheme()

  try {
    window.localStorage.setItem(storageKey, themePreference)
  } catch {
    // The in-memory preference still applies.
  }
}

applyTheme()
systemTheme.addEventListener('change', applyTheme)
