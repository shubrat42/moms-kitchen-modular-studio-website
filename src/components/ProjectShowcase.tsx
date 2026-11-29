import { ArrowUpRight, MessageCircle, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { business, type Project } from "../data"
import { Reveal } from "./Reveal"
import { SectionLabel } from "./SectionLabel"

type ProjectShowcaseProps = {
  projects: Project[]
}

function ProjectModal({
  project,
  onClose,
}: {
  project: Project
  onClose: () => void
}) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose()
        return
      }

      if (event.key !== "Tab") return
      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), select, input, textarea, [tabindex]:not([tabindex="-1"])',
      )
      if (!focusable?.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus()
    }
  }, [onClose])

  return (
    <div
      className="project-modal"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="project-modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        ref={dialogRef}
      >
        <button
          type="button"
          className="project-modal__close"
          aria-label="Close project"
          onClick={onClose}
          ref={closeRef}
        >
          <X strokeWidth={1.5} />
        </button>

        <div className="project-modal__grid">
          <div className="project-modal__media">
            <img src={project.image} alt={project.imageAlt} width="880" height="1100" />
          </div>

          <div className="project-modal__content">
            <p className="project-modal__kicker">
              Design direction {project.number} <span>/</span> {project.category}
            </p>
            <h2 id="project-modal-title">{project.title}</h2>
            <p className="project-modal__summary">{project.summary}</p>
            <p className="project-modal__description">{project.description}</p>

            <dl className="project-modal__details">
              <div>
                <dt>Planning focus</dt>
                <dd>{project.focus}</dd>
              </div>
              <div>
                <dt>Considered details</dt>
                <dd>{project.details.join(" · ")}</dd>
              </div>
            </dl>

            <p className="project-modal__note">
              Representative concept imagery. Every project is designed to the
              measurements, routines and finishes of the home.
            </p>

            <div className="project-modal__actions">
              <a className="btn" href="#contact" onClick={onClose}>
                <span>Start a similar project</span>
                <span className="btn-icon" aria-hidden="true">
                  <ArrowUpRight />
                </span>
              </a>
              <a
                className="text-link text-link--dark"
                href={business.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={17} strokeWidth={1.5} aria-hidden="true" />
                Ask on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const activeProject = projects[activeIndex]

  return (
    <section className="projects" id="projects" aria-labelledby="projects-title">
      <div className="container">
        <Reveal>
          <div className="project-stage">
            <img
              className="project-stage__image"
              key={activeProject.image}
              src={activeProject.image}
              alt=""
              aria-hidden="true"
              width="1400"
              height="1000"
            />
            <div className="project-stage__shade" />

            <div className="project-stage__inner">
              <div className="project-stage__top">
                <SectionLabel inverted>Featured work</SectionLabel>
                <p className="project-counter" aria-hidden="true">
                  {activeProject.number}&nbsp;—&nbsp;0{projects.length}
                </p>
              </div>

              <div className="project-stage__heading">
                <h2 id="projects-title">
                  Each home has a rhythm.
                  <br />
                  <em>We design around it.</em>
                </h2>
                <p>
                  Kitchens, wardrobes and custom pieces shaped by the way a room
                  is really used — one considered detail at a time.
                </p>
              </div>

              <div className="project-stage__bottom">
                <p className="project-disclaimer">
                  Selected design directions
                  <span>Representative concept imagery</span>
                </p>

                <div className="project-list">
                  {projects.map((project, index) => (
                    <button
                      type="button"
                      className={`project-row ${index === activeIndex ? "is-active" : ""}`.trim()}
                      key={project.id}
                      onMouseEnter={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      onClick={() => setSelectedProject(project)}
                      aria-haspopup="dialog"
                    >
                      <span className="project-row__number">{project.number}</span>
                      <span className="project-row__text">
                        <strong>{project.title}</strong>
                        <span>{project.category}</span>
                      </span>
                      <span className="project-row__arrow" aria-hidden="true">
                        <ArrowUpRight strokeWidth={1.25} />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  )
}
