import type { ComponentPropsWithRef } from 'react'

// WinUI Gallery CheckMark (Segoe Fluent Icons U+E73E), centered in a 16 px viewBox.
// https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/Iconography/IconsData.json#L677
export function CheckIcon({ filled = false, ...props }: ComponentPropsWithRef<'svg'> & { filled?: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        stroke={filled ? 'currentColor' : undefined}
        strokeWidth={filled ? 0.75 : undefined}
        d="M2 8.25
          Q2 8.04688 2.14844 7.89844 Q2.29688 7.75 2.5 7.75 Q2.70312 7.75 2.85156 7.89844
          L6 11.03906 13.14844 3.89844
          Q13.29688 3.75 13.5 3.75 Q13.70312 3.75 13.85156 3.89844
          Q14 4.04688 14 4.25 Q14 4.45312 13.85156 4.60156
          L6.35156 12.10156
          Q6.20312 12.25 6 12.25 Q5.79688 12.25 5.64844 12.10156
          L2.14844 8.60156 Q2 8.45312 2 8.25Z"
      />
    </svg>
  )
}
