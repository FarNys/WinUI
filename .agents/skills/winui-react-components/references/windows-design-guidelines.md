# Windows app design guidelines

Apply the guidance relevant to the requested component or surface alongside the user's design and approved project tokens. Use the same considerations to review its gallery examples and supported states. [Windows app design guidelines on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/guidelines-overview)

- **Color.** Use approved semantic tokens to establish hierarchy and emphasize meaningful actions or states. Pair color with a visible cue such as text, a checkmark, or a focus outline when color carries meaning. [Color guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/color)
- **Commanding.** Make the primary command easy to find and label it with the action it performs. Keep related commands together and use the project's established overflow pattern for secondary actions when space is limited. [Commanding guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/basics/commanding-basics)
- **Elevation.** Use surface separation and approved borders or shadows to show which content sits above the base surface, such as an open flyout. [Elevation guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/layering)
- **Geometry.** Use approved spacing, corner radii, and size tokens to align adjacent controls and make nested surfaces feel related. [Geometry guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/geometry)
- **Haptics.** When the experience calls for tactile feedback and the input device and host support it, tie it to a meaningful action or state change. Keep the interaction understandable with the same visible feedback on devices without haptics. [Haptics guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/haptics)
- **Iconography.** Use recognizable symbols for actions and navigation. Keep related glyphs consistent in weight and scale, following the supplied asset references. [Iconography guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/iconography/) [Segoe Fluent Icons lookup](#segoe-fluent-icons) [Fluent System Icons for React](#fluent-system-icons-for-react)
- **Layout.** Use shared spacing and alignment to show which items belong together. Check that labels, controls, and focus order remain usable when content grows or the available width narrows. [Layout guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/layout/)
- **Materials.** Where the design calls for a material, use it to clarify the surface's role. With an approved treatment, consider Acrylic for transient overlays and Mica for long-lived base surfaces. Check text readability over the material. [Acrylic and Mica on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/get-started/best-practices) [Fluent materials on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/materials)
- **Motion.** Use direct transitions to acknowledge input, explain an opening or closing surface, or preserve orientation during navigation. Keep state changes clear with reduced motion enabled. [Windows motion and easing](windows-motion.md) [Motion guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/motion)
- **Navigation.** Use the project's established navigation pattern, show the current destination, and keep Back behavior predictable where applicable. Give destination lists a logical keyboard order. [Navigation guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/basics/navigation-basics)
- **Typography.** Use approved type styles to distinguish labels, values, and supporting text. Check legibility and allow meaningful text to wrap where space is constrained. [Typography guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/typography)
- **Usability.** Make actions and states recognizable. In the gallery, verify applicable keyboard behavior, visible focus, accessible names and states, and readable contrast. [Usability guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/usability/)
- **Widgets.** For a requested widget, make the most important information readable at a glance and expose the action the user is most likely to need. The Windows Widgets Board has its own layouts and interactions. [Widgets guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/widgets/)
- **Writing.** Use short, familiar labels and consistent terms for the same action. Make errors and empty states explain what happened or what the user can do next when a next step exists. [Writing guidance on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/style/writing-style)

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
