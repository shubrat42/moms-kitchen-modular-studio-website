import type { ReactNode } from "react"

type SectionLabelProps = {
  children: ReactNode
  inverted?: boolean
}

export function SectionLabel({ children, inverted = false }: SectionLabelProps) {
  return (
    <span className={`section-label ${inverted ? "section-label--inverted" : ""}`.trim()}>
      <span className="section-label__dot" aria-hidden="true" />
      {children}
    </span>
  )
}
