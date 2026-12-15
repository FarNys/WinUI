import { lazy, Suspense, type ComponentType } from 'react'
import { Link, Navigate, Route, Routes, useLocation, useMatch } from 'react-router'
import { NavigationView } from '@/components/blocks/NavigationView'
import { ScrollView } from '@/components/primitives/ScrollView'
import { GalleryNavbar } from '@/pages/GalleryNavbar'

const PatternsPage = lazy(() => import('@/pages/patterns/PatternsPage').then(({ PatternsPage }) => ({ default: PatternsPage })))
const RecentActivityPage = lazy(() => import('@/pages/recent-activity/RecentActivityPage').then(({ RecentActivityPage }) => ({ default: RecentActivityPage })))
const AccountSettingsPage = lazy(() => import('@/pages/account-settings/AccountSettingsPage').then(({ AccountSettingsPage }) => ({ default: AccountSettingsPage })))
const AccessPermissionsPage = lazy(() => import('@/pages/access-permissions/AccessPermissionsPage').then(({ AccessPermissionsPage }) => ({ default: AccessPermissionsPage })))
const FooterPage = lazy(() => import('@/pages/footer/FooterPage').then(({ FooterPage }) => ({ default: FooterPage })))
const EmptyStatePage = lazy(() => import('@/pages/empty-state/EmptyStatePage').then(({ EmptyStatePage }) => ({ default: EmptyStatePage })))
const SearchResultsPage = lazy(() => import('@/pages/search-results/SearchResultsPage').then(({ SearchResultsPage }) => ({ default: SearchResultsPage })))
const FilteringPage = lazy(() => import('@/pages/filtering/FilteringPage').then(({ FilteringPage }) => ({ default: FilteringPage })))
const EventCalendarPage = lazy(() => import('@/pages/event-calendar/EventCalendarPage').then(({ EventCalendarPage }) => ({ default: EventCalendarPage })))
const DataGridPatternsPage = lazy(() => import('@/pages/data-grid-patterns/DataGridPatternsPage').then(({ DataGridPatternsPage }) => ({ default: DataGridPatternsPage })))
const UploadFilePage = lazy(() => import('@/pages/upload-file/UploadFilePage').then(({ UploadFilePage }) => ({ default: UploadFilePage })))
const TransferQueuePage = lazy(() => import('@/pages/transfer-queue/TransferQueuePage').then(({ TransferQueuePage }) => ({ default: TransferQueuePage })))
const SetupWizardPage = lazy(() => import('@/pages/setup-wizard/SetupWizardPage').then(({ SetupWizardPage }) => ({ default: SetupWizardPage })))
const OnboardingPage = lazy(() => import('@/pages/onboarding/OnboardingPage').then(({ OnboardingPage }) => ({ default: OnboardingPage })))
const DockPage = lazy(() => import('@/pages/dock/DockPage').then(({ DockPage }) => ({ default: DockPage })))
const CarouselPage = lazy(() => import('@/pages/carousel/CarouselPage').then(({ CarouselPage }) => ({ default: CarouselPage })))
const MusicPlayerPage = lazy(() => import('@/pages/music-player/MusicPlayerPage').then(({ MusicPlayerPage }) => ({ default: MusicPlayerPage })))
const ExpandableCardPage = lazy(() => import('@/pages/expandable-card/ExpandableCardPage').then(({ ExpandableCardPage }) => ({ default: ExpandableCardPage })))
const FeedbackCardPage = lazy(() => import('@/pages/feedback-card/FeedbackCardPage').then(({ FeedbackCardPage }) => ({ default: FeedbackCardPage })))
const ReviewAndCommentPage = lazy(() => import('@/pages/review-and-comment/ReviewAndCommentPage').then(({ ReviewAndCommentPage }) => ({ default: ReviewAndCommentPage })))
const ActionListsPage = lazy(() => import('@/pages/action-lists/ActionListsPage').then(({ ActionListsPage }) => ({ default: ActionListsPage })))
const CommandPalettePage = lazy(() => import('@/pages/command-palette/CommandPalettePage').then(({ CommandPalettePage }) => ({ default: CommandPalettePage })))
const TaskCheckboxPage = lazy(() => import('@/pages/task-checkbox/TaskCheckboxPage').then(({ TaskCheckboxPage }) => ({ default: TaskCheckboxPage })))
const BlogCardPage = lazy(() => import('@/pages/blog-card/BlogCardPage').then(({ BlogCardPage }) => ({ default: BlogCardPage })))
const ProductCardPage = lazy(() => import('@/pages/product-card/ProductCardPage').then(({ ProductCardPage }) => ({ default: ProductCardPage })))
const ProductDetailPage = lazy(() => import('@/pages/product-detail/ProductDetailPage').then(({ ProductDetailPage }) => ({ default: ProductDetailPage })))
const SidebarFiltersPage = lazy(() => import('@/pages/sidebar-filters/SidebarFiltersPage').then(({ SidebarFiltersPage }) => ({ default: SidebarFiltersPage })))
const CategoryCardPage = lazy(() => import('@/pages/category-card/CategoryCardPage').then(({ CategoryCardPage }) => ({ default: CategoryCardPage })))
const ShoppingCartPage = lazy(() => import('@/pages/shopping-cart/ShoppingCartPage').then(({ ShoppingCartPage }) => ({ default: ShoppingCartPage })))
const InvoicePage = lazy(() => import('@/pages/invoice/InvoicePage').then(({ InvoicePage }) => ({ default: InvoicePage })))
const BentoGridPage = lazy(() => import('@/pages/bento-grid/BentoGridPage').then(({ BentoGridPage }) => ({ default: BentoGridPage })))
const ChatLayoutPage = lazy(() => import('@/pages/chat-layout/ChatLayoutPage').then(({ ChatLayoutPage }) => ({ default: ChatLayoutPage })))
const PromptInputPage = lazy(() => import('@/pages/prompt-input/PromptInputPage').then(({ PromptInputPage }) => ({ default: PromptInputPage })))
const AssistantResponsePage = lazy(() => import('@/pages/assistant-response/AssistantResponsePage').then(({ AssistantResponsePage }) => ({ default: AssistantResponsePage })))
const SourcesAndCitationsPage = lazy(() => import('@/pages/sources-and-citations/SourcesAndCitationsPage').then(({ SourcesAndCitationsPage }) => ({ default: SourcesAndCitationsPage })))
const PlanPage = lazy(() => import('@/pages/plan/PlanPage').then(({ PlanPage }) => ({ default: PlanPage })))
const AIUsagePage = lazy(() => import('@/pages/ai-usage/AIUsagePage').then(({ AIUsagePage }) => ({ default: AIUsagePage })))
const AuthPage = lazy(() => import('@/pages/auth/AuthPage').then(({ AuthPage }) => ({ default: AuthPage })))
const OtpSignInPage = lazy(() => import('@/pages/otp-sign-in/OtpSignInPage').then(({ OtpSignInPage }) => ({ default: OtpSignInPage })))
const PricingCardsPage = lazy(() => import('@/pages/pricing-cards/PricingCardsPage').then(({ PricingCardsPage }) => ({ default: PricingCardsPage })))
const StatsCardsPage = lazy(() => import('@/pages/stats-cards/StatsCardsPage').then(({ StatsCardsPage }) => ({ default: StatsCardsPage })))
const SidebarPage = lazy(() => import('@/pages/sidebar/SidebarPage').then(({ SidebarPage }) => ({ default: SidebarPage })))
const TicketSupportPage = lazy(() => import('@/pages/ticket-support/TicketSupportPage').then(({ TicketSupportPage }) => ({ default: TicketSupportPage })))
const NotificationPage = lazy(() => import('@/pages/notification/NotificationPage').then(({ NotificationPage }) => ({ default: NotificationPage })))
const LineChartPage = lazy(() => import('@/pages/line-chart/LineChartPage').then(({ LineChartPage }) => ({ default: LineChartPage })))
const RadialChartPage = lazy(() => import('@/pages/radial-chart/RadialChartPage').then(({ RadialChartPage }) => ({ default: RadialChartPage })))
const BarChartPage = lazy(() => import('@/pages/bar-chart/BarChartPage').then(({ BarChartPage }) => ({ default: BarChartPage })))
const PieChartPage = lazy(() => import('@/pages/pie-chart/PieChartPage').then(({ PieChartPage }) => ({ default: PieChartPage })))
const AreaChartPage = lazy(() => import('@/pages/area-chart/AreaChartPage').then(({ AreaChartPage }) => ({ default: AreaChartPage })))
const RadarChartPage = lazy(() => import('@/pages/radar-chart/RadarChartPage').then(({ RadarChartPage }) => ({ default: RadarChartPage })))
const ScatterChartPage = lazy(() => import('@/pages/scatter-chart/ScatterChartPage').then(({ ScatterChartPage }) => ({ default: ScatterChartPage })))
const HeatMapChartPage = lazy(() => import('@/pages/heat-map-chart/HeatMapChartPage').then(({ HeatMapChartPage }) => ({ default: HeatMapChartPage })))
const ButtonPage = lazy(() => import('@/pages/button/ButtonPage').then(({ ButtonPage }) => ({ default: ButtonPage })))
const LoadingButtonPage = lazy(() => import('@/pages/loading-button/LoadingButtonPage').then(({ LoadingButtonPage }) => ({ default: LoadingButtonPage })))
const PasswordBoxPage = lazy(() => import('@/pages/password-box/PasswordBoxPage').then(({ PasswordBoxPage }) => ({ default: PasswordBoxPage })))
const TextBoxPage = lazy(() => import('@/pages/text-box/TextBoxPage').then(({ TextBoxPage }) => ({ default: TextBoxPage })))
const TextareaBoxPage = lazy(() => import('@/pages/textarea-box/TextareaBoxPage').then(({ TextareaBoxPage }) => ({ default: TextareaBoxPage })))
const AutoCompletePage = lazy(() => import('@/pages/auto-complete/AutoCompletePage').then(({ AutoCompletePage }) => ({ default: AutoCompletePage })))
const AsyncAutoCompletePage = lazy(() => import('@/pages/async-auto-complete/AsyncAutoCompletePage').then(({ AsyncAutoCompletePage }) => ({ default: AsyncAutoCompletePage })))
const TagPickerPage = lazy(() => import('@/pages/tag-picker/TagPickerPage').then(({ TagPickerPage }) => ({ default: TagPickerPage })))
const ListViewPage = lazy(() => import('@/pages/list-view/ListViewPage').then(({ ListViewPage }) => ({ default: ListViewPage })))
const DropzonePage = lazy(() => import('@/pages/dropzone/DropzonePage').then(({ DropzonePage }) => ({ default: DropzonePage })))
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

