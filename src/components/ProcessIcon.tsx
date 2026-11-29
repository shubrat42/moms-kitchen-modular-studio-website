import type { ReactNode } from "react"

export type ProcessIconName =
  | "consultation"
  | "design"
  | "materials"
  | "manufacturing"
  | "installation"
  | "support"

const icons: Record<ProcessIconName, ReactNode> = {
  // A conversation between the studio and the client.
  consultation: (
    <>
      <path d="M6.5 9.7a3.2 3.2 0 0 1 3.2-3.2h20.6a3.2 3.2 0 0 1 3.2 3.2v11.6a3.2 3.2 0 0 1-3.2 3.2H19.7L12 30.3v-5.8H9.7a3.2 3.2 0 0 1-3.2-3.2z" />
      <circle cx="13.6" cy="15.5" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="20" cy="15.5" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="26.4" cy="15.5" r="1.15" fill="currentColor" stroke="none" />
    </>
  ),
  // A floor plan being sketched over with a pencil.
  design: (
    <>
      <rect x="5.5" y="8" width="24" height="26" rx="2" />
      <path d="M11 14.5h8.5V22H25" />
      <path d="M11 14.5v13h5" />
      <path d="M24.5 27.5H28" />
      <g transform="translate(27.5 12.5) rotate(45)">
        <rect x="-2.1" y="-10" width="4.2" height="10" rx="0.8" />
        <path d="M-2.1 -10 0 -13.4 2.1 -10" />
        <path d="M-2.1 -7.4h4.2" />
      </g>
    </>
  ),
  // A set of finish swatches laid out for comparison.
  materials: (
    <>
      <rect x="5.5" y="11" width="8.4" height="21" rx="1.6" />
      <rect x="15.8" y="6.5" width="8.4" height="25.5" rx="1.6" />
      <rect x="26.1" y="14" width="8.4" height="18" rx="1.6" />
      <path d="M19 13c1.7 2.7-1.5 4.5 0 7.2s-1.7 4.5 0 7.2" />
      <circle cx="9.7" cy="16" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  // A precision saw blade for made-to-measure production.
  manufacturing: (
    <>
      <circle cx="20" cy="19" r="8.6" />
      <circle cx="20" cy="19" r="2.6" />
      <path d="M28.6 19h2.2M25.5 25.5l1.7 1.7M20 27.6v2.2M14.5 25.5l-1.7 1.7M11.4 19H9.2M14.5 12.5l-1.7-1.7M20 10.4V8.2M25.5 12.5l1.7-1.7" />
    </>
  ),
  // A fitted cabinet panel with a screwdriver.
  installation: (
    <>
      <rect x="4.5" y="7" width="19.5" height="26" rx="2" />
      <rect x="8" y="11" width="12.5" height="18" rx="1" />
      <path d="M18 23.5v3.5" />
      <g transform="translate(23.5 32.5) rotate(45)">
        <rect x="-2.7" y="-9.5" width="5.4" height="9.5" rx="1.4" />
        <path d="M-1.1 -9.5v-7.2h2.2v7.2" />
        <path d="M-1.1 -16.7 0 -19 1.1 -16.7" />
        <path d="M-2.7 -6.6h5.4" />
      </g>
    </>
  ),
  // A shield and tick for long-term after-sales care.
  support: (
    <>
      <path d="M20 4.8 31 8.9v8.5c0 7.6-4.7 13.3-11 16.7-6.3-3.4-11-9.1-11-16.7V8.9z" />
      <path d="M14.8 19.6l3.6 3.6 7-7.4" />
    </>
  ),
}

export function ProcessIcon({ name }: { name: ProcessIconName }) {
  return (
    <svg
      className="process-icon"
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.25}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {icons[name]}
    </svg>
  )
}
