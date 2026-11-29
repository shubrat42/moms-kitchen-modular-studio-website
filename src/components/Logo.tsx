import { useId } from "react"

type BrandMarkProps = {
  className?: string
  title?: string
}

export function BrandMark({ className = "", title }: BrandMarkProps) {
  const gradientId = `mk-red-${useId().replace(/:/g, "")}`

  return (
    <svg
      className={`brand-mark ${className}`.trim()}
      viewBox="0 0 88 100"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient
          id={gradientId}
          x1="6"
          y1="92"
          x2="84"
          y2="2"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#a90c12" />
          <stop offset="0.5" stopColor="#dc141b" />
          <stop offset="1" stopColor="#ff3a40" />
        </linearGradient>
      </defs>
      <path d="M0 46h10v54H0z" fill="currentColor" />
      <path d="M57 49h11v51H57z" fill="currentColor" />
      <path
        d="M0 39 34 78 88 0 84 16 34 89Z"
        fill={`url(#${gradientId})`}
      />
    </svg>
  )
}

type BrandLockupProps = {
  compact?: boolean
}

export function BrandLockup({ compact = false }: BrandLockupProps) {
  return (
    <span className={`brand-lockup ${compact ? "brand-lockup--compact" : ""}`.trim()}>
      <BrandMark />
      <span className="brand-type">
        <span className="brand-name">MOM’S KITCHEN</span>
        <span className="brand-sub">Modular Studio</span>
      </span>
    </span>
  )
}
