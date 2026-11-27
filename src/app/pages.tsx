import { Link, useParams } from "react-router"
import { useEffect, useRef, useState } from "react"
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
} from "lucide-react"
import {
  ContactForm,
  Eyebrow,
  FaqList,
  PageHero,
  WhatsAppLink,
} from "./components"
import {
  EMAIL,
  experienceCategories,
  faqs,
  images,
  PHONE_DISPLAY,
  PHONE_LINK,
  services,
  whatsappUrl,
} from "./data"

// ── Scroll-reveal hook ─────────────────────────────────────────────────────
// Uses IntersectionObserver — fires once per element, never on scroll events.
function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.disconnect()
        }
      },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return { ref, visible }
}

export function Home() {
  return (
    <section style={{
      minHeight: "calc(100vh - 96px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background: "#F4F6F9",
      textAlign: "center",
      padding: "40px 24px",
    }}>
      <div>
        <p style={{ fontSize: "11px", fontWeight: 800, letterSpacing: ".2em", textTransform: "uppercase", color: "#0741a2", marginBottom: "16px" }}>TAREK TRAVELS AND LOGISTICS LIMITED</p>
        <h1 style={{ fontSize: "clamp(32px, 5vw, 56px)", color: "#0D1B2A", lineHeight: 1.08, marginBottom: "16px" }}>Site No Longer Available</h1>
        <p style={{ color: "#6B7A8D", fontSize: "15px", lineHeight: 1.75, maxWidth: "480px", margin: "0 auto" }}>
          This website is currently unavailable. Please contact the business directly for enquiries.
        </p>
      </div>
    </section>
  )
}

function ServiceCard({ service, index = 0, visible = false }: { service: typeof services[number]; index?: number; visible?: boolean }) {
  const isPopular = index === 0
  return (
    <Link
      className={`svc-card reveal-item${visible ? " is-visible" : ""}`}
      to={`/services/${service.slug}`}
      style={{ "--delay": `${index * 70}ms` } as React.CSSProperties}
    >
      <div className="svc-card__top">
        <span className="svc-card__icon" aria-hidden="true">
          <service.icon size={24} />
        </span>
        {isPopular && <span className="svc-card__badge">Popular</span>}
      </div>
      <h3 className="svc-card__title">{service.title}</h3>
      <span className="svc-card__divider" aria-hidden="true" />
      <p className="svc-card__desc">{service.description}</p>
      <span className="svc-card__link">
        Learn More <ArrowRight size={15} />
      </span>
    </Link>
  )
}

function PackageCard({ item, index = 0, visible = false }: { item: typeof experienceCategories[number]; index?: number; visible?: boolean }) {
  const message = `Hello Tarek Travels and Logistics Limited, I would like to enquire about ${item.title}.`
  const isTall = index === 0 || index === 3
  return (
    <article
      className={`pkg-card reveal-item${isTall ? " pkg-card--tall" : ""}${visible ? " is-visible" : ""}`}
      style={{ "--delay": `${index * 100}ms` } as React.CSSProperties}
    >
      <div className="pkg-card__img">
        <img src={item.image} alt={item.title} loading="lazy" />
      </div>
      <div className="pkg-card__body">
        <h3>{item.title}</h3>
        <p>{item.copy}</p>
        <a className="pkg-card__link" href={whatsappUrl(message)} target="_blank" rel="noreferrer">
          Enquire <ArrowRight size={14} />
        </a>
      </div>
    </article>
  )
}

