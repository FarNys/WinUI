import { ButtonPage } from './pages/ButtonPage'

const buttonPath = '/components/button'
const navigationLink = 'block rounded-sm px-3 py-2 hover:bg-SubtleFillColorSecondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter aria-[current=page]:bg-SubtleFillColorSecondary aria-[current=page]:font-semibold'

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const isButtonPage = path === buttonPath

  return (
    <div className="min-h-dvh md:grid md:grid-cols-[14rem_minmax(0,1fr)]">
      <aside className="border-b border-DividerStrokeColorDefault px-4 pt-5 pb-4 md:border-r md:border-b-0 md:px-5 md:pt-8">
        <a href="/" className="inline-block rounded-sm text-xl font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">
          WinUI Gallery
        </a>
        <nav aria-label="Components" className="mt-4 md:mt-9">
          <p className="mb-1 px-3 text-xs font-semibold text-TextFillColorSecondary">Basic input</p>
          <ul className="text-sm">
            <li>
              <a href={buttonPath} aria-current={isButtonPage ? 'page' : undefined} className={navigationLink}>
                Button
              </a>
            </li>
          </ul>
        </nav>
      </aside>

      <main className="min-w-0 bg-SolidBackgroundFillColorTertiary px-5 py-8 sm:px-8 md:px-10 md:py-10 lg:px-14">
        <div className="mx-auto max-w-5xl">
          {isButtonPage ? <ButtonPage /> : (
            <section aria-labelledby="gallery-title">
              <h1 id="gallery-title" className="text-[40px]/[52px] font-semibold">{path === '/' ? 'Components' : 'Page not found'}</h1>
              <a href={buttonPath} className="mt-5 inline-block rounded-sm border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault px-4 py-3 text-sm font-semibold text-AccentTextFillColorPrimary hover:text-AccentTextFillColorSecondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter active:text-AccentTextFillColorTertiary">
                Explore Button
              </a>
            </section>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
