import {
  ArrowUpRight,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react"
import { business } from "../data"
import { EnquiryForm } from "./EnquiryForm"
import { InstagramIcon } from "./InstagramIcon"
import { BrandLockup } from "./Logo"
import { Reveal } from "./Reveal"
import { SectionLabel } from "./SectionLabel"

const copyrightYear = new Date().getFullYear()

export function ContactSection() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
        <div className="container">
          <Reveal className="contact-head">
            <div>
              <SectionLabel inverted>Contact</SectionLabel>
            </div>
            <div className="contact-head__copy">
              <p className="contact-kicker">Have a space in mind?</p>
              <h2 id="contact-title">
                Let’s make it
                <br />
                <em>feel like home.</em>
              </h2>
              <p className="contact-intro">
                Share a few details about the room you are planning. We will
                start with your space, your routines and the life you want it to
                hold.
              </p>
            </div>
          </Reveal>

          <div className="contact-grid">
            <Reveal className="contact-details">
              <div className="contact-call">
                <p className="contact-detail-label">Call the studio</p>
                <a href={business.phoneHref} className="contact-phone">
                  <Phone size={20} strokeWidth={1.35} aria-hidden="true" />
                  {business.phoneDisplay}
                </a>
              </div>

              <div className="contact-info-grid">
                <div className="contact-info">
                  <p className="contact-detail-label">Visit</p>
                  <address>{business.address}</address>
                  <a
                    className="inline-link"
                    href={business.maps}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open in Google Maps
                    <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>

                <div className="contact-info">
                  <p className="contact-detail-label">Studio hours</p>
                  <p>
                    {business.hours}
                    <br />
                    <span className="muted-on-dark">{business.closed}</span>
                  </p>
                  <p className="contact-location">
                    <MapPin size={15} strokeWidth={1.5} aria-hidden="true" />
                    Khanda Colony, Panvel
                  </p>
                </div>
              </div>

              <div className="contact-actions">
                <a
                  className="btn btn--light"
                  href={business.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>WhatsApp the studio</span>
                  <span className="btn-icon" aria-hidden="true">
                    <MessageCircle />
                  </span>
                </a>
                <a
                  className="btn btn--ghost"
                  href={business.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Instagram</span>
                  <span className="btn-icon" aria-hidden="true">
                    <InstagramIcon size={17} strokeWidth={1.5} />
                  </span>
                </a>
              </div>

              <p className="contact-footnote">
                <Clock size={15} strokeWidth={1.5} aria-hidden="true" />
                Appointments at the studio are best confirmed by phone or
                WhatsApp.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <EnquiryForm />
            </Reveal>
          </div>
        </div>
    </section>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <a
              className="footer-brand"
              href="#home"
              aria-label="Mom’s Kitchen Modular Studio — back to top"
            >
              <BrandLockup />
            </a>

            <nav className="footer-nav" aria-label="Footer navigation">
              <a href="#about">About</a>
              <a href="#projects">Projects</a>
              <a href="#services">Services</a>
              <a href="#faq">FAQ</a>
              <a href="#contact">Contact</a>
            </nav>

            <div className="footer-socials">
              <a
                href={business.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mom’s Kitchen on Instagram"
              >
                <InstagramIcon size={18} strokeWidth={1.4} />
              </a>
              <a
                href={business.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mom’s Kitchen on WhatsApp"
              >
                <MessageCircle size={18} strokeWidth={1.4} />
              </a>
              <a href={business.phoneHref} aria-label="Call Mom’s Kitchen">
                <Phone size={18} strokeWidth={1.4} />
              </a>
            </div>
          </div>

          <p className="footer-wordmark" aria-hidden="true">
            MOM’S KITCHEN
          </p>

          <div className="footer-bottom">
            <p>© {copyrightYear} Mom’s Kitchen Modular Studio</p>
            <p>Modular kitchens · Wardrobes · Custom furniture</p>
            <a
              href={business.maps}
              target="_blank"
              rel="noopener noreferrer"
            >
              Khanda Colony, Panvel
            </a>
          </div>
        </div>
    </footer>
  )
}
