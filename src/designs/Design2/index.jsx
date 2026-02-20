import { useState } from 'react'
import './style.css'
import { LangProvider, useLang } from '../../shared/useLang'
import { useCounter } from '../../shared/useCounter'
import { useScrollReveal } from '../../shared/useScrollReveal'
import { useContactForm } from '../../shared/useContactForm'
import Logo from '../../shared/Logo'
import HeroMedia from '../../shared/HeroMedia'

/* ============================================================
   KAZAKHSTAN MAP SVG WATERMARK
   ============================================================ */
function KazakhstanMap({ className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 450 200"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d={`
          M 42 88
          L 52 72 L 60 58 L 72 48 L 85 45
          L 100 38 L 120 30 L 140 26 L 160 24
          L 180 28 L 200 28 L 220 35 L 240 30
          L 260 25 L 280 27 L 300 30 L 318 36
          L 340 45 L 355 55 L 368 65
          L 378 78 L 382 92 L 378 106
          L 368 116 L 352 124 L 336 128
          L 318 130 L 302 128 L 285 132
          L 268 136 L 250 138 L 232 136
          L 216 132 L 200 136 L 182 138
          L 164 135 L 148 130 L 132 124
          L 116 116 L 100 108 L 84 100
          L 68 96 L 52 96 L 42 92 Z
        `}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M 42 88 L 36 80 L 32 70 L 36 60 L 44 54 L 52 58 L 60 58"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/* ============================================================
   NAVBAR
   ============================================================ */
function Navbar() {
  const { lang, toggle, t } = useLang()
  const [open, setOpen] = useState(false)

  const navItems = [
    { label: t.nav.services, href: '#services' },
    { label: t.nav.about,    href: '#about' },
    { label: t.nav.clients,  href: '#clients' },
    { label: t.nav.contact,  href: '#contact' },
  ]

  function handleNavClick(e, href) {
    e.preventDefault()
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <>
      <nav className="d2-nav" role="navigation" aria-label="Main navigation">
        <div className="d2-nav__logo">
          <a href="#top" onClick={(e) => handleNavClick(e, '#top')} aria-label="ISL home">
            <Logo style={{ height: '36px', width: 'auto', filter: 'brightness(1.1)' }} />
          </a>
        </div>

        <ul className="d2-nav__links" role="list">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={(e) => handleNavClick(e, item.href)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="d2-nav__actions">
          <button
            className="d2-lang-toggle"
            onClick={toggle}
            aria-label={`Switch to ${lang === 'en' ? 'Russian' : 'English'}`}
          >
            <span className={`d2-lang-toggle__option${lang === 'en' ? ' active' : ''}`}>EN</span>
            <span className={`d2-lang-toggle__option${lang === 'ru' ? ' active' : ''}`}>RU</span>
          </button>

          <button
            className={`d2-hamburger${open ? ' open' : ''}`}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="d2-mobile-menu"
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </nav>

      <nav
        id="d2-mobile-menu"
        className={`d2-mobile-menu${open ? ' open' : ''}`}
        aria-hidden={!open}
        aria-label="Mobile navigation"
      >
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={(e) => handleNavClick(e, item.href)}
            tabIndex={open ? 0 : -1}
          >
            {item.label}
          </a>
        ))}
        <button
          className="d2-lang-toggle"
          onClick={() => { toggle(); setOpen(false) }}
          aria-label={`Switch to ${lang === 'en' ? 'Russian' : 'English'}`}
          style={{ alignSelf: 'flex-start', marginTop: '0.5rem' }}
        >
          <span className={`d2-lang-toggle__option${lang === 'en' ? ' active' : ''}`}>EN</span>
          <span className={`d2-lang-toggle__option${lang === 'ru' ? ' active' : ''}`}>RU</span>
        </button>
      </nav>
    </>
  )
}

/* ============================================================
   HERO
   ============================================================ */
function Hero() {
  const { t } = useLang()
  const revealContent = useScrollReveal()

  function handleScroll(href) {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="top" className="d2-hero" aria-label="Hero">
      <div className="d2-hero__bg" aria-hidden="true" />
      <div className="d2-hero__glow" aria-hidden="true" />
      <div className="d2-hero__scan" aria-hidden="true" />

      <div className="d2-hero__inner">
        <div className="d2-hero__content" ref={revealContent}>
          <span className="d2-hero__eyebrow" aria-label="ISL Technology">
            ISL Technology
          </span>

          <h1 className="d2-hero__headline">
            {t.hero.headline.split(' ').map((word, i, arr) =>
              i === arr.length - 1 ? (
                <span key={i}>{word}</span>
              ) : (
                `${word} `
              )
            )}
          </h1>

          <p className="d2-hero__subtext">{t.hero.subtext}</p>

          <div className="d2-hero__ctas">
            <button className="d2-btn-primary" onClick={() => handleScroll('#services')} type="button">
              {t.hero.cta1}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="d2-btn-secondary" onClick={() => handleScroll('#contact')} type="button">
              {t.hero.cta2}
            </button>
          </div>
        </div>

        <div className="d2-hero__media" aria-hidden="true">
          <div className="d2-hero__media-wrap">
            <HeroMedia style={{ width: '100%', height: 'auto', display: 'block' }} />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   SERVICE CARD
   ============================================================ */
function ServiceCard({ icon, name, desc }) {
  const ref = useScrollReveal({ threshold: 0.12 })

  return (
    <article className="d2-service-card" ref={ref}>
      <div className="d2-service-icon" aria-hidden="true">{icon}</div>
      <h3 className="d2-service-name">{name}</h3>
      <p className="d2-service-desc">{desc}</p>
    </article>
  )
}

/* ============================================================
   SERVICES SECTION
   ============================================================ */
function Services() {
  const { t } = useLang()
  const headerRef = useScrollReveal()

  const services = [
    { key: 'consulting', icon: '\u2B21', name: t.services.consulting.name, desc: t.services.consulting.desc },
    { key: 'vision',     icon: '\u25C9', name: t.services.vision.name,     desc: t.services.vision.desc },
    { key: 'monitoring', icon: '\u25C8', name: t.services.monitoring.name, desc: t.services.monitoring.desc },
    { key: 'defense',    icon: '\u25C6', name: t.services.defense.name,    desc: t.services.defense.desc },
  ]

  return (
    <section id="services" className="d2-section d2-services" aria-labelledby="services-title">
      <div className="d2-container">
        <header className="d2-section-header" ref={headerRef}>
          <span className="d2-section-eyebrow">What We Do</span>
          <h2 id="services-title" className="d2-section-title">{t.services.title}</h2>
          <p className="d2-section-subtitle">{t.services.subtitle}</p>
        </header>

        <div className="d2-services-grid" role="list">
          {services.map((s) => (
            <div key={s.key} role="listitem">
              <ServiceCard icon={s.icon} name={s.name} desc={s.desc} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   METRICS — Animated KPI counters
   ============================================================ */
function MetricItem({ value, label }) {
  const isNeg = value.startsWith('-')
  const isPos = value.startsWith('+')
  const prefix = isNeg ? '-' : isPos ? '+' : ''
  const numStr = value.replace(/[^0-9]/g, '')
  const numericPart = parseInt(numStr, 10)
  const suffix = value.replace(/^[+-]?\d+/, '')
  const { count, ref } = useCounter(isNaN(numericPart) ? 0 : numericPart, 2200)

  return (
    <div className="d2-metric" ref={ref}>
      <div className="d2-metric__value" aria-label={`${label}: ${value}`}>
        {prefix}{count}{suffix}
      </div>
      <div className="d2-metric__label">{label}</div>
    </div>
  )
}

function Metrics() {
  const { t } = useLang()
  const headerRef = useScrollReveal()

  return (
    <section className="d2-section d2-metrics" aria-label="Proven Impact">
      <div className="d2-container">
        <header className="d2-section-header" ref={headerRef}>
          <span className="d2-section-eyebrow">{t.metrics.tag}</span>
          <h2 className="d2-section-title">{t.metrics.title}</h2>
          <p className="d2-section-subtitle">{t.metrics.subtitle}</p>
        </header>

        <div className="d2-metrics-grid" role="list">
          {t.metrics.items.map((item, i) => (
            <div key={i} className="d2-metrics-cell" role="listitem">
              <MetricItem value={item.value} label={item.label} />
              {i < t.metrics.items.length - 1 && (
                <div className="d2-metrics-divider" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   OVERSIZED STAT — Design-scale animated counter
   ============================================================ */
function BigStat({ label, rawValue }) {
  const cleaned = rawValue.replace(/\s/g, '')
  const numericPart = parseInt(cleaned, 10)
  const suffix = isNaN(numericPart) ? '' : cleaned.replace(String(numericPart), '')
  const target = isNaN(numericPart) ? 0 : numericPart
  const { count, ref } = useCounter(target, 2000)

  const display = isNaN(numericPart) ? rawValue : `${count.toLocaleString()}${suffix}`

  return (
    <div className="d2-big-stat" ref={ref}>
      <div className="d2-big-stat__number" aria-label={`${label}: ${rawValue}`}>
        {display}
      </div>
      <div className="d2-big-stat__label">{label}</div>
    </div>
  )
}

/* ============================================================
   ABOUT SECTION — Oversized stats + KZ map + two-column lower
   ============================================================ */
function About() {
  const { t } = useLang()
  const statsRef = useScrollReveal({ threshold: 0.08 })
  const leftRef = useScrollReveal({ threshold: 0.1 })
  const rightRef = useScrollReveal({ threshold: 0.1 })

  const stats = [
    { label: t.about.stats.camerasLabel,  rawValue: t.about.stats.cameras },
    { label: t.about.stats.sensorsLabel,  rawValue: t.about.stats.sensors },
    { label: t.about.stats.projectsLabel, rawValue: t.about.stats.projects },
    { label: t.about.stats.uptimeLabel,   rawValue: t.about.stats.uptime },
  ]

  return (
    <section id="about" className="d2-section d2-about" aria-labelledby="about-title">
      {/* Kazakhstan map SVG watermark */}
      <KazakhstanMap className="d2-about__kz-map" />

      <div className="d2-container">
        {/* Section eyebrow */}
        <div className="d2-about__eyebrow-row">
          <span className="d2-section-eyebrow">About ISL</span>
        </div>

        {/* Oversized stats row */}
        <div className="d2-about__stats-row" ref={statsRef} aria-label="Company statistics">
          {stats.map((stat, i) => (
            <div key={stat.label} className="d2-about__stats-cell">
              <BigStat label={stat.label} rawValue={stat.rawValue} />
              {i < stats.length - 1 && (
                <div className="d2-about__stats-divider" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>

        {/* Two-column lower section */}
        <div className="d2-about__lower">
          {/* Left: title + description */}
          <div className="d2-about__left" ref={leftRef}>
            <div>
              <h2 id="about-title" className="d2-about__title">{t.about.title}</h2>
              <p className="d2-about__subtitle">{t.about.subtitle}</p>
            </div>
            <p className="d2-about__desc">{t.about.description}</p>
            {t.about.descriptionExtra && (
              <p className="d2-about__desc d2-about__desc--extra">{t.about.descriptionExtra}</p>
            )}
          </div>

          {/* Right: compliance badges */}
          <div className="d2-about__right" ref={rightRef}>
            <div className="d2-about__compliance">
              <p className="d2-compliance-label">{t.about.compliance.title}</p>
              <div className="d2-compliance-cards">
                {t.about.compliance.items.map((item, i) => (
                  <div className="d2-compliance-card" key={i}>
                    <div className="d2-compliance-card__org">{item.org}</div>
                    <div className="d2-compliance-card__detail">{item.detail}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   PROJECTS SECTION (replaces Clients)
   ============================================================ */
function ProjectCard({ project, index }) {
  const ref = useScrollReveal({ threshold: 0.1 })

  return (
    <div ref={ref} style={{ transitionDelay: `${index * 80}ms` }}>
      <div className="d2-project-card" aria-label={project.name}>
        <div className="d2-project-card__sector" aria-hidden="true">{project.sector}</div>
        <div className="d2-project-card__name">{project.name}</div>
        <div className="d2-project-card__detail">{project.detail}</div>
      </div>
    </div>
  )
}

function Clients() {
  const { t } = useLang()
  const headerRef = useScrollReveal()

  return (
    <section id="clients" className="d2-section d2-clients" aria-labelledby="clients-title">
      <div className="d2-container">
        <header className="d2-section-header" ref={headerRef}>
          <span className="d2-section-eyebrow">Trust</span>
          <h2 id="clients-title" className="d2-section-title">{t.clients.title}</h2>
          <p className="d2-section-subtitle">{t.clients.subtitle}</p>
        </header>

        <div className="d2-projects-grid" role="list">
          {t.clients.projects.map((project, i) => (
            <div key={i} role="listitem">
              <ProjectCard project={project} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   CONTACT SECTION
   ============================================================ */
function Contact() {
  const { t } = useLang()
  const { formData, handleChange, handleSubmit, submitted } = useContactForm()
  const infoRef = useScrollReveal()
  const formRef = useScrollReveal({ threshold: 0.08 })

  const details = [
    { key: 'address', icon: '\uD83D\uDCCD', label: 'Address', value: t.contact.address, href: null },
    { key: 'phone',   icon: '\uD83D\uDCDE', label: 'Phone',   value: t.contact.phone,   href: `tel:${t.contact.phone.replace(/\s/g, '')}` },
    { key: 'email',   icon: '\u2709',        label: 'Email',   value: t.contact.email,   href: `mailto:${t.contact.email}` },
    { key: 'bin',     icon: '\uD83C\uDFE2',  label: 'BIN',     value: t.contact.bin,     href: null },
  ]

  return (
    <section id="contact" className="d2-section d2-contact" aria-labelledby="contact-title">
      <div className="d2-container">
        <div className="d2-contact__grid">
          <div className="d2-contact__info" ref={infoRef}>
            <div>
              <h2 id="contact-title" className="d2-contact__info-title">{t.contact.title}</h2>
              <p className="d2-contact__info-subtitle">{t.contact.subtitle}</p>
            </div>
            <ul className="d2-contact__detail-list" role="list">
              {details.map((d) => (
                <li key={d.key} className="d2-contact__detail">
                  <div className="d2-contact__detail-icon" aria-hidden="true">{d.icon}</div>
                  <div className="d2-contact__detail-text">
                    <span className="d2-contact__detail-label">{d.label}</span>
                    <span className="d2-contact__detail-value">
                      {d.href ? <a href={d.href}>{d.value}</a> : d.value}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div ref={formRef}>
            <div className="d2-contact-form-card">
              {submitted ? (
                <div className="d2-form-thanks" role="alert" aria-live="polite">
                  <div className="d2-form-thanks__icon" aria-hidden="true">&#10003;</div>
                  <p className="d2-form-thanks__text">{t.contact.form.thanks}</p>
                </div>
              ) : (
                <form className="d2-form" onSubmit={handleSubmit} noValidate aria-label="Contact form">
                  <div className="d2-form-row">
                    <div className="d2-form-group">
                      <label htmlFor="d2-name" className="d2-form-label">{t.contact.form.name}</label>
                      <input id="d2-name" className="d2-form-input" type="text" name="name" value={formData.name} onChange={handleChange} placeholder={t.contact.form.name} required autoComplete="name" />
                    </div>
                    <div className="d2-form-group">
                      <label htmlFor="d2-email" className="d2-form-label">{t.contact.form.email}</label>
                      <input id="d2-email" className="d2-form-input" type="email" name="email" value={formData.email} onChange={handleChange} placeholder={t.contact.form.email} required autoComplete="email" />
                    </div>
                  </div>
                  <div className="d2-form-group">
                    <label htmlFor="d2-company" className="d2-form-label">{t.contact.form.company}</label>
                    <input id="d2-company" className="d2-form-input" type="text" name="company" value={formData.company} onChange={handleChange} placeholder={t.contact.form.company} autoComplete="organization" />
                  </div>
                  <div className="d2-form-group">
                    <label htmlFor="d2-message" className="d2-form-label">{t.contact.form.message}</label>
                    <textarea id="d2-message" className="d2-form-textarea" name="message" value={formData.message} onChange={handleChange} placeholder={t.contact.form.message} required rows={5} />
                  </div>
                  <button type="submit" className="d2-form-submit">{t.contact.form.submit}</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   FOOTER
   ============================================================ */
function Footer() {
  const { t } = useLang()

  const navItems = [
    { label: t.nav.services, href: '#services' },
    { label: t.nav.about,    href: '#about' },
    { label: t.nav.clients,  href: '#clients' },
    { label: t.nav.contact,  href: '#contact' },
  ]

  function handleClick(e, href) {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <footer className="d2-footer" role="contentinfo">
      <div className="d2-footer__inner">
        <div className="d2-footer__left">
          <div className="d2-footer__logo">
            <Logo style={{ height: '28px', width: 'auto', opacity: 0.7, filter: 'brightness(1.2)' }} />
          </div>
          <div>
            <p className="d2-footer__copyright">{t.footer.copyright}</p>
            <p className="d2-footer__bin">{t.footer.bin}</p>
          </div>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="d2-footer__links" role="list">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={(e) => handleClick(e, item.href)}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}

/* ============================================================
   ROOT
   ============================================================ */
function Design2Inner() {
  return (
    <div className="design2">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Metrics />
        <About />
        <Clients />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default function Design2() {
  return (
    <LangProvider>
      <Design2Inner />
    </LangProvider>
  )
}
