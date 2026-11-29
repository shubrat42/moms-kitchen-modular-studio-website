import { Plus } from "lucide-react"
import { useState, type ReactNode } from "react"

export type AccordionItem = {
  title: string
  description: ReactNode
}

type AccordionProps = {
  items: AccordionItem[]
  idPrefix: string
  variant?: "services" | "faq"
  defaultOpen?: number | null
}

export function Accordion({
  items,
  idPrefix,
  variant = "services",
  defaultOpen = 0,
}: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen)

  return (
    <div className={`accordion accordion--${variant}`}>
      {items.map((item, index) => {
        const isOpen = openIndex === index
        const buttonId = `${idPrefix}-button-${index}`
        const panelId = `${idPrefix}-panel-${index}`

        return (
          <div className={`accordion-item ${isOpen ? "is-open" : ""}`.trim()} key={item.title}>
            <h3 className="accordion-heading">
              <button
                type="button"
                id={buttonId}
                className="accordion-trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
              >
                <span className="accordion-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="accordion-title">{item.title}</span>
                <span className="accordion-icon" aria-hidden="true">
                  <Plus strokeWidth={1.5} />
                </span>
              </button>
            </h3>
            <div
              className="accordion-panel"
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
            >
              <div className="accordion-panel__inner">
                <div className="accordion-copy">{item.description}</div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
