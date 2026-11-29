import { ArrowUpRight, Phone, Star } from "lucide-react"
import "./App.css"
import { Accordion } from "./components/Accordion"
import { ContactSection, SiteFooter } from "./components/ContactFooter"
import { Nav } from "./components/Nav"
import { ProcessIcon } from "./components/ProcessIcon"
import { ProjectShowcase } from "./components/ProjectShowcase"
import { Reveal } from "./components/Reveal"
import { SectionLabel } from "./components/SectionLabel"
import {
  business,
  faqs,
  processSteps,
  projects,
  services,
  values,
} from "./data"

function App() {
  return (
    <>
      <Nav />

      <main id="main">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <img
            className="hero__image"
            src="/images/hero-dusk.jpg"
            alt=""
            aria-hidden="true"
            width="1392"
            height="752"
            fetchPriority="high"
          />
          <div className="hero__shade" aria-hidden="true" />

          <div className="container hero__inner">
            <div className="hero__copy">
              <p className="hero__eyebrow">
                <span className="hero__eyebrow-line" aria-hidden="true" />
                Modular kitchens · Wardrobes · Furniture
              </p>

              <h1 id="hero-title">
                Spaces made for
                <br />
                <em>the way you live.</em>
              </h1>

              <p className="hero__lede">
                Custom kitchens, wardrobes and furniture, thoughtfully designed
                in Khanda Colony and made to fit the rhythm of your home.
              </p>

              <div className="hero__actions">
                <a className="btn btn--light" href="#contact">
                  <span>Start a project</span>
                  <span className="btn-icon" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </a>
                <a className="text-link text-link--light" href="#projects">
                  Explore our work
                  <ArrowUpRight size={17} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="hero__wordmark-wrap">
              <div className="hero__wordmark-meta">
                <span>Khanda Colony · Panvel</span>
                <span>Modular Studio</span>
              </div>
              <p className="hero__wordmark" aria-hidden="true">
                MOM’S KITCHEN
              </p>
            </div>
          </div>
        </section>

        <section className="about section-light" id="about" aria-labelledby="about-title">
          <div className="container about__grid">
            <Reveal className="about__copy">
              <SectionLabel>About the studio</SectionLabel>
              <h2 id="about-title">
                A kitchen should work
                <br />
                as <em>beautifully as it looks.</em>
              </h2>
              <p>
                Mom’s Kitchen is a modular design studio in Khanda Colony,
                Panvel. We plan, design and install custom kitchens, wardrobes
                and furniture around the way you actually live — with considered
                storage, honest materials and a finish that feels quietly your
                own.
              </p>
              <a className="btn" href="#contact">
                <span>Tell us about your space</span>
                <span className="btn-icon" aria-hidden="true">
                  <ArrowUpRight />
                </span>
              </a>
            </Reveal>

            <Reveal className="about__media" delay={120}>
              <figure>
                <div className="image-frame about__image">
                  <img
                    src="/images/about-kitchen.jpg"
                    alt="Warm ivory modular kitchen with oak shelving, integrated appliances and a stone bench"
                    width="1184"
                    height="880"
                    loading="lazy"
                  />
                </div>
                <figcaption>
                  <span>Warm neutrals, honest materials</span>
                  <span>Concept visual</span>
                </figcaption>
              </figure>

              <div className="about__stats">
                <div className="stat">
                  <span className="stat__value">
                    4.1
                    <Star size={18} fill="currentColor" strokeWidth={0} aria-hidden="true" />
                  </span>
                  <span className="stat__label">Google rating</span>
                </div>
                <div className="stat">
                  <span className="stat__value stat__value--text">Panvel</span>
                  <span className="stat__label">Khanda Colony, Navi Mumbai</span>
                </div>
              </div>
              <p className="about__stats-note">
                Based on the studio’s public Google listing.
              </p>
            </Reveal>
          </div>
        </section>

        <ProjectShowcase projects={projects} />

        <section
          className="services section-light"
          id="services"
          aria-labelledby="services-title"
        >
          <div className="container">
            <Reveal className="section-head">
              <div>
                <SectionLabel>Services</SectionLabel>
              </div>
              <div className="section-head__copy">
                <h2 id="services-title">
                  Everything considered.
                  <br />
                  <em>Nothing extra.</em>
                </h2>
                <p>
                  From the first layout to the final fitting, one studio looks
                  after the details — so the finished room feels calm, useful
                  and entirely yours.
                </p>
              </div>
            </Reveal>

            <div className="services__layout">
              <Reveal className="services__list">
                <Accordion
                  items={services}
                  idPrefix="service"
                  variant="services"
                  defaultOpen={0}
                />
                <a className="text-link text-link--dark services__link" href="#contact">
                  Tell us what you’re planning
                  <ArrowUpRight size={17} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </Reveal>

              <Reveal className="services__media" delay={120}>
                <figure>
                  <div className="image-frame services__image">
                    <img
                      src="/images/service-detail.jpg"
                      alt="Open walnut cutlery drawer in a custom modular kitchen with stone worktop"
                      width="1184"
                      height="880"
                      loading="lazy"
                    />
                  </div>
                  <figcaption>
                    <span>Storage, planned around daily use</span>
                    <span>Concept visual</span>
                  </figcaption>
                </figure>

                <div className="service-note">
                  <p className="service-note__kicker">Kitchen planning</p>
                  <h3>Five zones. One seamless routine.</h3>
                  <p>
                    Preparation, cooking, cleaning, storage and serving — each
                    zone gets the space and access it needs.
                  </p>
                  <a href="#contact">
                    Book a consultation
                    <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="why" id="why" aria-labelledby="why-title">
          <div className="container">
            <Reveal className="why__head">
              <div>
                <SectionLabel inverted>Why Mom’s Kitchen</SectionLabel>
              </div>
              <div className="why__head-copy">
                <h2 id="why-title">
                  Beautiful on the surface.
                  <br />
                  <em>Thoughtful underneath.</em>
                </h2>
                <p>
                  A considered interior is more than a beautiful photograph. It
                  is easier mornings, calmer counters and storage that quietly
                  does its job.
                </p>
              </div>
            </Reveal>

            <div className="why__grid">
              <Reveal className="why__media">
                <figure>
                  <div className="image-frame why__image">
                    <img
                      src="/images/hero-kitchen.jpg"
                      alt="Ivory and walnut modular kitchen with a fluted island and integrated oven"
                      width="1392"
                      height="752"
                      loading="lazy"
                    />
                  </div>
                  <figcaption>
                    <p>
                      “The best details are the ones you stop noticing — because
                      everything simply works.”
                    </p>
                    <span>Mom’s Kitchen design approach</span>
                  </figcaption>
                </figure>
              </Reveal>

              <Reveal className="why__list" delay={120}>
                {values.map((value, index) => (
                  <div className="why__row" key={value.title}>
                    <span className="why__number" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3>{value.title}</h3>
                      <p>{value.description}</p>
                    </div>
                  </div>
                ))}
                <a className="text-link text-link--light why__link" href="#contact">
                  Talk to a designer
                  <ArrowUpRight size={17} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </Reveal>
            </div>
          </div>
        </section>

        <section
          className="process section-light"
          id="process"
          aria-labelledby="process-title"
        >
          <div className="container">
            <Reveal className="section-head">
              <div>
                <SectionLabel>Our process</SectionLabel>
              </div>
              <div className="section-head__copy">
                <h2 id="process-title">
                  From first sketch
                  <br />
                  <em>to final finish.</em>
                </h2>
                <p>
                  A clear, collaborative process with one point of contact and a
                  considered sequence at every stage.
                </p>
              </div>
            </Reveal>

            <Reveal>
              <ol className="process-grid">
                {processSteps.map((step, index) => (
                  <li className="process-card" key={step.title}>
                    <div className="process-card__top">
                      <span className="process-card__number" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <ProcessIcon name={step.icon} />
                    </div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        <section className="faq" id="faq" aria-labelledby="faq-title">
          <div className="container faq__grid">
            <Reveal className="faq__aside">
              <SectionLabel>FAQ</SectionLabel>
              <h2 id="faq-title">
                The details,
                <br />
                <em>answered.</em>
              </h2>
              <p>
                Still deciding what is possible? These are the questions we hear
                most often. For anything specific to your space, the studio is a
                call away.
              </p>

              <figure className="faq__figure">
                <div className="image-frame faq__image">
                  <img
                    src="/images/faq-kitchen.jpg"
                    alt="Sunlit ivory kitchen with a stone island, arched niche and linen pendants"
                    width="1184"
                    height="880"
                    loading="lazy"
                  />
                </div>
                <figcaption className="faq__contact-card">
                  <span>Still deciding?</span>
                  <p>Talk it through with the studio.</p>
                  <a href={business.phoneHref}>
                    <Phone size={16} strokeWidth={1.5} aria-hidden="true" />
                    {business.phoneDisplay}
                  </a>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal className="faq__list" delay={120}>
              <Accordion
                items={faqs}
                idPrefix="faq"
                variant="faq"
                defaultOpen={null}
              />
              <p className="faq__note">
                Can’t find your answer?{" "}
                <a href={business.whatsapp} target="_blank" rel="noopener noreferrer">
                  Ask us on WhatsApp
                </a>
                .
              </p>
            </Reveal>
          </div>
        </section>

        <ContactSection />
      </main>

      <SiteFooter />
    </>
  )
}

export default App
