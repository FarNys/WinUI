import { lazy, Suspense, type ComponentType } from 'react'
import { Link, NavLink, Route, Routes } from 'react-router'
import { ButtonPage } from './pages/button/ButtonPage'
import { PasswordBoxPage } from './pages/password-box/PasswordBoxPage'
import { TextBoxPage } from './pages/text-box/TextBoxPage'
import { TextareaBoxPage } from './pages/textarea-box/TextareaBoxPage'

const ListViewPage = lazy(() => import('./pages/list-view/ListViewPage').then(({ ListViewPage }) => ({ default: ListViewPage })))
const MenuBarPage = lazy(() => import('./pages/menu-bar/MenuBarPage').then(({ MenuBarPage }) => ({ default: MenuBarPage })))
const SelectorBarPage = lazy(() => import('./pages/selector-bar/SelectorBarPage').then(({ SelectorBarPage }) => ({ default: SelectorBarPage })))
const TypographyPage = lazy(() => import('./pages/typography/TypographyPage').then(({ TypographyPage }) => ({ default: TypographyPage })))

const navigationGroups: { title: string; items: { path: string; label: string; Page: ComponentType }[] }[] = [
  { title: 'Basic input', items: [{ path: '/components/button', label: 'Button', Page: ButtonPage }] },
  {
    title: 'Text input',
    items: [
      { path: '/components/text-box', label: 'TextBox', Page: TextBoxPage },
      { path: '/components/password-box', label: 'PasswordBox', Page: PasswordBoxPage },
      { path: '/components/textarea-box', label: 'TextareaBox', Page: TextareaBoxPage },
    ],
  },
  { title: 'Collections', items: [{ path: '/components/list-view', label: 'ListView', Page: ListViewPage }] },
  { title: 'Menus & toolbars', items: [{ path: '/components/menu-bar', label: 'MenuBar', Page: MenuBarPage }] },
  { title: 'Navigation', items: [{ path: '/components/selector-bar', label: 'SelectorBar', Page: SelectorBarPage }] },
  { title: 'Design', items: [{ path: '/design/typography', label: 'Typography', Page: TypographyPage }] },
]
const galleryPages = navigationGroups.flatMap(({ items }) => items)
const navigationLink = 'block rounded-sm px-3 py-2 hover:bg-SubtleFillColorSecondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter aria-[current=page]:bg-SubtleFillColorSecondary aria-[current=page]:font-semibold'
const landingLink = 'inline-block rounded-sm border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault px-4 py-3 text-sm font-semibold text-AccentTextFillColorPrimary hover:text-AccentTextFillColorSecondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter active:text-AccentTextFillColorTertiary'

function GalleryLanding({ title }: { title: string }) {
  return (
    <section aria-labelledby="gallery-title">
      <h1 id="gallery-title" className="text-[40px]/[52px] font-semibold">{title}</h1>
      <ul className="mt-5 flex flex-wrap gap-3">
        {galleryPages.map(({ path, label }) => (
          <li key={path}><Link to={path} className={landingLink}>Explore {label}</Link></li>
        ))}
      </ul>
    </section>
  )
}

function App() {
  return (
    <div className="min-h-dvh md:grid md:grid-cols-[14rem_minmax(0,1fr)]">
      <aside className="border-b border-DividerStrokeColorDefault px-4 pt-5 pb-4 md:border-r md:border-b-0 md:px-5 md:pt-8">
        <Link to="/" className="inline-block rounded-sm text-xl font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">
          WinUI Gallery
        </Link>
        <nav aria-label="Components" className="mt-4 space-y-4 md:mt-9">
          {navigationGroups.map(({ title, items }) => (
            <div key={title}>
              <p className="mb-1 px-3 text-xs font-semibold text-TextFillColorSecondary">{title}</p>
              <ul className="text-sm">
                {items.map(({ path, label }) => (
                  <li key={path}>
                    <NavLink to={path} end className={navigationLink}>{label}</NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </aside>

      <main className="min-w-0 bg-SolidBackgroundFillColorTertiary px-5 py-8 sm:px-8 md:px-10 md:py-10 lg:px-14">
        <div className="mx-auto max-w-5xl">
          <Suspense fallback={<p role="status">Loading component…</p>}>
            <Routes>
              <Route path="/" element={<GalleryLanding title="Components" />} />
              {galleryPages.map(({ path, Page }) => <Route key={path} path={path} element={<Page />} />)}
              <Route path="*" element={<GalleryLanding title="Page not found" />} />
            </Routes>
          </Suspense>
        </div>
      </main>
    </div>
  )
}

export default App
