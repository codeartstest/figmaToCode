import type { SVGProps } from 'react';

/**
 * Theme-aware inline icon components.
 *
 * These reuse the EXACT path artwork from the Figma-exported SVGs in
 * `src/assets/figma/` (icon-sun.svg, icon-moon.svg, logo-mark-chart-network.svg,
 * icon-check-circle.svg) but render `stroke="currentColor"` instead of the
 * baked-in Figma hex. Rationale:
 *
 *  - Perfect contrast in BOTH light and dark themes (the icon inherits the
 *    surrounding text color, which the theme already guarantees to be AA).
 *  - No `vite-plugin-svgr` dependency and no asset-import edge-cases under
 *    Vitest/jsdom.
 *  - Idiomatic React + MUI (color driven by `sx`/`color`, no CSS files).
 *
 * The original .svg files remain in `src/assets/figma/` as the source of truth
 * for the artwork and for any future `<img>` use (e.g. the PNG team avatars).
 */

export function SunIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M9 1.5V3M9 15V16.5M3.7 3.7L4.75 4.75M13.25 13.25L14.3 14.3M1.5 9H3M15 9H16.5M4.75 13.25L3.7 14.3M14.3 3.7L13.25 4.75M12 9C12 10.66 10.66 12 9 12C7.34 12 6 10.66 6 9C6 7.34 7.34 6 9 6C10.66 6 12 7.34 12 9Z"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MoonIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M14.45 12.97C15.22 11.92 15.67 10.67 15.74 9.36C15.76 9.06 15.39 8.9 15.14 9.06C14.27 9.6 13.25 9.83 12.24 9.72C11.23 9.6 10.29 9.15 9.57 8.43C8.85 7.71 8.4 6.77 8.28 5.76C8.16 4.75 8.4 3.73 8.93 2.86C9.1 2.61 8.94 2.24 8.63 2.26C7.33 2.33 6.08 2.78 5.02 3.55C3.97 4.31 3.16 5.37 2.69 6.59C2.23 7.81 2.12 9.13 2.4 10.41C2.67 11.68 3.3 12.85 4.23 13.77C5.15 14.7 6.32 15.33 7.59 15.6C8.87 15.87 10.19 15.77 11.41 15.3C12.63 14.84 13.69 14.03 14.45 12.97Z"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function LogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M7.65 4.47L8.69 6.03M8.26 7.46L6.32 8.29M11.67 2.33L8.13 3.22M1.75 1.75V11.08C1.75 11.39 1.87 11.69 2.09 11.91C2.31 12.13 2.61 12.25 2.92 12.25H12.25M8.17 3.5C8.17 4.14 7.64 4.67 7 4.67C6.36 4.67 5.83 4.14 5.83 3.5C5.83 2.86 6.36 2.33 7 2.33C7.64 2.33 8.17 2.86 8.17 3.5ZM10.5 7C10.5 7.64 9.98 8.17 9.33 8.17C8.69 8.17 8.17 7.64 8.17 7C8.17 6.36 8.69 5.83 9.33 5.83C9.98 5.83 10.5 6.36 10.5 7ZM6.42 8.75C6.42 9.39 5.89 9.92 5.25 9.92C4.61 9.92 4.08 9.39 4.08 8.75C4.08 8.11 4.61 7.58 5.25 7.58C5.89 7.58 6.42 8.11 6.42 8.75Z"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CheckCircleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M9.08 4.17C9.27 5.1 9.14 6.07 8.7 6.92C8.26 7.76 7.54 8.43 6.67 8.82C5.8 9.2 4.82 9.27 3.9 9.02C2.98 8.77 2.18 8.21 1.62 7.43C1.06 6.66 0.79 5.72 0.84 4.77C0.89 3.82 1.27 2.91 1.91 2.2C2.55 1.5 3.41 1.03 4.35 0.88C5.29 0.73 6.26 0.91 7.08 1.39M3.75 4.58L5 5.83L9.17 1.67"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </svg>
  );
}