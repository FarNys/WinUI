import { Link, NavLink, Route, Routes } from 'react-router'
import { ButtonPage } from './pages/button/ButtonPage'

const buttonPath = '/components/button'
const navigationLink = 'block rounded-sm px-3 py-2 hover:bg-SubtleFillColorSecondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter aria-[current=page]:bg-SubtleFillColorSecondary aria-[current=page]:font-semibold'

function GalleryLanding({ title }: { title: string }) {
  return (
    <section aria-labelledby="gallery-title">
      <h1 id="gallery-title" className="text-[40px]/[52px] font-semibold">{title}</h1>
      <Link to={buttonPath} className="mt-5 inline-block rounded-sm border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault px-4 py-3 text-sm font-semibold text-AccentTextFillColorPrimary hover:text-AccentTextFillColorSecondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter active:text-AccentTextFillColorTertiary">
        Explore Button
      </Link>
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
        <nav aria-label="Components" className="mt-4 md:mt-9">
          <p className="mb-1 px-3 text-xs font-semibold text-TextFillColorSecondary">Basic input</p>
          <ul className="text-sm">
            <li>
              <NavLink to={buttonPath} end className={navigationLink}>
                Button
              </NavLink>
            </li>
          </ul>
        </nav>
      </aside>

      <main className="min-w-0 bg-SolidBackgroundFillColorTertiary px-5 py-8 sm:px-8 md:px-10 md:py-10 lg:px-14">
        <div className="mx-auto max-w-5xl">
          <Routes>
            <Route path="/" element={<GalleryLanding title="Components" />} />
            <Route path={buttonPath} element={<ButtonPage />} />
            <Route path="*" element={<GalleryLanding title="Page not found" />} />
          </Routes>
        </div>
      </main>
    </div>
  )
}

export default App
