import { ArrowUpRight } from "lucide-react"
import { useState, type FormEvent } from "react"
import { business } from "../data"

type SubmitStatus = "idle" | "opening" | "blocked"

export function EnquiryForm() {
  const [status, setStatus] = useState<SubmitStatus>("idle")
  const [whatsappHref, setWhatsappHref] = useState<string>(business.whatsapp)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget

    if (!form.reportValidity()) return

    const data = new FormData(form)
    const name = String(data.get("name") ?? "").trim()
    const phone = String(data.get("phone") ?? "").trim()
    const email = String(data.get("email") ?? "").trim()
    const projectType = String(data.get("projectType") ?? "").trim()
    const message = String(data.get("message") ?? "").trim()

    const enquiry = [
      `Hello Mom's Kitchen, I'd like to enquire about ${projectType}.`,
      "",
      `Name: ${name}`,
      `Phone: ${phone}`,
      email ? `Email: ${email}` : "",
      `Project: ${projectType}`,
      "",
      message,
      "",
      "Sent from the Mom's Kitchen website.",
    ]
      .filter((line) => line !== "")
      .join("\n")

    const href = `${business.whatsapp}?text=${encodeURIComponent(enquiry)}`
    setWhatsappHref(href)

    const opened = window.open(href, "_blank", "noopener,noreferrer")
    setStatus(opened ? "opening" : "blocked")
  }

  return (
    <div className="enquiry-card">
      <div className="enquiry-card__head">
        <p className="enquiry-card__kicker">Enquiry form</p>
        <h3>Tell us about your space.</h3>
        <p>A few details help us come prepared for the first conversation.</p>
      </div>

      <form className="enquiry-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="enquiry-name">Your name</label>
            <input
              id="enquiry-name"
              name="name"
              type="text"
              autoComplete="name"
              placeholder="e.g. Ananya"
              required
              minLength={2}
              maxLength={80}
            />
          </div>
          <div className="form-field">
            <label htmlFor="enquiry-phone">Phone number</label>
            <input
              id="enquiry-phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="+91"
              required
              minLength={7}
              maxLength={20}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-field">
            <label htmlFor="enquiry-email">
              Email <span>optional</span>
            </label>
            <input
              id="enquiry-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              maxLength={120}
            />
          </div>
          <div className="form-field">
            <label htmlFor="enquiry-type">What are you planning?</label>
            <select id="enquiry-type" name="projectType" defaultValue="" required>
              <option value="" disabled>
                Select a space
              </option>
              <option value="a modular kitchen">Modular kitchen</option>
              <option value="a wardrobe">Wardrobe</option>
              <option value="custom furniture">Custom furniture</option>
              <option value="a full home interior">Full home interior</option>
              <option value="maintenance or after-sales support">
                Maintenance / support
              </option>
              <option value="something else">Something else</option>
            </select>
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="enquiry-message">A little more about the project</label>
          <textarea
            id="enquiry-message"
            name="message"
            rows={4}
            placeholder="Tell us about the room, the site location and what you have in mind."
            required
            maxLength={1200}
          />
        </div>

        <div className="enquiry-form__footer">
          <button type="submit" className="btn btn--form">
            <span>Send enquiry via WhatsApp</span>
            <span className="btn-icon" aria-hidden="true">
              <ArrowUpRight />
            </span>
          </button>
          <p className="form-note">
            Opens WhatsApp with your details filled in. Nothing is sent until
            you press send there.
          </p>
        </div>

        {status !== "idle" && (
          <div className="form-status" role="status" aria-live="polite">
            {status === "opening" ? (
              <p>
                WhatsApp is opening with your enquiry. Press send there to
                connect with the studio.
              </p>
            ) : (
              <p>
                Your browser blocked the new tab.{" "}
                <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                  Open WhatsApp directly
                </a>
                .
              </p>
            )}
          </div>
        )}
      </form>
    </div>
  )
}
