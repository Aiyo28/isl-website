import { useState, useEffect, useRef } from 'react'
import './style.css'
import { LangProvider, useLang } from '../../shared/useLang'
import { useScrollReveal } from '../../shared/useScrollReveal'
import { useContactForm } from '../../shared/useContactForm'
import { useCounter } from '../../shared/useCounter'
import Logo from '../../shared/Logo'

/* ============================================================
   TYPING ANIMATION HOOK
   ============================================================ */
function useTypingAnimation(text, speed = 48) {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)
  const indexRef = useRef(0)
  const timerRef = useRef(null)

  useEffect(() => {
    indexRef.current = 0
    setDisplayed('')
    setDone(false)

    // Short delay before starting — lets the glitch settle
    const startDelay = setTimeout(() => {
      timerRef.current = setInterval(() => {
        indexRef.current += 1
        setDisplayed(text.slice(0, indexRef.current))
        if (indexRef.current >= text.length) {
          clearInterval(timerRef.current)
          setDone(true)
        }
      }, speed)
    }, 400)

    return () => {
      clearTimeout(startDelay)
      clearInterval(timerRef.current)
    }
  }, [text, speed])

  return { displayed, done }
}

/* ============================================================
   NAVBAR
   ============================================================ */
function Navbar({ theme, toggleTheme }) {
  const { lang, toggle, t } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: t.nav.services,   href: '#d6-services' },
    { label: t.nav.industries, href: '#d6-industries' },
    { label: t.nav.clients,    href: '#d6-clients' },
    { label: t.nav.about,      href: '#d6-about' },
    { label: t.nav.contact,    href: '#d6-contact' },
  ]

  function handleNavClick(e, href) {
    e.preventDefault()
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const logoFilter = theme === 'dark' ? 'brightness(0) invert(1)' : 'none'

  return (
    <>
      <nav
        className={`d6-nav${scrolled ? ' d6-nav--scrolled' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="d6-nav__inner">
          <a
            className="d6-nav__logo"
            href="#d6-top"
            onClick={(e) => handleNavClick(e, '#d6-top')}
            aria-label="ISL — home"
          >
            <Logo
              style={{ height: '28px', width: 'auto', filter: logoFilter }}
            />
          </a>

          <ul className="d6-nav__links" role="list">
            {navItems.map((item, i) => (
              <li key={item.href}>
                {i > 0 && <span className="d6-nav__sep" aria-hidden="true">/</span>}
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="d6-nav__link"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="d6-nav__actions">
            <button
              className="d6-theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
              type="button"
            >
              <span className={theme === 'dark' ? 'd6-theme-active' : ''}>[DARK]</span>
              <span className="d6-lang-sep" aria-hidden="true"> / </span>
              <span className={theme === 'light' ? 'd6-theme-active' : ''}>[LIGHT]</span>
            </button>

            <button
              className="d6-lang-toggle"
              onClick={toggle}
              aria-label={`Switch to ${lang === 'en' ? 'Russian' : 'English'}`}
              type="button"
            >
              <span className={`d6-lang-opt${lang === 'ru' ? ' d6-lang-opt--active' : ''}`}>[RU]</span>
              <span className="d6-lang-sep" aria-hidden="true"> / </span>
              <span className={`d6-lang-opt${lang === 'en' ? ' d6-lang-opt--active' : ''}`}>[EN]</span>
            </button>

            <button
              className={`d6-hamburger${open ? ' d6-hamburger--open' : ''}`}
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="d6-mobile-menu"
              type="button"
            >
              <span aria-hidden="true" />
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>

      <nav
        id="d6-mobile-menu"
        className={`d6-mobile-menu${open ? ' d6-mobile-menu--open' : ''}`}
        aria-hidden={!open}
        aria-label="Mobile navigation"
      >
        <ul role="list">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                tabIndex={open ? 0 : -1}
                className="d6-mobile-menu__link"
              >
                <span className="d6-mobile-menu__arrow" aria-hidden="true">→</span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="d6-mobile-menu__lang">
          <button
            className="d6-theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            tabIndex={open ? 0 : -1}
            type="button"
          >
            <span className={theme === 'dark' ? 'd6-theme-active' : ''}>[DARK]</span>
            <span className="d6-lang-sep" aria-hidden="true"> / </span>
            <span className={theme === 'light' ? 'd6-theme-active' : ''}>[LIGHT]</span>
          </button>

          <button
            className="d6-lang-toggle"
            onClick={() => { toggle(); setOpen(false) }}
            aria-label={`Switch to ${lang === 'en' ? 'Russian' : 'English'}`}
            tabIndex={open ? 0 : -1}
            type="button"
          >
            <span className={`d6-lang-opt${lang === 'ru' ? ' d6-lang-opt--active' : ''}`}>[RU]</span>
            <span className="d6-lang-sep" aria-hidden="true"> / </span>
            <span className={`d6-lang-opt${lang === 'en' ? ' d6-lang-opt--active' : ''}`}>[EN]</span>
          </button>
        </div>
      </nav>
    </>
  )
}

/* ============================================================
   HERO
   ============================================================ */
function Hero() {
  const { t } = useLang()
  const headline = t.hero.headline.toUpperCase()
  const { displayed, done } = useTypingAnimation(headline, 40)

  function scrollTo(href) {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="d6-top" className="d6-hero d6-has-scanlines" aria-label="Hero">
      {/* CSS grid overlay */}
      <div className="d6-hero__grid" aria-hidden="true" />
      {/* Scanlines overlay */}
      <div className="d6-scanlines" aria-hidden="true" />

      <div className="d6-hero__inner">
        {/* System label */}
        <div className="d6-hero__system-label" aria-hidden="true">
          // ISL SECURITY PLATFORM
        </div>

        {/* Headline with typing animation */}
        <h1 className="d6-hero__headline d6-glitch" aria-label={headline}>
          <span aria-hidden="true">{displayed}</span>
          <span
            className={`d6-cursor${done ? ' d6-cursor--blink' : ''}`}
            aria-hidden="true"
          />
        </h1>

        {/* Subtitle */}
        <p className="d6-hero__subtext">{t.hero.subtext}</p>

        {/* CTA */}
        <button
          className="d6-btn-outline"
          onClick={() => scrollTo('#d6-services')}
          type="button"
        >
          {t.hero.cta1}
        </button>

        {/* D6-4: Terminal status block */}
        <pre className="d6-hero__status" aria-label="System status readout" role="img">
          <span className="d6-status__frame">{'┌─ SYSTEM STATUS ────────────────────┐'}</span>{'\n'}
          <span className="d6-status__frame">{'│'}</span>{' '}
          <span className="d6-status__key">{'CAMERAS  '}</span>
          <span className="d6-status__val">{'14,000+'}</span>
          {' '}
          <span className="d6-status__bar">{'[■■■■■■■■]'}</span>
          {' '}
          <span className="d6-status__ok">OK</span>
          {' '}
          <span className="d6-status__frame">{'│'}</span>{'\n'}
          <span className="d6-status__frame">{'│'}</span>{' '}
          <span className="d6-status__key">{'SENSORS   '}</span>
          <span className="d6-status__val">{' 1,000+'}</span>
          {' '}
          <span className="d6-status__bar">{'[■■■■■■■ ]'}</span>
          {' '}
          <span className="d6-status__ok">OK</span>
          {' '}
          <span className="d6-status__frame">{'│'}</span>{'\n'}
          <span className="d6-status__frame">{'│'}</span>{' '}
          <span className="d6-status__key">{'THREATS       '}</span>
          <span className="d6-status__val">{'0'}</span>
          {' '}
          <span className="d6-status__bar">{'[        ]'}</span>
          {' '}
          <span className="d6-status__ok">OK</span>
          {' '}
          <span className="d6-status__frame">{'│'}</span>{'\n'}
          <span className="d6-status__frame">{'│'}</span>{' '}
          <span className="d6-status__key">{'UPTIME   '}</span>
          <span className="d6-status__val">{'99.97%'}</span>
          {'                    '}
          <span className="d6-status__frame">{'│'}</span>{'\n'}
          <span className="d6-status__frame">{'└────────────────────────────────────┘'}</span>
          <span className="d6-status__cursor" aria-hidden="true">█</span>
        </pre>

        {/* Horizontal rule */}
        <div className="d6-hero__rule" aria-hidden="true" />
      </div>
    </section>
  )
}

/* ============================================================
   SERVICE ROW
   ============================================================ */
function ServiceRow({ index, name, desc }) {
  const ref = useScrollReveal({ threshold: 0.1 })
  const idx = String(index).padStart(2, '0')

  return (
    <div className="d6-service-row" ref={ref} style={{ transitionDelay: `${index * 60}ms` }}>
      <span className="d6-service-row__index" aria-hidden="true">{idx}</span>
      <div className="d6-service-row__body">
        <span className="d6-service-row__name">{name}</span>
        <span className="d6-service-row__desc">{desc}</span>
      </div>
      <span className="d6-service-row__arrow" aria-hidden="true">→</span>
    </div>
  )
}

/* ============================================================
   SERVICES
   ============================================================ */
function Services() {
  const { t } = useLang()
  const headerRef = useScrollReveal()

  const serviceKeys = [
    'consulting',
    'vision',
    'monitoring',
    'defense',
    'faceRecognition',
    'droneInspection',
  ]

  return (
    <section id="d6-services" className="d6-services d6-section" aria-labelledby="d6-services-title">
      <div className="d6-container">
        <header className="d6-section-header" ref={headerRef}>
          <p className="d6-section-label" aria-hidden="true">// SERVICES</p>
          <h2 id="d6-services-title" className="d6-section-title">
            {t.services.title.toUpperCase()}
          </h2>
        </header>

        <div className="d6-service-table" role="list" aria-label="Services">
          {serviceKeys.map((key, i) => (
            <div key={key} role="listitem">
              <ServiceRow
                index={i + 1}
                name={t.services[key].name}
                desc={t.services[key].desc}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   INDUSTRIES
   ============================================================ */
function IndustryCard({ item, index }) {
  const ref = useScrollReveal({ threshold: 0.1 })

  return (
    <article
      className="d6-industry-card"
      ref={ref}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <h3 className="d6-industry-card__name">{item.name}</h3>
      <p className="d6-industry-card__desc">{item.desc}</p>
      <div className="d6-industry-card__tags" aria-label="Tags">
        {item.tags.map((tag, i) => (
          <span key={i}>
            {i > 0 && <span className="d6-industry-card__tag-sep" aria-hidden="true"> / </span>}
            <span className="d6-industry-card__tag">{tag.toUpperCase()}</span>
          </span>
        ))}
      </div>
    </article>
  )
}

function Industries() {
  const { t } = useLang()
  const headerRef = useScrollReveal()

  return (
    <section id="d6-industries" className="d6-industries d6-section" aria-labelledby="d6-industries-title">
      <div className="d6-container">
        <header className="d6-section-header" ref={headerRef}>
          <p className="d6-section-label" aria-hidden="true">// INDUSTRIES</p>
          <h2 id="d6-industries-title" className="d6-section-title">
            {t.industries.title.toUpperCase()}
          </h2>
        </header>

        <div className="d6-industries-grid" role="list" aria-label="Industries">
          {t.industries.items.map((item, i) => (
            <div key={i} role="listitem">
              <IndustryCard item={item} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   STATS  (D6-2: now uses all 4 metrics)
   ============================================================ */
function StatItem({ value, label, isLast }) {
  const ref = useScrollReveal({ threshold: 0.2 })

  // Extract numeric and format with leading zeros to 3 digits
  const raw = value.replace(/[^0-9]/g, '')
  const numeric = parseInt(raw, 10)
  let display = value

  if (!isNaN(numeric)) {
    // Pad the numeric part to 3 digits
    const padded = String(numeric).padStart(3, '0')
    display = value.replace(raw, padded)
  }

  return (
    <>
      <div className="d6-stat" ref={ref}>
        <div className="d6-stat__value" aria-label={`${label}: ${value}`}>{display}</div>
        <div className="d6-stat__label">{label}</div>
      </div>
      {!isLast && <div className="d6-stat__divider" aria-hidden="true" />}
    </>
  )
}

function Stats() {
  const { t } = useLang()
  const wrapRef = useScrollReveal({ threshold: 0.15 })

  // D6-2: Use all 4 metrics items
  const items = t.metrics.items

  return (
    <section className="d6-stats d6-section" aria-label="Key statistics">
      <div className="d6-container">
        <div className="d6-stats__row" ref={wrapRef} role="list" aria-label="Statistics">
          {items.map((item, i) => (
            <div key={i} className="d6-stats__cell" role="listitem">
              <StatItem value={item.value} label={item.label} isLast={i === items.length - 1} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   PARTNERS  (D6-3: enhanced visibility + bracket notation)
   ============================================================ */
function Partners() {
  const { t } = useLang()
  const headerRef = useScrollReveal()
  const logosRef = useScrollReveal({ threshold: 0.1 })

  return (
    <section id="d6-partners" className="d6-partners d6-section" aria-labelledby="d6-partners-title">
      <div className="d6-container">
        <header className="d6-section-header" ref={headerRef}>
          <p className="d6-section-label" aria-hidden="true">// TRUSTED BY</p>
          <h2 id="d6-partners-title" className="d6-section-title sr-only">
            {t.partners.title.toUpperCase()}
          </h2>
        </header>

        <div className="d6-partners__logos" ref={logosRef} aria-label="Partner organizations">
          {t.partners.logos.map((name, i) => (
            <span key={i} className="d6-partner-name" title={name}>
              [{name.toUpperCase()}]
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   ABOUT  (D6-1: new section between Partners and Case Studies)
   ============================================================ */
function AboutStatRow({ label, value, dots }) {
  // Extract leading integer (stops at space or non-digit) for animation target.
  // E.g. "14 000+" → leading "14" → we animate 14000 by using the full stripped number.
  // "24/7" → no clean leading integer → animate = false.
  const strippedDigits = value.replace(/[^0-9]/g, '') // all digits concatenated
  const leadMatch = value.match(/^[0-9\s]+/)           // leading digits+spaces only
  const shouldAnimate = leadMatch && !value.includes('/')
  const targetNum = shouldAnimate ? parseInt(strippedDigits, 10) : 0
  const suffix = shouldAnimate ? value.replace(/[0-9\s]/g, '') : ''

  const { count, ref: counterRef } = useCounter(targetNum, 1800)
  const revealRef = useScrollReveal({ threshold: 0.1 })

  // If animating: reconstruct with animated count + suffix (e.g. "14000+")
  // For non-numeric values like "24/7": show as-is
  const displayVal = shouldAnimate
    ? `${count.toLocaleString()}${suffix}`
    : value

  // Merge both refs into a single callback ref
  function setRef(el) {
    revealRef.current = el
    counterRef.current = el
  }

  return (
    <div className="d6-about-stat-row" ref={setRef}>
      <span className="d6-about-stat-row__key">{label}</span>
      <span className="d6-about-stat-row__dots" aria-hidden="true">
        {'·'.repeat(dots || 12)}
      </span>
      <span className="d6-about-stat-row__val">{displayVal}</span>
    </div>
  )
}

function About() {
  const { t } = useLang()
  const headerRef = useScrollReveal()
  const descRef = useScrollReveal({ threshold: 0.1 })
  const statsRef = useScrollReveal({ threshold: 0.1 })
  const certRef = useScrollReveal({ threshold: 0.1 })

  const stats = [
    { label: 'CAMERAS',  value: t.about.stats.cameras,  dots: 10 },
    { label: 'SENSORS',  value: t.about.stats.sensors,   dots: 10 },
    { label: 'PROJECTS', value: t.about.stats.projects,  dots: 9  },
    { label: 'UPTIME',   value: t.about.stats.uptime,    dots: 10 },
  ]

  return (
    <section id="d6-about" className="d6-about d6-section d6-has-scanlines" aria-labelledby="d6-about-title">
      <div className="d6-scanlines" aria-hidden="true" />
      <div className="d6-container">
        <header className="d6-section-header" ref={headerRef}>
          <p className="d6-section-label" aria-hidden="true">// ABOUT_ISL</p>
          <h2 id="d6-about-title" className="d6-section-title">
            {t.about.title.toUpperCase()}
          </h2>
          <p className="d6-about__subtitle">{t.about.subtitle}</p>
        </header>

        <div className="d6-about__grid">
          {/* Left: description */}
          <div className="d6-about__desc-col" ref={descRef}>
            <p className="d6-about__desc">
              <span className="d6-about__prompt" aria-hidden="true">&gt;&nbsp;</span>
              {t.about.description}
            </p>
            <p className="d6-about__desc d6-about__desc--extra" style={{ transitionDelay: '80ms' }}>
              <span className="d6-about__prompt" aria-hidden="true">&gt;&nbsp;</span>
              {t.about.descriptionExtra}
            </p>

            {/* Compliance */}
            <div className="d6-about__compliance" ref={certRef}>
              <p className="d6-about__compliance-label" aria-hidden="true">
                // {t.about.compliance.title.toUpperCase()}
              </p>
              <p className="d6-about__compliance-list">
                {t.about.compliance.items.map((item, i) => (
                  <span key={i}>
                    {i > 0 && <span className="d6-about__compliance-sep" aria-hidden="true"> / </span>}
                    <span className="d6-about__compliance-item" title={item.detail}>{item.org}</span>
                  </span>
                ))}
              </p>
            </div>
          </div>

          {/* Right: stats table */}
          <div className="d6-about__stats-col" ref={statsRef}>
            <p className="d6-about__stats-label" aria-hidden="true">// METRICS</p>
            <div className="d6-about__stats-table" role="list" aria-label="Company statistics">
              {stats.map((s, i) => (
                <div key={i} role="listitem" style={{ transitionDelay: `${i * 80}ms` }}>
                  <AboutStatRow
                    label={s.label}
                    value={s.value}
                    dots={s.dots}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   CASE STUDIES
   ============================================================ */
function CaseEntry({ item, index, isLast }) {
  const ref = useScrollReveal({ threshold: 0.1 })

  return (
    <>
      <article
        className="d6-case"
        ref={ref}
        style={{ transitionDelay: `${index * 100}ms` }}
      >
        <h3 className="d6-case__title">{item.title.toUpperCase()}</h3>
        <div className="d6-case__client">
          <span className="d6-case__client-label">CLIENT:</span>
          <span className="d6-case__client-name">{item.client}</span>
        </div>
        <p className="d6-case__desc">{item.desc}</p>
        <div className="d6-case__metric">
          RESULT: <span className="d6-case__metric-value">{item.metricValue.toUpperCase()}</span>
          {' '}&mdash;{' '}
          <span className="d6-case__metric-label">{item.metric.toUpperCase()}</span>
        </div>
      </article>
      {!isLast && <div className="d6-case__rule" aria-hidden="true" />}
    </>
  )
}

function CaseStudies() {
  const { t } = useLang()
  const headerRef = useScrollReveal()

  return (
    <section id="d6-clients" className="d6-case-studies d6-section" aria-labelledby="d6-cases-title">
      <div className="d6-scanlines" aria-hidden="true" />
      <div className="d6-container">
        <header className="d6-section-header" ref={headerRef}>
          <p className="d6-section-label" aria-hidden="true">// CASE FILES</p>
          <h2 id="d6-cases-title" className="d6-section-title">
            {t.caseStudies.title.toUpperCase()}
          </h2>
        </header>

        <div className="d6-cases-list">
          {t.caseStudies.items.map((item, i) => (
            <CaseEntry
              key={i}
              item={item}
              index={i}
              isLast={i === t.caseStudies.items.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   CONTACT
   ============================================================ */
function Contact() {
  const { t } = useLang()
  const { formData, handleChange, handleSubmit, submitted, sending, error } = useContactForm()
  const leftRef = useScrollReveal({ threshold: 0.1 })
  const rightRef = useScrollReveal({ threshold: 0.08 })

  const contactDetails = [
    { key: 'loc', label: 'LOC:', value: t.contact.address, href: null },
    { key: 'tel', label: 'TEL:', value: t.contact.phone,   href: `tel:${t.contact.phone.replace(/\s/g, '')}` },
    { key: 'msg', label: 'MSG:', value: t.contact.email,   href: `mailto:${t.contact.email}` },
  ]

  return (
    <section id="d6-contact" className="d6-contact d6-section" aria-labelledby="d6-contact-title">
      <div className="d6-container">
        <div className="d6-contact__grid">
          {/* Left column */}
          <div className="d6-contact__left" ref={leftRef}>
            <p className="d6-section-label" aria-hidden="true">// CONTACT</p>
            <h2 id="d6-contact-title" className="d6-section-title">
              {t.contact.title.toUpperCase()}
            </h2>
            <ul className="d6-contact__details" role="list">
              {contactDetails.map((d) => (
                <li key={d.key} className="d6-contact__detail">
                  <span className="d6-contact__detail-label">{d.label}</span>
                  <span className="d6-contact__detail-value">
                    {d.href
                      ? <a href={d.href} className="d6-contact__detail-link">{d.value}</a>
                      : d.value
                    }
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column — form */}
          <div className="d6-contact__right" ref={rightRef}>
            {submitted ? (
              <div className="d6-form-thanks" role="alert" aria-live="polite">
                <p className="d6-form-thanks__prompt">{'>'} {t.contact.form.thanks}</p>
              </div>
            ) : (
              <form
                className="d6-form"
                onSubmit={handleSubmit}
                noValidate
                aria-label="Contact form"
              >
                <div className="d6-form-row">
                  <div className="d6-form-group">
                    <label htmlFor="d6-name" className="d6-form-label">
                      {t.contact.form.name}
                    </label>
                    <input
                      id="d6-name"
                      className="d6-form-input"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={t.contact.form.name}
                      required
                      autoComplete="name"
                    />
                  </div>
                  <div className="d6-form-group">
                    <label htmlFor="d6-email" className="d6-form-label">
                      {t.contact.form.email}
                    </label>
                    <input
                      id="d6-email"
                      className="d6-form-input"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder={t.contact.form.email}
                      required
                      autoComplete="email"
                    />
                  </div>
                </div>
                <div className="d6-form-group">
                  <label htmlFor="d6-company" className="d6-form-label">
                    {t.contact.form.company}
                  </label>
                  <input
                    id="d6-company"
                    className="d6-form-input"
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder={t.contact.form.company}
                    autoComplete="organization"
                  />
                </div>
                <div className="d6-form-group">
                  <label htmlFor="d6-message" className="d6-form-label">
                    {t.contact.form.message}
                  </label>
                  <textarea
                    id="d6-message"
                    className="d6-form-textarea"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={t.contact.form.message}
                    required
                    rows={5}
                  />
                </div>
                <button type="submit" className="d6-form-submit" disabled={sending}>
                  {sending ? '...' : t.contact.form.submit.toUpperCase()}
                </button>
                {error && <p className="d6-form-error">{error}</p>}
              </form>
            )}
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

  const col1 = [
    { label: t.nav.services,   href: '#d6-services' },
    { label: t.nav.industries, href: '#d6-industries' },
    { label: t.nav.clients,    href: '#d6-clients' },
  ]
  const col2 = [
    { label: t.nav.about,    href: '#d6-about' },
    { label: t.nav.contact,  href: '#d6-contact' },
  ]
  const col3 = [
    { label: t.contact.email, href: `mailto:${t.contact.email}` },
    { label: t.contact.phone, href: `tel:${t.contact.phone.replace(/\s/g, '')}` },
  ]

  function handleClick(e, href) {
    if (href.startsWith('#')) {
      e.preventDefault()
      const el = document.querySelector(href)
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <footer className="d6-footer" role="contentinfo">
      <div className="d6-container">
        <div className="d6-footer__inner">
          <nav className="d6-footer__col" aria-label="Footer nav column 1">
            <ul role="list">
              {col1.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="d6-footer__link"
                    onClick={(e) => handleClick(e, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav className="d6-footer__col" aria-label="Footer nav column 2">
            <ul role="list">
              {col2.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="d6-footer__link"
                    onClick={(e) => handleClick(e, item.href)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav className="d6-footer__col" aria-label="Footer nav column 3">
            <ul role="list">
              {col3.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="d6-footer__link">{item.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="d6-footer__bottom">
          <span className="d6-footer__copyright">{t.footer.copyright}</span>
          <div className="d6-footer__social" aria-label="Social links">
            <a
              href="https://t.me/"
              className="d6-footer__social-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
            >
              [TG]
            </a>
            <a
              href="https://linkedin.com/"
              className="d6-footer__social-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              [LI]
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ============================================================
   ROOT
   ============================================================ */
function Design6Inner() {
  const [theme, setTheme] = useState('dark')

  function toggleTheme() {
    setTheme((v) => (v === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className={`design6${theme === 'light' ? ' d6-light' : ''}`}>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main id="main-content">
        <Hero />
        <Services />
        <Industries />
        <Stats />
        <Partners />
        <About />
        <CaseStudies />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default function Design6() {
  return (
    <LangProvider>
      <Design6Inner />
    </LangProvider>
  )
}
