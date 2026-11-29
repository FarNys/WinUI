# Animated icons

Build animated WinUI icons from the supplied SVG artwork using `motion/react` for the full animation. Use Animate UI's Lucide examples to study how a single trigger coordinates SVG groups and paths. The approved icon, interaction, and project timing guide define the result. [Animate UI Lucide examples](https://animate-ui.com/docs/icons/lucide-icons) [Windows motion and easing](windows-motion.md)

## Choose the interaction

- Use an animated icon to acknowledge an action or make a control's visual state change easier to recognize. Good candidates include a disclosure chevron, a toggle indicator, and a navigation icon that responds to selection. Keep feedback brief and limit simultaneous icon motion on the same surface.
- Drive the transition from the host control's real state, such as expanded, selected, or pressed. For a hover effect on a button or navigation item, use the full control as the trigger. Keep activation and focus feedback available to keyboard users. Treat continuous playback and standalone illustrations as separate animation use cases. [WinUI AnimatedIcon guidance](https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/animated-icon)
- Give an icon-only control an accessible name. When the control already communicates the icon's meaning, mark the SVG as decorative. Expose the actual state through the control, such as `aria-expanded` on a disclosure button.

## Build the SVG animation

- Use `motion.svg` for the icon and animate only the parts that need to move. Use `motion.g` for shapes that rotate or translate together and `motion.path` or `motion.circle` for independently moving parts. Keep static parts as regular SVG elements. Preserve the approved geometry, `viewBox`, and color treatment.
- Define typed `Variants` beside the icon. Use shared state names so one state change can drive several parts while each part controls its own keyframes, timing, and easing. Reuse the project's icons and motion patterns where they fit.
- Set the pivot from the artwork when a group needs a specific rotation origin. When morphing a path's `d`, use paths with matching SVG command types and counts. Check any clipping at the largest transform and verify the icon settles correctly when the control changes state quickly. [Motion SVG animation](https://motion.dev/docs/react-svg-animation)
- Honor the project's reduced-motion setting. Keep the correct final pose and state indicator visible. For path morphs and other SVG attribute animations, use `useReducedMotion` to apply the target immediately when the root configuration does not suppress that animation. [Motion reduced-motion configuration](https://motion.dev/docs/react-motion-config#reducedmotion) [Motion useReducedMotion](https://motion.dev/docs/react-use-reduced-motion)

## Motion example

This disclosure glyph takes its state from the parent control. The SVG state selects the variant on the rotating group. `initial={false}` renders the correct initial pose when the host is already expanded.

```tsx
import { motion, type Variants } from "motion/react";

const chevronVariants = {
  collapsed: { rotate: 0 },
  expanded: { rotate: 180 },
} satisfies Variants;

export function DisclosureIcon({ expanded }: { expanded: boolean }) {
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width={24}
      height={24}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      initial={false}
      animate={expanded ? "expanded" : "collapsed"}
    >
      <motion.g
        variants={chevronVariants}
        transition={{ type: "tween", duration: 0.167, ease: [0.55, 0.55, 0, 1] }}
      >
        <path d="M6 9 L12 15 L18 9" />
      </motion.g>
    </motion.svg>
  );
}
```

Review normal, active, and applicable hover, focus, and reduced-motion states in the component gallery. Check that the icon remains legible in its static state and that returning to the previous control state restores its matching pose.
