---
name: winui-react-components
description: Build or revise WinUI-inspired React components, icons, gallery examples, and gallery navigation in this repository using the user's designs, Fluent guidance, and the project's XAML-named Tailwind color tokens.
---

# WinUI React Components

Apply this skill within the WinUI repository. Use React, TypeScript, Tailwind CSS, and Motion via `motion/react`. Use the user's designs and interaction states as the source of truth. Consult the [WinUI 3 controls and Gallery](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/) for Windows design patterns.

## Intake and review

- Before starting a component, feature, or page section, get the user's brief, relevant data, and reference images. Ask only for inputs they have yet to provide and wait for the missing inputs before building the affected part. If an icon reference is missing, propose a name such as `ChevronDownIcon` for a dropdown trigger and ask for an asset URL or reference image when needed.
- Build one component at a time as requested. Add its variations and states to the gallery and review with the user whether the component meets the requirements. Incorporate their corrections and get their approval before moving on to the next component.
- Keep changes scoped to the requested component and its gallery example. Preserve every other component's code, public API, behavior, and appearance, including when adding an approved shared token.

## Component references

- Open the Figma link the user supplied. Use its visual examples for appearance, variants, and states. Adapt any component description and usage guidance into the gallery page, and link to the relevant Figma reference.
- If the link opens a page with several components, use Figma **Find** with **This page** selected. Search for the component name, select the heading or frame in the results, then zoom and pan through the examples and their labels. Start with a direct component node when provided. If the connector cannot read the file, open the link for visual review in the browser. View access is sufficient for this workflow.
- Find the corresponding control in WinUI Gallery independently. Use its interactive sample or the official [WinUI Gallery sample source](https://github.com/microsoft/WinUI-Gallery/tree/main/WinUIGallery/Samples) to confirm the supported styles, interaction, and intended use. Link to the specific control sample from its gallery page.

## Windows 11 design principles

Use these Fluent design principles when choosing visual details and interaction behavior for a component. Apply them within the user's design, approved tokens, and project conventions. Use the gallery to review the relevant principles across the component's approved variants and supported states. [Windows 11 design principles on Microsoft Learn](https://learn.microsoft.com/en-us/windows/apps/design/design-principles)

- **Effortless.** Make the primary action easy to find and use. Provide immediate, clear feedback and follow the control's expected keyboard interaction.
- **Calm.** Let the content and primary action lead. Use quieter surfaces and secondary treatments while keeping text and focus indicators easy to see.
- **Personal.** Honor supported preferences such as theme and reduced motion. Let content adapt to available space and text size while keeping controls usable.
- **Familiar.** Follow established Windows and project conventions for control labels, placement, and behavior, including focus and dismissal where applicable.
- **Complete + Coherent.** Keep naming, sizing, visual treatment, and state feedback consistent with related controls across supported layouts and input methods. Review relevant states such as hover, pressed, focus, selected, and disabled in the gallery.

### Signature experiences and design guidelines

When choosing a visual treatment, interaction, layout, or UI copy for a component or app surface, use the relevant [Windows app design guidelines](references/windows-design-guidelines.md). The guide includes the seven Windows 11 signature experiences and the Fluent guidance for commands, haptics, layout, navigation, usability, widgets, and writing.

## Theme and visual props

- Use the [4 px spacing grid](references/windows-design-guidelines.md#spacing-and-gutters) for gaps, gutters, padding, and explicit layout sizes. Reuse the project's Tailwind spacing scale and approved size tokens.
- Use the [WinUI typography scale](references/windows-design-guidelines.md#typography) for component and gallery text. Choose the style by the text's role and apply its font size, line height, and weight together.
- Use the approved WinUI 3 colors in [src/winui-colors.css](../../../src/winui-colors.css) for component variants and states. Preserve the exact case and spelling of XAML color keys, such as `TextFillColorPrimary` and `SolidBackgroundFillColorQuarternary`. Use the same utility in Light and Dark. The stylesheet supplies both values and preserves alpha. Keep the web palette independent of Windows personalization settings. If a component needs a color or design value outside the approved tokens, ask the user for the value and intended use before adding it.
- Use the fixed WinUI Gallery blue palette in `AccentTextFillColor*` for link text. Use `Primary` or `Secondary` for rest and hover, `Tertiary` only while pressed, and `Disabled` for disabled links.
- Use `TextOnAccentFillColor*` for text on accent-colored controls and fills. Use `Primary` for rest and hover, `Secondary` only while pressed, `Disabled` for disabled controls, and `SelectedText` for highlighted text in text inputs.
- Map component props and states to complete Tailwind class names, such as `text-TextFillColorPrimary` and `hover:bg-ControlFillColorSecondary`. Share class names where they express the same styling rule. See [Tailwind theme variables](https://tailwindcss.com/docs/theme) and [class detection](https://tailwindcss.com/docs/detecting-classes-in-source-files#dynamic-class-names).
- Where applicable, expose separate typed props for `variant` (visual treatment such as `outline`, `solid`, or `flat`) and `color` (semantic role such as `warning` or `success`). Use the options approved for that component. Use shadcn/ui or ReUU for reference when their variant patterns fit.
- Give reusable components a typed `size` prop with lowercase values where sizing applies. Use 24 px for `xsmall`, 28 px for `small`, 32 px for `medium`, and 40 px for `large`. Reuse the shared height tokens and choose the typography and padding for the component and size. Compound parts can inherit size from their root. [Shared control sizes](../../../src/index.css)

## Component implementation

- Keep component-specific Tailwind classes and state styling inside the component's `.tsx` file. Reserve stylesheets for shared tokens and global styles.
- Define class variants and defaults with `cva` from `class-variance-authority`. Derive the style props with `VariantProps` and merge the generated classes with the caller's `className` using `cn` from the `cn` package. Keep variant names lowercase and Tailwind classes statically discoverable.
- For animated interactions, use the [Windows motion and easing reference](references/windows-motion.md) to choose the transition by purpose and review it in the component gallery.
- Keep props, event callbacks, and shared state type-safe. Prefer controlled APIs for state a caller needs to own, such as `value` with `onValueChange` or `open` with `onOpenChange`.
- Use the Compound Component pattern for multipart controls. Expose meaningful parts such as `Root`, `Trigger`, and `Content` or `Panel`. The root coordinates shared state and behavior through primitive state or React context, and callers compose the parts as children. A simple native button can stay a single component. If a reference component has a different interaction model, build the required structure and reuse suitable primitives for its parts. See the Accordion examples in [Base UI](https://base-ui.com/react/components/accordion#anatomy), [Radix UI](https://www.radix-ui.com/primitives/docs/components/accordion#anatomy), and [shadcn/ui](https://ui.shadcn.com/docs/components/base/accordion#composition).
- Prefer native elements for simple controls and Base UI primitives where they fit keyboard navigation, focus management, and overlays. When composing a primitive with a custom element, pass its received props and ref through to the element. Verify applicable keyboard and focus behavior, accessible names, and reduced motion. For animated overlays, let Motion finish the exit before the popup unmounts. See [Base UI composition](https://base-ui.com/react/handbook/composition) and [Motion integration](https://base-ui.com/react/handbook/animation).
- Consider rendering and interaction cost. Use `useMemo` or `useCallback` only for a concrete need, such as avoiding an expensive recalculation or supplying a stable reference to a consumer that relies on it.

## Project layout and gallery

- Keep primitive controls in `src/components/primitives/`, compound controls in `src/components/blocks/`, and icons in `src/components/icons/`. Use the `@/` alias rooted at `src/` for imports across directories and in gallery code examples. Give each component gallery page its own folder under `src/pages/` with two files. Put the rendering and interactions in `<Component>Page.tsx` and the typed example data in `<component>PageData.ts`, including applicable variants, states, sizes, source links, and code examples.
- Use React Router (the `react-router` package) for all application routes and internal page navigation. Derive the current page and active navigation item from the router location.
- The home page has a sidebar linking to every built component. Give each gallery page its own route and interactive examples of its approved variants, colors, sizes, and states as applicable. Keep the sidebar a semantic navigation list with `ul` and `li`. Use `NavLink` for its route links, `Link` for other internal links, and `useNavigate` for programmatic navigation. Keep custom navigation components wired to React Router.
- Show variants or colors and their relevant states together in a comparison grid. Give sizes their own section and use the component's default variant for every size. Keep both comparisons directly visible and adapt the layout to narrow screens.
- Use the production component for gallery previews. Keep examples intended for interaction operable by mouse and keyboard. For visual-only states, share the component's state styles through a preview attribute such as `data-preview-state` and use an `inert` wrapper so the samples stay out of the tab order. Use the real disabled prop for the disabled sample.

## Patterns

- When building a Pattern, look for opportunities to use a brief, subtle animation wherever it helps clarify a state change or acknowledge an action. A short fade when a panel opens or a small transition when the selection changes is often enough. Follow the [Windows motion and easing reference](references/windows-motion.md), honor reduced-motion preferences, and keep the resulting state clear with motion reduced.
- Use these references for inspiration when composing Pattern components and designing interactions. Adapt examples to the gallery's WinUI primitives, tokens, and interaction conventions. [shadcn/ui](https://ui.shadcn.com/) · [ReUI](https://reui.io/) · [shadcn.io](https://www.shadcn.io/) · [Kibo UI Patterns](https://www.kibo-ui.com/patterns)

## Icons

- Use PascalCase with the `[IconName]Icon` pattern for each icon's file name and named React export. For example, use `CheckIcon.tsx` and export `CheckIcon`. Reuse one component for each glyph across gallery examples. [CheckIcon source](../../../src/components/icons/CheckIcon.tsx)
- Let monochrome icons inherit the control's state color through `currentColor`. Hide decorative icons from assistive technology when there is a text label and give icon-only controls an accessible name.
- Button exposes `startIcon` and `endIcon` for logical placement before and after the label. Its icon slots follow the control size. The gallery uses `CheckIcon` for both placements and for the size comparison.
- For animated icons, follow the [Motion SVG icon guide](references/animated-icons.md).
- Follow the supplied icon reference. For Windows system glyphs, use the [Segoe Fluent Icons lookup](references/windows-design-guidelines.md#segoe-fluent-icons) to match the glyph to the requested action. For web SVG icons, consult the [Fluent System Icons for React catalog](references/windows-design-guidelines.md#fluent-system-icons-for-react). Windows-inspired icons can use overlapping shapes in multiple shades of one hue, as in the green Excel icon, or monochrome line art, as in the Windows Wi-Fi and Bluetooth settings icons.

## Verification and approved example

- Run `npm run build` and `npm run lint` for component changes. Verify the sidebar link and active state, the applicable variants and sizes, the control's keyboard and focus behavior, and the gallery layout on desktop and a narrow viewport. Measure rendered heights when sizes have explicit pixel targets.
- Button is an approved reference for a simple native control. It uses the Standard, Accent, and Subtle variants with Rest, Hover, Pressed, Disabled, and Focus previews. Its default is Standard at `medium`, and its `xsmall` size uses 12 px type with a 16 px line height. Use the implementation and gallery as examples. [Button source](../../../src/components/primitives/Button.tsx) · [Gallery page](../../../src/pages/button/ButtonPage.tsx) · [Gallery data](../../../src/pages/button/buttonPageData.ts)