type GalleryPage = { path: string; label: string; Page: ComponentType; subroutes?: boolean }
type GalleryGroup = { title: string; items: GalleryPage[] }

const navigationGroups: GalleryGroup[] = [
  {
    title: 'Basic input',
    items: [
      { path: '/components/button', label: 'Button', Page: ButtonPage },
      { path: '/components/loading-button', label: 'LoadingButton', Page: LoadingButtonPage },
      { path: '/components/hyperlink-button', label: 'HyperlinkButton', Page: HyperlinkButtonPage },
      { path: '/blocks/split-button', label: 'SplitButton', Page: SplitButtonPage },
      { path: '/blocks/drop-down-button', label: 'DropDownButton', Page: DropDownButtonPage },
      { path: '/blocks/dropzone', label: 'Dropzone', Page: DropzonePage },
      { path: '/components/checkbox', label: 'Checkbox', Page: CheckboxPage },
      { path: '/components/checkbox-card', label: 'CheckboxCard', Page: CheckboxCardPage },
      { path: '/components/radio-button', label: 'RadioButton', Page: RadioButtonPage },
      { path: '/components/radio-card-button', label: 'RadioCardButton', Page: RadioCardButtonPage },
      { path: '/blocks/select', label: 'Select', Page: SelectPage },
      { path: '/blocks/multi-select', label: 'MultiSelect', Page: MultiSelectPage },
      { path: '/components/slider', label: 'Slider', Page: SliderPage },
      { path: '/components/toggle-switch', label: 'ToggleSwitch', Page: ToggleSwitchPage },
    ],
  },
  {
    title: 'Text input',
    items: [
      { path: '/components/text-box', label: 'TextBox', Page: TextBoxPage },
      { path: '/blocks/auto-complete', label: 'AutoComplete', Page: AutoCompletePage },
      { path: '/blocks/async-auto-complete', label: 'AsyncAutoComplete', Page: AsyncAutoCompletePage },
      { path: '/blocks/tag-picker', label: 'TagPicker', Page: TagPickerPage },
      { path: '/components/password-box', label: 'PasswordBox', Page: PasswordBoxPage },
      { path: '/components/textarea-box', label: 'TextareaBox', Page: TextareaBoxPage },
    ],
  },
  {
    title: 'Date & time',
    items: [
      { path: '/blocks/calendar', label: 'Calendar', Page: CalendarPage },
      { path: '/blocks/date-picker', label: 'DatePicker', Page: DatePickerPage },
      { path: '/blocks/time-picker', label: 'TimePicker', Page: TimePickerPage },
    ],
  },
  {
    title: 'Collections',
    items: [
      { path: '/blocks/list-view', label: 'ListView', Page: ListViewPage },
      { path: '/blocks/tree-view', label: 'TreeView', Page: TreeViewPage },
      { path: '/blocks/data-grid', label: 'DataGrid', Page: DataGridPage },
      { path: '/blocks/timeline', label: 'Timeline', Page: TimelinePage },
      { path: '/components/avatar', label: 'Avatar', Page: AvatarPage },
      { path: '/blocks/avatar-group', label: 'AvatarGroup', Page: AvatarGroupPage },
    ],
  },
  {
    title: 'Menus & toolbars',
    items: [
      { path: '/blocks/menu-bar', label: 'MenuBar', Page: MenuBarPage },
      { path: '/blocks/context-menu', label: 'ContextMenu', Page: ContextMenuPage },
      { path: '/components/app-bar-button', label: 'AppBarButton', Page: AppBarButtonPage },
    ],
  },
  {
    title: 'Media',
    items: [
      { path: '/blocks/audio-player', label: 'AudioPlayer', Page: AudioPlayerPage },
      { path: '/blocks/video-player', label: 'VideoPlayer', Page: VideoPlayerPage },
    ],
  },
  {
    title: 'Navigation',
    items: [
      { path: '/blocks/tab', label: 'Tab', Page: TabPage },
      { path: '/blocks/pagination', label: 'Pagination', Page: PaginationPage },
      { path: '/blocks/breadcrumb', label: 'Breadcrumb', Page: BreadcrumbPage, subroutes: true },
      { path: '/blocks/navigation-view', label: 'NavigationView', Page: NavigationViewPage, subroutes: true },
    ],
  },
  {
    title: 'Dialogs & overlays',
    items: [
      { path: '/blocks/dialog', label: 'Dialog', Page: DialogPage },
      { path: '/blocks/alert-dialog', label: 'AlertDialog', Page: AlertDialogPage },
      { path: '/blocks/drawer', label: 'Drawer', Page: DrawerPage },
      { path: '/blocks/popover', label: 'Popover', Page: PopoverPage },
      { path: '/blocks/tooltip', label: 'Tooltip', Page: TooltipPage },
    ],
  },
  {
    title: 'Status & notifications',
    items: [
      { path: '/components/info-bar', label: 'InfoBar', Page: InfoBarPage },
      { path: '/blocks/app-notification', label: 'AppNotification', Page: AppNotificationPage },
      { path: '/blocks/toast', label: 'Toast', Page: ToastPage },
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
      { path: '/blocks/accordion', label: 'Accordion', Page: AccordionPage },
      { path: '/blocks/card', label: 'Card', Page: CardPage },
      { path: '/components/scroll-view', label: 'ScrollView', Page: ScrollViewPage },
      { path: '/components/surface', label: 'Surface', Page: SurfacePage },
    ],
  },
  { title: 'Design', items: [{ path: '/design/typography', label: 'Typography', Page: TypographyPage }] },
]

