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

export function TrendingUpIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M22.0009 13V7.00098H16.0004M22.0009 7.00098L13.5002 15.4996L8.49979 10.5004L1.99927 16.9994"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ShieldCheckIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M9.00023 11.9993L11 13.9994L14.9996 9.99928M19.9991 12.9998C19.9991 18 16.4995 20.5001 12.3399 21.9501C12.1221 22.0239 11.8855 22.0204 11.67 21.9401C7.50038 20.5001 4.00073 18 4.00073 12.9998V5.9996C4.00073 5.73438 4.10608 5.48002 4.2936 5.29247C4.48111 5.10493 4.73544 4.99957 5.00063 4.99957C7.00043 4.99957 9.50018 3.79953 11.24 2.27948C11.4518 2.09847 11.7213 1.99902 11.9999 1.99902C12.2786 1.99902 12.548 2.09847 12.7599 2.27948C14.5097 3.80953 16.9994 4.99957 18.9992 4.99957C19.2644 4.99957 19.5188 5.10493 19.7063 5.29247C19.8938 5.48002 19.9991 5.73438 19.9991 5.9996V12.9998Z"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ChartNetworkFeatureIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M13.1099 7.66406L14.8899 10.3361M14.1619 12.7881L10.8379 14.2121M19.9999 4L13.9399 5.515M3 3V19C3 19.5304 3.21071 20.0391 3.58579 20.4142C3.96086 20.7893 4.46957 21 5 21H21M14 6C14 7.10457 13.1046 8 12 8C10.8954 8 10 7.10457 10 6C10 4.89543 10.8954 4 12 4C13.1046 4 14 4.89543 14 6ZM18 12C18 13.1046 17.1046 14 16 14C14.8954 14 14 13.1046 14 12C14 10.8954 14.8954 10 16 10C17.1046 10 18 10.8954 18 12ZM11 15C11 16.1046 10.1046 17 9 17C7.89543 17 7 16.1046 7 15C7 13.8954 7.89543 13 9 13C10.1046 13 11 13.8954 11 15Z"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MailIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M18.334 5.83373L10.8409 10.6058C10.5866 10.7534 10.2978 10.8312 10.0038 10.8312C9.70971 10.8312 9.42089 10.7534 9.16662 10.6058L1.66602 5.83373M3.33282 3.33398H16.6672C17.5878 3.33398 18.334 4.0801 18.334 5.00048V14.9995C18.334 15.9199 17.5878 16.666 16.6672 16.666H3.33282C2.41227 16.666 1.66602 15.9199 1.66602 14.9995V5.00048C1.66602 4.0801 2.41227 3.33398 3.33282 3.33398Z"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PhoneCallIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M10.8334 1.66602C12.8227 1.66602 14.7305 2.45625 16.1371 3.86289C17.5438 5.26953 18.334 7.17733 18.334 9.16662M10.8334 4.99962C11.9386 4.99962 12.9985 5.43864 13.7799 6.2201C14.5614 7.00157 15.0004 8.06146 15.0004 9.16662M11.5268 13.807C11.6989 13.886 11.8928 13.9041 12.0766 13.8582C12.2603 13.8123 12.423 13.7052 12.5377 13.5545L12.8336 13.1669C12.9888 12.9599 13.1902 12.7919 13.4216 12.6762C13.653 12.5605 13.9083 12.5002 14.167 12.5002H16.6672C17.1093 12.5002 17.5332 12.6758 17.8458 12.9884C18.1584 13.301 18.334 13.725 18.334 14.167V16.6672C18.334 17.1093 18.1584 17.5332 17.8458 17.8458C17.5332 18.1584 17.1093 18.334 16.6672 18.334C12.6886 18.334 8.87304 16.7535 6.05977 13.9403C3.24649 11.127 1.66602 7.31138 1.66602 3.33282C1.66602 2.89075 1.84162 2.4668 2.15421 2.15421C2.4668 1.84162 2.89075 1.66602 3.33282 1.66602H5.83302C6.27508 1.66602 6.69903 1.84162 7.01162 2.15421C7.32421 2.4668 7.49982 2.89075 7.49982 3.33282V5.83302C7.49982 6.09178 7.43957 6.34699 7.32385 6.57843C7.20812 6.80988 7.04011 7.0112 6.8331 7.16646L6.44306 7.45898C6.29007 7.5758 6.18223 7.74199 6.13787 7.92931C6.0935 8.11663 6.11536 8.31353 6.19971 8.48656C7.3387 10.8 9.21197 12.6709 11.5268 13.807Z"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MapPinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M10.5008 18.1667C12.0506 16.8283 16.666 12.4945 16.666 8.3333C16.666 6.56503 15.9637 4.86918 14.7136 3.61882C13.4634 2.36846 11.7679 1.66602 9.99998 1.66602C8.23205 1.66602 6.53653 2.36846 5.28641 3.61882C4.03629 4.86918 3.33398 6.56503 3.33398 8.3333C3.33398 12.4945 7.94936 16.8283 9.4992 18.1667C9.64358 18.2753 9.81934 18.334 9.99998 18.334C10.1806 18.334 10.3564 18.2753 10.5008 18.1667Z"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
      />
    </svg>
  );
}