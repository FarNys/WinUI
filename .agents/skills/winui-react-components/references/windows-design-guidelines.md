# Windows app design guidelines

Apply the guidance relevant to the requested component or surface alongside the user's design and approved project tokens. Use the same considerations to review its gallery examples and supported states. [Windows app design guidelines on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/guidelines-overview)

- **Color.** Use approved semantic tokens to establish hierarchy and emphasize meaningful actions or states. Pair color with a visible cue such as text, a checkmark, or a focus outline when color carries meaning. [Color guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/color)
- **Commanding.** Make the primary command easy to find and label it with the action it performs. Keep related commands together and use the project's established overflow pattern for secondary actions when space is limited. [Commanding guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/basics/commanding-basics)
- **Elevation.** Use surface separation and approved borders or shadows to show which content sits above the base surface, such as an open flyout. [Elevation guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/layering)
- **Geometry.** Use approved spacing, corner radii, and size tokens to align adjacent controls and make nested surfaces feel related. [Geometry guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/geometry) [Spacing and gutters](#spacing-and-gutters)
- **Haptics.** When the experience calls for tactile feedback and the input device and host support it, tie it to a meaningful action or state change. Keep the interaction understandable with the same visible feedback on devices without haptics. [Haptics guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/haptics)
- **Iconography.** Use recognizable symbols for actions and navigation. Keep related glyphs consistent in weight and scale, following the supplied asset references. [Iconography guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/iconography/) [Segoe Fluent Icons lookup](#segoe-fluent-icons) [Fluent System Icons for React](#fluent-system-icons-for-react)
- **Layout.** Use shared spacing and alignment to show which items belong together. Check that labels, controls, and focus order remain usable when content grows or the available width narrows. [Layout guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/layout/) [Spacing and gutters](#spacing-and-gutters)
- **Materials.** Where the design calls for a material, use it to clarify the surface's role. With an approved treatment, consider Acrylic for transient overlays and Mica for long-lived base surfaces. Check text readability over the material. [Acrylic and Mica on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/get-started/best-practices) [Fluent materials on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/materials)
- **Motion.** Use direct transitions to acknowledge input, explain an opening or closing surface, or preserve orientation during navigation. Keep state changes clear with reduced motion enabled. [Windows motion and easing](windows-motion.md) [Motion guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/motion)
- **Navigation.** Use the project's established navigation pattern, show the current destination, and keep Back behavior predictable where applicable. Give destination lists a logical keyboard order. [Navigation guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/basics/navigation-basics)
- **Typography.** Use approved type styles to distinguish labels, values, and supporting text. Check legibility and allow meaningful text to wrap where space is constrained. [WinUI typography scale](#typography)
- **Usability.** Make actions and states recognizable. In the gallery, verify applicable keyboard behavior, visible focus, accessible names and states, and readable contrast. [Usability guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/usability/)
- **Widgets.** For a requested widget, make the most important information readable at a glance and expose the action the user is most likely to need. The Windows Widgets Board has its own layouts and interactions. [Widgets guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/widgets/)
- **Writing.** Use short, familiar labels and consistent terms for the same action. Make errors and empty states explain what happened or what the user can do next when a next step exists. [Writing guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/style/writing-style)

## Spacing and gutters

Base spacing and explicitly set layout dimensions on a 4 px grid. Use consistent gaps and gutters to group related items, and align inset content with the surface's corner treatment. The WinUI Gallery values below are in effective pixels (epx). In the web project, use them as CSS-pixel targets at the default scale. [WinUI Gallery spacing reference](https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/Spacing/SpacingPage.xaml)

| WinUI value | Use |
| --- | --- |
| 4 epx | Tight spacing in compact layouts. |
| 8 epx | Gap between neighboring controls or between a control and its label. |
| 12 epx | Gap from a header to its control, from text to a surface edge, or between text blocks. |
| 16 epx | Inner padding for lists and cards. |
| 24 epx | Gap between sections within the content area. |
| 36 epx | Page padding. |
| 48 epx | Gap between titled page sections. |

Use Tailwind `gap-*` utilities for spacing between siblings and `p-*` utilities for inner padding. With Tailwind's default 4 px step at a 16 px root size, `gap-2` gives an 8 px control gap and `p-4` gives a 16 px card inset. Follow the supplied design for responsive adjustments and use the same grid at each breakpoint.

## Typography

Use Body for default UI text, Caption for secondary details, and Body Large when the design calls for larger body text. Use the Strong variant for emphasis at the same size. Choose from Subtitle, Title, Title Large, and Display according to the visual hierarchy. Keep HTML heading levels aligned with the document structure.

Use Segoe UI Variable where available and use the project's font fallback for unsupported scripts or platforms. Small, Text, and Display are optical variants. Map Regular to CSS weight `400` and SemiBold to `600`. Treat effective pixels (epx) as CSS-pixel targets at the default scale. Reuse Tailwind typography utilities when their size and line height match the selected style. [Windows typography guidance](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/typography#type-ramp) [WinUI XAML style keys](https://github.com/microsoft/microsoft-ui-xaml/blob/main/controls/dev/CommonStyles/TextBlock_themeresources.xaml)

| Style | Segoe UI Variable | Size / line height | XAML style key |
| --- | --- | --- | --- |
| Caption | Small, Regular | 12 / 16 epx | `CaptionTextBlockStyle` |
| Body | Text, Regular | 14 / 20 epx | `BodyTextBlockStyle` |
| Body Strong | Text, SemiBold | 14 / 20 epx | `BodyStrongTextBlockStyle` |
| Body Large | Text, Regular | 18 / 24 epx | `BodyLargeTextBlockStyle` |
| Body Large Strong | Text, SemiBold | 18 / 24 epx | `BodyLargeStrongTextBlockStyle` |
| Subtitle | Display, SemiBold | 20 / 28 epx | `SubtitleTextBlockStyle` |
| Title | Display, SemiBold | 28 / 36 epx | `TitleTextBlockStyle` |
| Title Large | Display, SemiBold | 40 / 52 epx | `TitleLargeTextBlockStyle` |
| Display | Display, SemiBold | 68 / 92 epx | `DisplayTextBlockStyle` |

## Segoe Fluent Icons

Look up Windows system glyphs by their descriptive name or hexadecimal Unicode code point. Compare the screenshot preview with the supplied design and record the name and code point when proposing a match, such as `ChevronDown` (`U+E70D`). Use the screenshot as a visual reference for the project's approved icon asset. [Microsoft Learn glyph list](https://learn.microsoft.com/en-us/windows/apps/design/iconography/segoe-fluent-icons-font#icon-list)

When rendering a glyph directly from the font, verify that the intended version of Segoe Fluent Icons contains the code point on supported systems. For a directional glyph, check whether the catalog has a mirrored form for right-to-left layouts. [Microsoft Learn font guidance](https://learn.microsoft.com/en-us/windows/apps/design/iconography/segoe-fluent-icons-font)

## Fluent System Icons for React

Use Microsoft's Fluent System Icons catalog to find a React SVG icon that matches the supplied design. Check the exact component export, approved size, and available treatments such as Regular or Filled. [Fluent React icon catalog](https://microsoft.github.io/fluentui-system-icons/?path=/docs/icons-catalog--docs)

Import the selected component by name from `@fluentui/react-icons`. Use a sized export when the design calls for that specific size, or use the resizable export with the project's size token. [Microsoft package documentation](https://github.com/microsoft/fluentui-system-icons/blob/main/packages/react-icons/README.md)

```tsx
import { AccessTime24Filled } from "@fluentui/react-icons";

<AccessTime24Filled aria-hidden="true" />
```

For a requested icon animation, use the [Motion SVG icon guide](animated-icons.md).