const patternGroups: GalleryGroup[] = [
  {
    title: 'Application',
    items: [
      { path: '/patterns/sidebar', label: 'Sidebar', Page: SidebarPage },
      { path: '/patterns/command-palette', label: 'Command Palette', Page: CommandPalettePage },
      { path: '/patterns/dock', label: 'Dock', Page: DockPage },
      { path: '/patterns/carousel', label: 'Carousel', Page: CarouselPage },
      { path: '/patterns/music-player', label: 'MusicPlayer', Page: MusicPlayerPage },
      { path: '/patterns/bento-grid', label: 'BentoGrid', Page: BentoGridPage },
      { path: '/patterns/action-lists', label: 'Action Lists', Page: ActionListsPage },
      { path: '/patterns/task-checkbox', label: 'TaskCheckbox', Page: TaskCheckboxPage },
      { path: '/patterns/empty-state', label: 'EmptyState', Page: EmptyStatePage },
      { path: '/patterns/search-results', label: 'Search Results', Page: SearchResultsPage },
      { path: '/patterns/filtering', label: 'Filtering', Page: FilteringPage },
      { path: '/patterns/event-calendar', label: 'Event Calendar', Page: EventCalendarPage },
      { path: '/patterns/data-grid', label: 'DataGrid', Page: DataGridPatternsPage },
      { path: '/patterns/upload-file', label: 'UploadFile', Page: UploadFilePage },
      { path: '/patterns/transfer-queue', label: 'Transfer Queue', Page: TransferQueuePage },
      { path: '/patterns/setup-wizard', label: 'Setup Wizard', Page: SetupWizardPage },
      { path: '/patterns/onboarding', label: 'Onboarding', Page: OnboardingPage },
      { path: '/patterns/expandable-card', label: 'ExpandableCard', Page: ExpandableCardPage },
      { path: '/patterns/recent-activity', label: 'Recent Activity', Page: RecentActivityPage },
      { path: '/patterns/notification', label: 'Notification', Page: NotificationPage },
    ],
  },
  {
    title: 'Charts & Metrics',
    items: [
      { path: '/patterns/line-chart', label: 'Line Chart', Page: LineChartPage },
      { path: '/patterns/radial-chart', label: 'Radial Chart', Page: RadialChartPage },
      { path: '/patterns/bar-chart', label: 'Bar Chart', Page: BarChartPage },
      { path: '/patterns/pie-chart', label: 'Pie Chart', Page: PieChartPage },
      { path: '/patterns/area-chart', label: 'Area Chart', Page: AreaChartPage },
      { path: '/patterns/radar-chart', label: 'Radar Chart', Page: RadarChartPage },
      { path: '/patterns/scatter-chart', label: 'Scatter Chart', Page: ScatterChartPage },
      { path: '/patterns/heat-map-chart', label: 'HeatMap Chart', Page: HeatMapChartPage },
      { path: '/patterns/stats-cards', label: 'Stats Cards', Page: StatsCardsPage },
    ],
  },
  {
    title: 'Account',
    items: [
      { path: '/patterns/auth', label: 'Auth', Page: AuthPage },
      { path: '/patterns/otp-sign-in', label: 'OTP Sign-in', Page: OtpSignInPage },
      { path: '/patterns/profile-card', label: 'Profile Card', Page: PatternsPage },
      { path: '/patterns/account-settings', label: 'Account Settings', Page: AccountSettingsPage },
      { path: '/patterns/access-permissions', label: 'Access & Permissions', Page: AccessPermissionsPage },
    ],
  },
  {
    title: 'Communication & Support',
    items: [
      { path: '/patterns/chat-layout', label: 'Chat Layout', Page: ChatLayoutPage },
      { path: '/patterns/feedback-card', label: 'FeedbackCard', Page: FeedbackCardPage },
      { path: '/patterns/review-and-comment', label: 'Review & Comment', Page: ReviewAndCommentPage },
      { path: '/patterns/ticket-support', label: 'Ticket Support', Page: TicketSupportPage },
    ],
  },
  {
    title: 'Marketing',
    items: [
      { path: '/patterns/blog-card', label: 'Blog Card', Page: BlogCardPage },
      { path: '/patterns/pricing-cards', label: 'Pricing Cards', Page: PricingCardsPage },
      { path: '/patterns/footer', label: 'Footer', Page: FooterPage },
    ],
  },
  {
    title: 'AI',
    items: [
      { path: '/patterns/prompt-input', label: 'PromptInput', Page: PromptInputPage },
      { path: '/patterns/assistant-response', label: 'Assistant Response', Page: AssistantResponsePage },
      { path: '/patterns/sources-and-citations', label: 'Sources & Citations', Page: SourcesAndCitationsPage },
      { path: '/patterns/plan', label: 'Plan', Page: PlanPage },
      { path: '/patterns/ai-usage', label: 'AI Usage', Page: AIUsagePage },
    ],
  },
  {
    title: 'Ecommerce',
    items: [
      { path: '/patterns/category-card', label: 'CategoryCard', Page: CategoryCardPage },
      { path: '/patterns/product-card', label: 'Product Card', Page: ProductCardPage },
      { path: '/patterns/product-detail', label: 'Product Detail', Page: ProductDetailPage },
      { path: '/patterns/sidebar-filters', label: 'Sidebar Filters', Page: SidebarFiltersPage },
      { path: '/patterns/shopping-cart', label: 'Shopping Cart', Page: ShoppingCartPage },
      { path: '/patterns/invoice', label: 'Invoice', Page: InvoicePage },
    ],
  },
]

