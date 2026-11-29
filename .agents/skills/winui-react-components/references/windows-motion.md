# Windows motion and easing

Use motion to show how input changes the interface, preserve context across transitions, and draw attention to meaningful feedback. Choose a transition by its purpose and match comparable interactions in the project. [Motion in Windows](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/motion)

## Motion principles

- **Connected.** Keep an item visually identifiable when it moves, resizes, or expands into another surface. Preserve a clear relationship between its start and end states.
- **Consistent.** Use matching directions, durations, and easing for comparable surfaces opened from the same kind of trigger.
- **Responsive.** Acknowledge input promptly. Keep rapid toggles, dismissals, and reversals aligned with the current interaction state.
- **Delightful.** Use brief, purposeful motion to reinforce a meaningful action or state change.
- **Resourceful.** Reuse the project's existing controls and transitions when they already express the intended behavior. Use WinUI patterns as a reference for new interactions.

## Animation properties

| Purpose | Definition | Easing | Duration | Properties |
| --- | --- | --- | --- | --- |
| Direct Entrance | Fast in | `cubic-bezier(0, 0, 0, 1)` | 167, 250, or 333 ms | Position, scale, rotation |
| Existing Elements | Point to point | `cubic-bezier(0.55, 0.55, 0, 1)` | 167, 250, or 333 ms | Position, scale, rotation |
| Direct Exit | Fast out | `cubic-bezier(0, 0, 0, 1)` | 167 ms | Position, scale, rotation. Always combine with a fade out. |
| Gentle Exit | Soft out | `cubic-bezier(1, 0, 1, 1)` | 167 ms | Position, scale |
| Bare Minimum | Fade in or out | `linear` | 83 ms per fade | Opacity |
| Strong Entrance | Elastic in, three segments | See below | See below | Position, scale |

Use the Strong Entrance segments in order. Take the position or scale values from the component's design.

| Strong Entrance segment | Easing | Duration |
| --- | --- | --- |
| Keyframe 1 | `cubic-bezier(0.85, 0, 0, 1)` | 167 ms |
| Keyframe 2 | `cubic-bezier(0.85, 0, 0.75, 1)` | 167 ms |
| Keyframe 3 | `cubic-bezier(0.85, 0, 0, 1)` | 333 ms |

## Component patterns

- **Page transitions.** Keep the direction of travel consistent with where the user came from and where they are going. [WinUI page transitions](https://learn.microsoft.com/en-us/windows/apps/develop/motion/page-transitions)
- **Connected animations.** Link a selected element to its focused representation so context carries across surfaces. In React, use a shared `layoutId` when both representations should look like the same item. [WinUI connected animation](https://learn.microsoft.com/en-us/windows/apps/develop/motion/connected-animation) [Motion layout animation](https://motion.dev/docs/react-layout-animations)
- **Animated icons.** Follow the [Motion SVG icon guide](animated-icons.md) for interaction states, SVG variants, and reduced motion.

## Applying the timing in Motion for React

- Use `type: "tween"` for these curves. Convert milliseconds to seconds for `duration` and pass the four Bézier numbers as an `ease` tuple. A 167 ms Direct Entrance uses `{ type: "tween", duration: 0.167, ease: [0, 0, 0, 1] }`. Pass `"linear"` for the opacity-only fade. [Motion transitions](https://motion.dev/docs/react-transitions)
- For Strong Entrance, use an initial value and three target keyframes with the listed segment easing tuples. The total duration is `0.667` seconds and the normalized `times` are `[0, 167 / 667, 334 / 667, 1]`. [Motion keyframe timing](https://motion.dev/docs/react-transitions#times)
- For an animated overlay, use the applicable project presence mechanism so the element stays mounted until the exit completes. Run the opacity fade alongside the transform for Direct Exit. [Motion exit animations](https://motion.dev/docs/react-animate-presence)
- Honor the project's root `MotionConfig reducedMotion="user"`. Check that states stay clear when transform and layout animation are disabled. Use a brief opacity change or an immediate state change as appropriate. [Motion reduced-motion configuration](https://motion.dev/docs/react-motion-config#reducedmotion)
