import { ArrowUpRight, MapPin, Menu, Phone, X } from "lucide-react"
import { useEffect, useState, type CSSProperties } from "react"
import { business } from "../data"
import { InstagramIcon } from "./InstagramIcon"
import { BrandLockup } from "./Logo"

const navLinks = [
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

export function Nav() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 36)
    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    document.body.classList.toggle("menu-open", isMenuOpen)
    return () => document.body.classList.remove("menu-open")
  }, [isMenuOpen])

  useEffect(() => {
    if (!isMenuOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsMenuOpen(false)
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isMenuOpen])

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <header
        className={`site-header ${isScrolled ? "is-scrolled" : ""} ${
          isMenuOpen ? "menu-is-open" : ""
        }`.trim()}
      >
        <div className="container header-inner">
          <a
            className="brand-link"
            href="#home"
            aria-label="Mom’s Kitchen Modular Studio — home"
            onClick={closeMenu}
          >
            <BrandLockup />
          </a>

          <nav className="nav-pill" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a href={link.href} key={link.href}>
                {link.label}
              </a>
            ))}
          </nav>

          <a className="btn btn--header header-cta" href="#contact">
            <span>Start a project</span>
            <span className="btn-icon" aria-hidden="true">
              <ArrowUpRight />
            </span>
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X strokeWidth={1.5} /> : <Menu strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu ${isMenuOpen ? "is-open" : ""}`.trim()}
        aria-hidden={!isMenuOpen}
      >
        <div className="mobile-menu__inner">
          <p className="mobile-menu__eyebrow">Menu</p>
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navLinks.map((link, index) => (
              <a
                href={link.href}
                key={link.href}
                onClick={closeMenu}
                style={{ "--menu-index": index } as CSSProperties}
              >
                <span>{link.label}</span>
                <ArrowUpRight strokeWidth={1.25} aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="mobile-menu__footer">
            <a href={business.phoneHref}>
              <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
              {business.phoneDisplay}
            </a>
            <a
              href={business.instagram}
              target="_blank"
              rel="noopener noreferrer"
            >
              <InstagramIcon size={16} strokeWidth={1.5} />
              Instagram
            </a>
            <a
              href={business.maps}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MapPin size={16} strokeWidth={1.5} aria-hidden="true" />
              Khanda Colony, Panvel
            </a>
          </div>

          <a className="btn btn--light mobile-menu__cta" href="#contact" onClick={closeMenu}>
            <span>Start a project</span>
            <span className="btn-icon" aria-hidden="true">
              <ArrowUpRight />
            </span>
          </a>
        </div>
      </div>
    </>
  )
}