function getGallerySection(path: string) {
  if (path.startsWith('/patterns/')) return 'patterns'
  if (path.startsWith('/blocks/')) return 'blocks'
  return 'components'
}

const galleryPages = [...navigationGroups, ...patternGroups].flatMap(({ items }) => items)
const blockPages = galleryPages.filter(({ path }) => getGallerySection(path) === 'blocks')
const componentPages = galleryPages.filter(({ path }) => getGallerySection(path) === 'components')
const landingLink = 'inline-block rounded-sm border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault px-4 py-3 text-sm font-semibold text-AccentTextFillColorPrimary hover:text-AccentTextFillColorSecondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter active:text-AccentTextFillColorTertiary'

function GalleryPageLinks({ pages }: { pages: GalleryPage[] }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-3">
      {pages.map(({ path, label }) => (
        <li key={path}><Link to={path} className={landingLink}>Explore {label}</Link></li>
      ))}
    </ul>
  )
}

function GalleryLanding({ title, pages }: { title: string; pages: GalleryPage[] }) {
  return (
    <section aria-labelledby="gallery-title">
      <h1 id="gallery-title" className="typography-title-large">{title}</h1>
      <GalleryPageLinks pages={pages} />
    </section>
  )
}

function PatternsLanding() {
  return (
    <section aria-labelledby="gallery-title">
      <h1 id="gallery-title" className="typography-title-large">Patterns</h1>
      <div className="mt-6 space-y-8">
        {patternGroups.map(({ title, items }) => (
          <section key={title}>
            <h2 className="typography-subtitle">{title}</h2>
            <GalleryPageLinks pages={items} />
          </section>
        ))}
      </div>
    </section>
  )
}