export function About() {
  const values = [
    "Excellence",
    "Affordability",
    "Customer focus",
    "Professionalism",
    "Memorable experiences",
  ]

  const storyReveal   = useReveal()
  const missionReveal = useReveal()
  const valuesReveal  = useReveal()
  const servicesReveal = useReveal()

  return (
    <>
      <PageHero
        eyebrow="ABOUT TAREK TRAVELS"
        title="Thoughtful planning. Professional coordination. Meaningful experiences."
        copy="We help individuals, groups, and organisations turn travel, logistics, training, and event plans into well-coordinated experiences."
        image={images.about}
      />

      {/* WHO WE ARE — about-split layout matching homepage */}
      <section
        className={`section about-split reveal-section${storyReveal.visible ? " is-visible" : ""}`}
        ref={storyReveal.ref as React.RefObject<HTMLElement>}
      >
        <div className="container about-grid">
          <div className="about-copy reveal-item" style={{ "--delay": "0ms" } as React.CSSProperties}>
            <Eyebrow>WHO WE ARE</Eyebrow>
            <h2>Service that begins<br />by listening.</h2>
            <p className="about-copy__lead">
              Tarek Travels and Logistics was founded to make quality travel and
              event coordination accessible — regardless of group size or budget.
            </p>
            <p>
              We support travel, excursions, pilgrimage, protocol, logistics,
              training, and events with careful planning, clear communication,
              and professional coordination.
            </p>
            <p>
              We do not believe in one-size-fits-all arrangements. We discuss
              your needs, explore suitable options, and agree the details before
              the service begins.
            </p>
            <WhatsAppLink
              message="Hello Tarek Travels and Logistics Limited, I would like to make an inquiry about your services."
              className="button button--primary"
            >
              Get in Touch <ArrowRight size={15} />
            </WhatsAppLink>
          </div>
          <div className="about-image reveal-item" style={{ "--delay": "150ms" } as React.CSSProperties}>
            <div className="about-image__frame">
              <img src="/Tarek story.png" alt="Tarek Travels and Logistics — Travel in Style" loading="lazy" />
            </div>
            <div className="about-image__tag">
              <span>Est. 2020 · Lagos</span>
              <strong>Excellence in Every Journey.</strong>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION — diff-section two-column style */}
      <section
        className={`diff-section${missionReveal.visible ? " is-visible" : ""}`}
        ref={missionReveal.ref as React.RefObject<HTMLElement>}
        style={{ background: "#F4F6F9", borderTop: "1px solid rgba(13,27,42,.06)", borderBottom: "1px solid rgba(13,27,42,.06)" }}
      >
        <div className="diff-inner">
          <div className="diff-left">
            <div className="diff-left__inner">
              <p className="diff-eyebrow">
                <span className="diff-eyebrow-rule" aria-hidden="true" />
                OUR PURPOSE
              </p>
              <h2 className="diff-heading">Mission &amp;<br /><em>Vision.</em></h2>
              <p className="diff-sub">
                Everything we do is shaped by a single commitment — to deliver
                accessible, dependable, and professionally coordinated experiences
                that leave a lasting impression.
              </p>
              <div className="diff-grid">
                <div className="diff-card">
                  <span className="diff-card__icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
                    </svg>
                  </span>
                  <h3 className="diff-card__title">Our Mission</h3>
                  <p className="diff-card__desc">To provide accessible, dependable, and professionally coordinated travel, logistics, training, and event services that create meaningful experiences for individuals, groups, and organisations.</p>
                </div>
                <div className="diff-card">
                  <span className="diff-card__icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="12" r="10"/><path d="M12 8v4l3 3"/>
                    </svg>
                  </span>
                  <h3 className="diff-card__title">Our Vision</h3>
                  <p className="diff-card__desc">To become a trusted choice for travel experiences, logistics coordination, and event services — recognised for quality, affordability, and customer satisfaction.</p>
                </div>
                <div className="diff-card">
                  <span className="diff-card__icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                    </svg>
                  </span>
                  <h3 className="diff-card__title">Our Motto</h3>
                  <p className="diff-card__desc">Excellent and Exceptional Service — a simple promise that keeps our attention on careful coordination and a positive client experience every time.</p>
                </div>
                <div className="diff-card">
                  <span className="diff-card__icon" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>
                    </svg>
                  </span>
                  <h3 className="diff-card__title">Who We Serve</h3>
                  <p className="diff-card__desc">Individuals, families, schools, churches, corporate organisations, associations, and community groups — anyone with a journey, event, or programme to plan.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="diff-right" aria-hidden="true">
            <div className="diff-img-wrap">
              <img src="/Tarek Difference.png" alt="Tarek Travels and Logistics team" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section
        className={`section reveal-section${valuesReveal.visible ? " is-visible" : ""}`}
        ref={valuesReveal.ref as React.RefObject<HTMLElement>}
      >
        <div className="container values-layout">
          <div className="reveal-item" style={{ "--delay": "0ms" } as React.CSSProperties}>
            <Eyebrow>WHAT GUIDES US</Eyebrow>
            <h2>Our core values shape every conversation and every plan.</h2>
          </div>
          <div className="values-list">
            {values.map((value, index) => (
              <div key={value} className="reveal-item" style={{ "--delay": `${index * 80}ms` } as React.CSSProperties}>
                <span>0{index + 1}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROMISE BAND */}
      <section className="promise" aria-label="Our brand promise">
        <div className="promise__bg" style={{ backgroundImage: `url(${images.promise})` }} aria-hidden="true" />
        <div className="promise__overlay" aria-hidden="true" />
        <div className="promise__content">
          <Eyebrow light>OUR COMMITMENT</Eyebrow>
          <h2>Every Detail.<br /><em>Carefully Handled.</em></h2>
          <p>
            From the first conversation to delivery of the agreed service, we are committed
            to thoughtful planning, clear communication, and a positive experience every time.
          </p>
          <strong>EXCELLENT AND EXCEPTIONAL SERVICE.</strong>
          <WhatsAppLink className="button button--champagne">
            Let&apos;s Plan Something Great <ArrowRight size={16} />
          </WhatsAppLink>
        </div>
      </section>

      {/* ALL SERVICES */}
      <section
        className={`services-section reveal-section${servicesReveal.visible ? " is-visible" : ""}`}
        ref={servicesReveal.ref as React.RefObject<HTMLElement>}
      >
        <div className="container">
          <div className="svc-head reveal-item" style={{ "--delay": "0ms" } as React.CSSProperties}>
            <div className="svc-head__text">
              <Eyebrow>WHAT WE DO</Eyebrow>
              <h2 className="svc-head__title">One team for journeys,<br />programmes, and important moments.</h2>
            </div>
          </div>
          <div className="svc-grid">
            {services.map((service, i) => (
              <ServiceCard key={service.slug} service={service} index={i} visible={servicesReveal.visible} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export function ServicesPage() {
  const gridReveal = useReveal()
  return (
    <>
      <PageHero
        eyebrow="OUR SERVICES"
        title="Every service we offer."
        copy="From educational tours and pilgrimages to protocol, training, and event planning — browse all our services and enquire directly."
        image={images.events}
      />

      {/* SERVICES CARD GRID */}
      <section
        className={`services-section reveal-section${gridReveal.visible ? " is-visible" : ""}`}
        ref={gridReveal.ref as React.RefObject<HTMLElement>}
      >
        <div className="container">
          <div className="svc-head reveal-item" style={{ "--delay": "0ms" } as React.CSSProperties}>
            <div className="svc-head__text">
              <Eyebrow>EVERY SERVICE</Eyebrow>
              <h2 className="svc-head__title">Tell us what you need.<br />We&apos;ll help you plan the next step.</h2>
              <p className="svc-head__sub">
                Click any service for full details, who it&apos;s for, and what&apos;s typically included.
                Enquire directly via WhatsApp &mdash; no commitment required.
              </p>
            </div>
          </div>
          <div className="svc-grid">
            {services.map((service, i) => (
              <ServiceCard key={service.slug} service={service} index={i} visible={gridReveal.visible} />
            ))}
          </div>
        </div>
      </section>

      {/* PROMISE BAND */}
      <section className="promise" aria-label="Our brand promise">
        <div className="promise__bg" style={{ backgroundImage: `url(${images.promise})` }} aria-hidden="true" />
        <div className="promise__overlay" aria-hidden="true" />
        <div className="promise__content">
          <Eyebrow light>WHY CLIENTS CHOOSE US</Eyebrow>
          <h2>Not sure which service<br /><em>fits your needs?</em></h2>
          <p>
            Message us with what you have in mind. We&apos;ll listen, ask a few questions,
            and suggest the right option for your group or occasion.
          </p>
          <strong>STRESS-FREE. RELIABLE. PERSONAL.</strong>
          <WhatsAppLink className="button button--champagne">
            Chat with Us on WhatsApp <ArrowRight size={16} />
          </WhatsAppLink>
        </div>
      </section>

      {/* FAQ */}
      <section className="section faq-section">
        <div className="container faq-grid">
          <div>
            <Eyebrow>HELPFUL INFORMATION</Eyebrow>
            <h2>Common Questions.</h2>
            <p>Quick answers below. Not finding what you need? Call or WhatsApp us — we respond the same day.</p>
            <a href={PHONE_LINK} className="text-link faq-phone">
              <Phone size={15} /> {PHONE_DISPLAY}
            </a>
          </div>
          <FaqList items={faqs} />
        </div>
      </section>
    </>
  )
}

export function ServiceDetail() {
  const { slug } = useParams()
  const service = services.find((item) => item.slug === slug)
  if (!service) return <NotFound />
  const related = services.filter((item) => item.slug !== slug).slice(0, 3)

  const detailReveal  = useReveal()
  const relatedReveal = useReveal()

  return (
    <>
      <PageHero
        eyebrow="OUR SERVICES"
        title={service.title}
        copy={service.description}
        image={service.image}
      />

      {/* WHO IT IS FOR + WHAT'S INCLUDED — two-column */}
      <section
        className={`section reveal-section${detailReveal.visible ? " is-visible" : ""}`}
        ref={detailReveal.ref as React.RefObject<HTMLElement>}
      >
        <div className="container detail-grid">
          <div className="reveal-item" style={{ "--delay": "0ms" } as React.CSSProperties}>
            <Eyebrow>WHO IT IS FOR</Eyebrow>
            <h2>Who is this for?</h2>
            <p>{service.audience}</p>
            <WhatsAppLink message={service.message} className="button button--primary">
              {`Enquire About ${service.title}`} <ArrowRight size={18} />
            </WhatsAppLink>
          </div>
          <div className="detail-panel reveal-item" style={{ "--delay": "150ms" } as React.CSSProperties}>
            <h2>What&apos;s typically included</h2>
            <p>
              The exact arrangement is discussed and agreed based on your
              requirements. It may include:
            </p>
            {service.includes.map((item) => (
              <div key={item}>
                <CheckCircle2 size={18} /> {item}
              </div>
            ))}
            <small>
              Inclusions, availability, pricing, and timelines are confirmed
              only after we understand your needs.
            </small>
          </div>
        </div>
      </section>

      {/* RELATED SERVICES */}
      <section
        className={`section related reveal-section${relatedReveal.visible ? " is-visible" : ""}`}
        ref={relatedReveal.ref as React.RefObject<HTMLElement>}
      >
        <div className="container">
          <div className="svc-head reveal-item" style={{ "--delay": "0ms" } as React.CSSProperties}>
            <div className="svc-head__text">
              <Eyebrow>RELATED SERVICES</Eyebrow>
              <h2 className="svc-head__title">You may also be interested in</h2>
            </div>
          </div>
          <div className="svc-grid">
            {related.map((item, i) => (
              <ServiceCard key={item.slug} service={item} index={i} visible={relatedReveal.visible} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section faq-section">
        <div className="container faq-grid">
          <div>
            <Eyebrow>BEFORE YOU ENQUIRE</Eyebrow>
            <h2>Useful things to know.</h2>
            <p>
              Have your preferred dates, group size, purpose, and budget ready
              where applicable. This helps us discuss suitable options.
            </p>
            <a href={PHONE_LINK} className="text-link faq-phone">
              <Phone size={15} /> {PHONE_DISPLAY}
            </a>
          </div>
          <FaqList items={faqs.slice(2, 7)} />
        </div>
      </section>
    </>
  )
}

export function Tours() {
  const filters = [
    "All experiences",
    "Educational",
    "Group travel",
    "Ecotourism",
    "Pilgrimage",
  ]
  const [activeFilter, setActiveFilter] = useState(filters[0])
  const packagesReveal = useReveal()

  const filteredExperiences =
    activeFilter === filters[0]
      ? experienceCategories
      : experienceCategories.filter((item) => {
          const categoryTerms: Record<string, string> = {
            Educational: "Educational",
            "Group travel": "Group",
            Ecotourism: "Ecotourism",
            Pilgrimage: "Pilgrimage",
          }
          return item.title.includes(categoryTerms[activeFilter])
        })

  return (
    <>
      <PageHero
        eyebrow="TOURS & PACKAGES"
        title="Start with an idea. We’ll explore the possibilities together."
        copy="Choose a category below and enquire directly via WhatsApp. We’ll discuss available options, dates, and pricing based on your requirements."
        image={images.nature}
      />

      {/* TOUR PACKAGES — card grid matching homepage style */}
      <section
        className={`tour-packages reveal-section${packagesReveal.visible ? " is-visible" : ""}`}
        ref={packagesReveal.ref as React.RefObject<HTMLElement>}
      >
        <div className="container">
          <div className="tp-head reveal-item" style={{ "--delay": "0ms" } as React.CSSProperties}>
            <div className="tp-head__text">
              <Eyebrow>EXPLORE THE POSSIBILITIES</Eyebrow>
              <h2 className="tp-head__title">Our Tour Packages</h2>
              <p className="tp-head__sub">
                Carefully curated tours across Nigeria — from city day trips to
                faith-based journeys. Contact us to plan your experience.
              </p>
            </div>
          </div>

          {/* Filter row */}
          <div className="filter-row reveal-item" style={{ "--delay": "80ms" } as React.CSSProperties}>
            <span>Explore by category</span>
            {filters.map((item) => (
              <button
                className={activeFilter === item ? "is-active" : ""}
                key={item}
                onClick={() => setActiveFilter(item)}
                aria-pressed={activeFilter === item}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="tp-cards">
            {filteredExperiences.map((item, i) => (
              <a
                key={item.title}
                className="tp-card reveal-item"
                href={whatsappUrl(`Hello Tarek Travels and Logistics Limited, I would like to enquire about ${item.title}.`)}
                target="_blank"
                rel="noreferrer"
                style={{ "--delay": `${i * 80}ms` } as React.CSSProperties}
              >
                <div className="tp-card__img">
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <span className="tp-card__badge">{item.title}</span>
                </div>
                <div className="tp-card__body">
                  <h3 className="tp-card__title">{item.title}</h3>
                  <p className="tp-card__desc">{item.copy}</p>
                  <span className="tp-card__cta">
                    Enquire Now <ArrowRight size={14} />
                  </span>
                </div>
              </a>
            ))}
          </div>

          <div className="tp-footer reveal-item" style={{ "--delay": "500ms" } as React.CSSProperties}>
            <p>Pricing and dates are confirmed after your initial enquiry. No commitment required.</p>
            <Link className="button button--primary" to="/contact">
              Plan a Custom Experience <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* PROMISE BAND */}
      <section className="promise" aria-label="Our brand promise">
        <div className="promise__bg" style={{ backgroundImage: `url(${images.promise})` }} aria-hidden="true" />
        <div className="promise__overlay" aria-hidden="true" />
        <div className="promise__content">
          <Eyebrow light>PLAN YOUR NEXT JOURNEY</Eyebrow>
          <h2>Every trip starts<br /><em>with a conversation.</em></h2>
          <p>
            Tell us where you want to go, what you want to experience, and how many people are travelling.
            We’ll take care of the rest.
          </p>
          <strong>STRESS-FREE. RELIABLE. PERSONAL.</strong>
          <WhatsAppLink className="button button--champagne">
            Start Planning Today <ArrowRight size={16} />
          </WhatsAppLink>
        </div>
      </section>
    </>
  )
}

export function Contact() {
  const contactReveal = useReveal()
  return (
    <>
      <PageHero
        eyebrow="CONTACT US"
        title="Tell us what you’re planning."
        copy="Whether you have a clear plan or just an idea, reach out and we’ll take it from there — no commitment required."
      />

      <section
        className={`section contact-section reveal-section${contactReveal.visible ? " is-visible" : ""}`}
        ref={contactReveal.ref as React.RefObject<HTMLElement>}
      >
        <div className="container contact-grid">
          <div className="contact-aside reveal-item" style={{ "--delay": "0ms" } as React.CSSProperties}>
            <Eyebrow>DIRECT CONTACT</Eyebrow>
            <h2>We’re ready<br />to help.</h2>
            <p>
              WhatsApp is fastest. Call or email us if you prefer.
              We aim to respond within a few hours on business days.
            </p>
            <a
              href={whatsappUrl(
                "Hello Tarek Travels and Logistics Limited, I would like to make an inquiry about your services.",
              )}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle />
              <span>
                <small>WhatsApp</small>
                <strong>{PHONE_DISPLAY}</strong>
              </span>
            </a>
            <a href={PHONE_LINK}>
              <Phone />
              <span>
                <small>Telephone</small>
                <strong>{PHONE_DISPLAY}</strong>
              </span>
            </a>
            <a href={`mailto:${EMAIL}`}>
              <span className="mail-symbol">@</span>
              <span>
                <small>Email</small>
                <strong>{EMAIL}</strong>
              </span>
            </a>
            <div className="contact-hours">
              <strong>Helpful details to include</strong>
              <p>
                Service required, preferred date, destination or venue, group
                size, and budget where applicable.
              </p>
            </div>
          </div>
          <div className="reveal-item" style={{ "--delay": "150ms" } as React.CSSProperties}>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section faq-section">
        <div className="container faq-grid">
          <div>
            <Eyebrow>HELPFUL INFORMATION</Eyebrow>
            <h2>Common Questions.</h2>
            <p>Quick answers below. Not finding what you need? WhatsApp us directly — we respond the same day.</p>
            <a
              href={whatsappUrl("Hello Tarek Travels and Logistics Limited, I would like to make an inquiry.")}
              className="text-link faq-phone"
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={15} /> Chat on WhatsApp
            </a>
          </div>
          <FaqList items={faqs} />
        </div>
      </section>
    </>
  )
}

export function Privacy() {
  return (
    <>
      <PageHero
        eyebrow="PRIVACY"
        title="Privacy Policy"
        copy="How information shared through this website is handled."
      />
      <section className="section">
        <div className="container legal-copy">
          <h2>Information you choose to share</h2>
          <p>
            This website does not submit inquiry forms to a private database.
            The contact form prepares the details you enter in a WhatsApp
            message, which you review and send manually.
          </p>
          <h2>Contact information</h2>
          <p>
            If you contact Tarek Travels and Logistics Limited by phone, email, or WhatsApp,
            the information you provide is used to respond to your inquiry and
            discuss the requested service.
          </p>
          <h2>External services</h2>
          <p>
            WhatsApp and email links open third-party applications. Their own
            privacy policies apply when you use those services.
          </p>
          <h2>Questions</h2>
          <p>
            For privacy questions, email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            .
          </p>
        </div>
      </section>
    </>
  )
}

export function NotFound() {
  return (
    <section className="not-found">
      <div>
        <span>404</span>
        <Eyebrow>PAGE NOT FOUND</Eyebrow>
        <h1>Page not found.</h1>
        <p>The page you're looking for may have moved. Head back home or contact us directly.</p>
        <Link className="button button--primary" to="/">
          Return Home <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  )
}
