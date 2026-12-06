import { lazy, Suspense, type ComponentType } from 'react'
import { Link, Navigate, Route, Routes } from 'react-router'
import { NavigationView } from '@/components/blocks/NavigationView'
import { ScrollView } from '@/components/primitives/ScrollView'

const ButtonPage = lazy(() => import('@/pages/button/ButtonPage').then(({ ButtonPage }) => ({ default: ButtonPage })))
const LoadingButtonPage = lazy(() => import('@/pages/loading-button/LoadingButtonPage').then(({ LoadingButtonPage }) => ({ default: LoadingButtonPage })))
const PasswordBoxPage = lazy(() => import('@/pages/password-box/PasswordBoxPage').then(({ PasswordBoxPage }) => ({ default: PasswordBoxPage })))
const TextBoxPage = lazy(() => import('@/pages/text-box/TextBoxPage').then(({ TextBoxPage }) => ({ default: TextBoxPage })))
const TextareaBoxPage = lazy(() => import('@/pages/textarea-box/TextareaBoxPage').then(({ TextareaBoxPage }) => ({ default: TextareaBoxPage })))
const AutoCompletePage = lazy(() => import('@/pages/auto-complete/AutoCompletePage').then(({ AutoCompletePage }) => ({ default: AutoCompletePage })))
const AsyncAutoCompletePage = lazy(() => import('@/pages/async-auto-complete/AsyncAutoCompletePage').then(({ AsyncAutoCompletePage }) => ({ default: AsyncAutoCompletePage })))
const TagPickerPage = lazy(() => import('@/pages/tag-picker/TagPickerPage').then(({ TagPickerPage }) => ({ default: TagPickerPage })))
const ListViewPage = lazy(() => import('@/pages/list-view/ListViewPage').then(({ ListViewPage }) => ({ default: ListViewPage })))
const DataGridPage = lazy(() => import('@/pages/data-grid/DataGridPage').then(({ DataGridPage }) => ({ default: DataGridPage })))
const TimelinePage = lazy(() => import('@/pages/timeline/TimelinePage').then(({ TimelinePage }) => ({ default: TimelinePage })))
const AvatarPage = lazy(() => import('@/pages/avatar/AvatarPage').then(({ AvatarPage }) => ({ default: AvatarPage })))
const AvatarGroupPage = lazy(() => import('@/pages/avatar-group/AvatarGroupPage').then(({ AvatarGroupPage }) => ({ default: AvatarGroupPage })))
const HyperlinkButtonPage = lazy(() => import('@/pages/hyperlink-button/HyperlinkButtonPage').then(({ HyperlinkButtonPage }) => ({ default: HyperlinkButtonPage })))
const SplitButtonPage = lazy(() => import('@/pages/split-button/SplitButtonPage').then(({ SplitButtonPage }) => ({ default: SplitButtonPage })))
const DropDownButtonPage = lazy(() => import('@/pages/drop-down-button/DropDownButtonPage').then(({ DropDownButtonPage }) => ({ default: DropDownButtonPage })))
const AppBarButtonPage = lazy(() => import('@/pages/app-bar-button/AppBarButtonPage').then(({ AppBarButtonPage }) => ({ default: AppBarButtonPage })))
const AudioPlayerPage = lazy(() => import('@/pages/audio-player/AudioPlayerPage').then(({ AudioPlayerPage }) => ({ default: AudioPlayerPage })))
const VideoPlayerPage = lazy(() => import('@/pages/video-player/VideoPlayerPage').then(({ VideoPlayerPage }) => ({ default: VideoPlayerPage })))
const MenuBarPage = lazy(() => import('@/pages/menu-bar/MenuBarPage').then(({ MenuBarPage }) => ({ default: MenuBarPage })))
const ContextMenuPage = lazy(() => import('@/pages/context-menu/ContextMenuPage').then(({ ContextMenuPage }) => ({ default: ContextMenuPage })))
const TabPage = lazy(() => import('@/pages/tab/TabPage').then(({ TabPage }) => ({ default: TabPage })))
const PaginationPage = lazy(() => import('@/pages/pagination/PaginationPage').then(({ PaginationPage }) => ({ default: PaginationPage })))
const BreadcrumbPage = lazy(() => import('@/pages/breadcrumb/BreadcrumbPage').then(({ BreadcrumbPage }) => ({ default: BreadcrumbPage })))
const NavigationViewPage = lazy(() => import('@/pages/navigation-view/NavigationViewPage').then(({ NavigationViewPage }) => ({ default: NavigationViewPage })))
const TreeViewPage = lazy(() => import('@/pages/tree-view/TreeViewPage').then(({ TreeViewPage }) => ({ default: TreeViewPage })))
const AccordionPage = lazy(() => import('@/pages/accordion/AccordionPage').then(({ AccordionPage }) => ({ default: AccordionPage })))
const CardPage = lazy(() => import('@/pages/card/CardPage').then(({ CardPage }) => ({ default: CardPage })))
const ScrollViewPage = lazy(() => import('@/pages/scroll-view/ScrollViewPage').then(({ ScrollViewPage }) => ({ default: ScrollViewPage })))
const SurfacePage = lazy(() => import('@/pages/surface/SurfacePage').then(({ SurfacePage }) => ({ default: SurfacePage })))
const TypographyPage = lazy(() => import('@/pages/typography/TypographyPage').then(({ TypographyPage }) => ({ default: TypographyPage })))
const CheckboxPage = lazy(() => import('@/pages/checkbox/CheckboxPage').then(({ CheckboxPage }) => ({ default: CheckboxPage })))
const CheckboxCardPage = lazy(() => import('@/pages/checkbox-card/CheckboxCardPage').then(({ CheckboxCardPage }) => ({ default: CheckboxCardPage })))
const RadioButtonPage = lazy(() => import('@/pages/radio-button/RadioButtonPage').then(({ RadioButtonPage }) => ({ default: RadioButtonPage })))
const RadioCardButtonPage = lazy(() => import('@/pages/radio-card-button/RadioCardButtonPage').then(({ RadioCardButtonPage }) => ({ default: RadioCardButtonPage })))
const SelectPage = lazy(() => import('@/pages/select/SelectPage').then(({ SelectPage }) => ({ default: SelectPage })))
const MultiSelectPage = lazy(() => import('@/pages/multi-select/MultiSelectPage').then(({ MultiSelectPage }) => ({ default: MultiSelectPage })))
const SliderPage = lazy(() => import('@/pages/slider/SliderPage').then(({ SliderPage }) => ({ default: SliderPage })))
const ToggleSwitchPage = lazy(() => import('@/pages/toggle-switch/ToggleSwitchPage').then(({ ToggleSwitchPage }) => ({ default: ToggleSwitchPage })))
const CalendarPage = lazy(() => import('@/pages/calendar/CalendarPage').then(({ CalendarPage }) => ({ default: CalendarPage })))
const DatePickerPage = lazy(() => import('@/pages/date-picker/DatePickerPage').then(({ DatePickerPage }) => ({ default: DatePickerPage })))
const TimePickerPage = lazy(() => import('@/pages/time-picker/TimePickerPage').then(({ TimePickerPage }) => ({ default: TimePickerPage })))
const DialogPage = lazy(() => import('@/pages/dialog/DialogPage').then(({ DialogPage }) => ({ default: DialogPage })))
const DrawerPage = lazy(() => import('@/pages/drawer/DrawerPage').then(({ DrawerPage }) => ({ default: DrawerPage })))
const AlertDialogPage = lazy(() => import('@/pages/alert-dialog/AlertDialogPage').then(({ AlertDialogPage }) => ({ default: AlertDialogPage })))
const PopoverPage = lazy(() => import('@/pages/popover/PopoverPage').then(({ PopoverPage }) => ({ default: PopoverPage })))
const TooltipPage = lazy(() => import('@/pages/tooltip/TooltipPage').then(({ TooltipPage }) => ({ default: TooltipPage })))
const InfoBarPage = lazy(() => import('@/pages/info-bar/InfoBarPage').then(({ InfoBarPage }) => ({ default: InfoBarPage })))
const AppNotificationPage = lazy(() => import('@/pages/app-notification/AppNotificationPage').then(({ AppNotificationPage }) => ({ default: AppNotificationPage })))
const ToastPage = lazy(() => import('@/pages/toast/ToastPage').then(({ ToastPage }) => ({ default: ToastPage })))
const InfoBadgePage = lazy(() => import('@/pages/info-badge/InfoBadgePage').then(({ InfoBadgePage }) => ({ default: InfoBadgePage })))
const BadgePage = lazy(() => import('@/pages/badge/BadgePage').then(({ BadgePage }) => ({ default: BadgePage })))
const ProgressBarPage = lazy(() => import('@/pages/progress-bar/ProgressBarPage').then(({ ProgressBarPage }) => ({ default: ProgressBarPage })))
const ProgressRingPage = lazy(() => import('@/pages/progress-ring/ProgressRingPage').then(({ ProgressRingPage }) => ({ default: ProgressRingPage })))
const SkeletonPage = lazy(() => import('@/pages/skeleton/SkeletonPage').then(({ SkeletonPage }) => ({ default: SkeletonPage })))