function LegacyBlockRedirect() {
  const { pathname, search, hash } = useLocation()
  return <Navigate to={{ pathname: pathname.replace(/^\/components\//i, '/blocks/'), search, hash }} replace />
}

function App() {
  const inBlocks = useMatch('/blocks/*') !== null
  const inPatterns = useMatch('/patterns/*') !== null
  const onPatternsLanding = useMatch('/patterns') !== null
  const activeSection = inPatterns ? 'patterns' : inBlocks ? 'blocks' : 'components'
  const sectionLabel = inPatterns ? 'Patterns' : inBlocks ? 'Blocks' : 'Primitives'
  const navigation = inPatterns ? patternGroups : navigationGroups.map(({ title, items }) => ({
    title,
    items: items.filter(({ path }) => getGallerySection(path) === activeSection),
  })).filter(({ items }) => items.length > 0)

  const content = (
    <ScrollView
      key={onPatternsLanding ? 'patterns-landing' : 'gallery-page'}
      aria-label="Gallery page"
      orientation="vertical"
      className="flex-1 bg-SolidBackgroundFillColorTertiary"
    >
      <main className="min-w-0 px-5 py-8 sm:px-8 md:px-10 md:py-10 lg:px-14">
        <div className="mx-auto max-w-5xl">
          <Suspense fallback={<p role="status">Loading page…</p>}>
            <Routes>
              <Route path="/" element={<Navigate to="/components" replace />} />
              <Route path="/components" element={<GalleryLanding title="Primitives" pages={componentPages} />} />
              <Route path="/blocks" element={<GalleryLanding title="Blocks" pages={blockPages} />} />
              <Route path="/patterns" element={<PatternsLanding />} />
              {galleryPages.map(({ path, Page, subroutes }) => (
                <Route key={path} path={subroutes ? `${path}/*` : path} element={<Page />} />
              ))}
              {blockPages.map(({ path, subroutes }) => {
                const legacyPath = path.replace('/blocks/', '/components/')
                return <Route key={legacyPath} path={subroutes ? `${legacyPath}/*` : legacyPath} element={<LegacyBlockRedirect />} />
              })}
              <Route path="/components/selector-bar" element={<Navigate to="/blocks/tab" replace />} />
              <Route path="*" element={<GalleryLanding title="Page not found" pages={galleryPages} />} />
            </Routes>
          </Suspense>
        </div>
      </main>
    </ScrollView>
  )

  return (
    <div className="flex h-dvh flex-col">
      <GalleryNavbar activeSection={activeSection} />
      <NavigationView.Root
        label={sectionLabel}
        className="flex-1"
        header={<span className="typography-body-strong">Browse {sectionLabel.toLowerCase()}</span>}
        navigation={navigation.map(({ title, items }) => (
          <NavigationView.Group key={title} label={title}>
            {items.map(({ path, label, subroutes }) => (
              <NavigationView.Item key={path} to={path} end={!subroutes}>{label}</NavigationView.Item>
            ))}
          </NavigationView.Group>
        ))}
      >
        {content}
      </NavigationView.Root>
    </div>
  )
}

export default App