const navigationGroups: { title: string; items: { path: string; label: string; Page: ComponentType; subroutes?: boolean }[] }[] = [
  {
    title: 'Basic input',
    items: [
      { path: '/components/button', label: 'Button', Page: ButtonPage },
      { path: '/components/loading-button', label: 'LoadingButton', Page: LoadingButtonPage },
      { path: '/components/hyperlink-button', label: 'HyperlinkButton', Page: HyperlinkButtonPage },
      { path: '/components/split-button', label: 'SplitButton', Page: SplitButtonPage },
      { path: '/components/drop-down-button', label: 'DropDownButton', Page: DropDownButtonPage },
      { path: '/components/checkbox', label: 'Checkbox', Page: CheckboxPage },
      { path: '/components/checkbox-card', label: 'CheckboxCard', Page: CheckboxCardPage },
      { path: '/components/radio-button', label: 'RadioButton', Page: RadioButtonPage },
      { path: '/components/radio-card-button', label: 'RadioCardButton', Page: RadioCardButtonPage },
      { path: '/components/select', label: 'Select', Page: SelectPage },
      { path: '/components/multi-select', label: 'MultiSelect', Page: MultiSelectPage },
      { path: '/components/slider', label: 'Slider', Page: SliderPage },
      { path: '/components/toggle-switch', label: 'ToggleSwitch', Page: ToggleSwitchPage },
    ],
  },
  {
    title: 'Text input',
    items: [
      { path: '/components/text-box', label: 'TextBox', Page: TextBoxPage },
      { path: '/components/auto-complete', label: 'AutoComplete', Page: AutoCompletePage },
      { path: '/components/async-auto-complete', label: 'AsyncAutoComplete', Page: AsyncAutoCompletePage },
      { path: '/components/tag-picker', label: 'TagPicker', Page: TagPickerPage },
      { path: '/components/password-box', label: 'PasswordBox', Page: PasswordBoxPage },
      { path: '/components/textarea-box', label: 'TextareaBox', Page: TextareaBoxPage },
    ],
  },
  {
    title: 'Date & time',
    items: [
      { path: '/components/calendar', label: 'Calendar', Page: CalendarPage },
      { path: '/components/date-picker', label: 'DatePicker', Page: DatePickerPage },
      { path: '/components/time-picker', label: 'TimePicker', Page: TimePickerPage },
    ],
  },
  {
    title: 'Collections',
    items: [
      { path: '/components/list-view', label: 'ListView', Page: ListViewPage },
      { path: '/components/tree-view', label: 'TreeView', Page: TreeViewPage },
      { path: '/components/data-grid', label: 'DataGrid', Page: DataGridPage },
      { path: '/components/timeline', label: 'Timeline', Page: TimelinePage },
      { path: '/components/avatar', label: 'Avatar', Page: AvatarPage },
      { path: '/components/avatar-group', label: 'AvatarGroup', Page: AvatarGroupPage },
    ],
  },
  {
    title: 'Menus & toolbars',
    items: [
      { path: '/components/menu-bar', label: 'MenuBar', Page: MenuBarPage },
      { path: '/components/context-menu', label: 'ContextMenu', Page: ContextMenuPage },
      { path: '/components/app-bar-button', label: 'AppBarButton', Page: AppBarButtonPage },
    ],
  },
  {
    title: 'Media',
    items: [
      { path: '/components/audio-player', label: 'AudioPlayer', Page: AudioPlayerPage },
      { path: '/components/video-player', label: 'VideoPlayer', Page: VideoPlayerPage },
    ],
  },
  {
    title: 'Navigation',
    items: [
      { path: '/components/tab', label: 'Tab', Page: TabPage },
      { path: '/components/pagination', label: 'Pagination', Page: PaginationPage },
      { path: '/components/breadcrumb', label: 'Breadcrumb', Page: BreadcrumbPage, subroutes: true },
      { path: '/components/navigation-view', label: 'NavigationView', Page: NavigationViewPage, subroutes: true },
    ],
  },
  {
    title: 'Dialogs & overlays',
    items: [
      { path: '/components/dialog', label: 'Dialog', Page: DialogPage },
      { path: '/components/alert-dialog', label: 'AlertDialog', Page: AlertDialogPage },
      { path: '/components/drawer', label: 'Drawer', Page: DrawerPage },
      { path: '/components/popover', label: 'Popover', Page: PopoverPage },
      { path: '/components/tooltip', label: 'Tooltip', Page: TooltipPage },
    ],
  },
  {
    title: 'Status & notifications',
    items: [
      { path: '/components/info-bar', label: 'InfoBar', Page: InfoBarPage },
      { path: '/components/app-notification', label: 'AppNotification', Page: AppNotificationPage },
      { path: '/components/toast', label: 'Toast', Page: ToastPage },
      { path: '/components/info-badge', label: 'InfoBadge', Page: InfoBadgePage },
      { path: '/components/badge', label: 'Badge', Page: BadgePage },
      { path: '/components/progress-bar', label: 'ProgressBar', Page: ProgressBarPage },
      { path: '/components/progress-ring', label: 'ProgressRing', Page: ProgressRingPage },
      { path: '/components/skeleton', label: 'Skeleton', Page: SkeletonPage },
    ],
  },
  {
    title: 'Layout',
    items: [
      { path: '/components/accordion', label: 'Accordion', Page: AccordionPage },
      { path: '/components/card', label: 'Card', Page: CardPage },
      { path: '/components/scroll-view', label: 'ScrollView', Page: ScrollViewPage },
      { path: '/components/surface', label: 'Surface', Page: SurfacePage },
    ],
  },
  { title: 'Design', items: [{ path: '/design/typography', label: 'Typography', Page: TypographyPage }] },
]
const galleryPages = navigationGroups.flatMap(({ items }) => items)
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
    <NavigationView.Root
      label="Gallery"
      className="h-dvh"
      header={
        <Link to="/" className="rounded-sm typography-subtitle focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">
          WinUI Gallery
        </Link>
      }
      navigation={navigationGroups.map(({ title, items }) => (
        <NavigationView.Group key={title} label={title}>
          {items.map(({ path, label, subroutes }) => (
            <NavigationView.Item key={path} to={path} end={!subroutes}>{label}</NavigationView.Item>
          ))}
        </NavigationView.Group>
      ))}
    >
      <ScrollView aria-label="Gallery page" orientation="vertical" className="flex-1 bg-SolidBackgroundFillColorTertiary">
        <main className="min-w-0 px-5 py-8 sm:px-8 md:px-10 md:py-10 lg:px-14">
          <div className="mx-auto max-w-5xl">
            <Suspense fallback={<p role="status">Loading component…</p>}>
              <Routes>
                <Route path="/" element={<GalleryLanding title="Components" />} />
                {galleryPages.map(({ path, Page, subroutes }) => (
                  <Route key={path} path={subroutes ? `${path}/*` : path} element={<Page />} />
                ))}
                <Route path="/components/selector-bar" element={<Navigate to="/components/tab" replace />} />
                <Route path="*" element={<GalleryLanding title="Page not found" />} />
              </Routes>
            </Suspense>
          </div>
        </main>
      </ScrollView>
    </NavigationView.Root>
  )
}

export default App
