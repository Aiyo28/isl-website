import { useState, useEffect } from 'react'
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
   SVG ICON COMPONENTS
   ============================================================ */
function IconConsulting() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 4L28 10V22L16 28L4 22V10L16 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M16 4V28" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.5" />
      <path d="M4 10L28 22" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.5" />
      <path d="M28 10L4 22" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.5" />
      <circle cx="16" cy="16" r="3" fill="currentColor" />
    </svg>
  )
}

function IconEye() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M4 16C4 16 8 8 16 8C24 8 28 16 28 16C28 16 24 24 16 24C8 24 4 16 4 16Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="16" cy="16" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="16" cy="16" r="1.5" fill="currentColor" />
      <path d="M16 4V8M16 24V28M28 16H24M8 16H4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.4" />
    </svg>
  )
}

function IconWave() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M2 16C4 12 6 8 8 10C10 12 12 20 14 20C16 20 18 12 20 10C22 8 24 12 26 16C27 18 28 19 30 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M2 22H30" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" strokeLinecap="round" />
      <path d="M2 10H30" stroke="currentColor" strokeWidth="1" strokeOpacity="0.3" strokeLinecap="round" />
      <circle cx="8" cy="10" r="2" fill="currentColor" fillOpacity="0.6" />
      <circle cx="14" cy="20" r="2" fill="currentColor" fillOpacity="0.6" />
      <circle cx="20" cy="10" r="2" fill="currentColor" fillOpacity="0.6" />
      <circle cx="26" cy="16" r="2" fill="currentColor" fillOpacity="0.6" />
    </svg>
  )
}

function IconShield() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 4L28 8V16C28 22 22 27 16 29C10 27 4 22 4 16V8L16 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M11 16L14 19L21 12" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 4V29" stroke="currentColor" strokeWidth="1" strokeOpacity="0.2" />
    </svg>
  )
}

function IconFaceScan() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M4 10V6H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M28 10V6H24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 22V26H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M28 22V26H24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="14" r="2" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="20" cy="14" r="2" stroke="currentColor" strokeWidth="1.25" />
      <path d="M11 20C11 20 13 23 16 23C19 23 21 20 21 20" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <path d="M8 10C8 10 9 8 12 8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.5" />
      <path d="M24 10C24 10 23 8 20 8" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.5" />
    </svg>
  )
}

function IconDrone() {
  return (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <circle cx="16" cy="16" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 13V8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M16 19V24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M13 16H8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M19 16H24" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="8" cy="8" r="3" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="24" cy="8" r="3" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="8" cy="24" r="3" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="24" cy="24" r="3" stroke="currentColor" strokeWidth="1.25" />
      <path d="M10 6L14 13" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" />
      <path d="M22 6L18 13" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" />
      <path d="M10 26L14 19" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" />
      <path d="M22 26L18 19" stroke="currentColor" strokeWidth="1" strokeOpacity="0.4" />
    </svg>
  )
}

/* ============================================================
   NAVBAR
   ============================================================ */
function Navbar() {
  const { lang, toggle, t } = useLang()
  const [open, setOpen] = useState(false)

  // Lock body scroll when the mobile drawer is open
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => { document.body.style.overflow = prev }
    }
  }, [open])

  const navItems = [
    { label: t.nav.services,    href: '#services' },
    { label: t.nav.industries,  href: '#industries' },
    { label: t.nav.about,       href: '#about' },
    { label: t.nav.clients,     href: '#clients' },
    { label: t.nav.contact,     href: '#contact' },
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
            <Logo style={{ height: '36px', width: 'auto' }} />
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

      {/* Full-screen scrim — tapping it closes the drawer */}
      <div
        className={`d2-menu-scrim${open ? ' open' : ''}`}
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />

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
   SERVICES SECTION — 6 cards, 3×2 grid with SVG icons
   ============================================================ */
function Services() {
  const { t } = useLang()
  const headerRef = useScrollReveal()

  const services = [
    { key: 'consulting',      icon: <IconConsulting />, name: t.services.consulting.name,      desc: t.services.consulting.desc },
    { key: 'vision',          icon: <IconEye />,        name: t.services.vision.name,          desc: t.services.vision.desc },
    { key: 'monitoring',      icon: <IconWave />,       name: t.services.monitoring.name,      desc: t.services.monitoring.desc },
    { key: 'defense',         icon: <IconShield />,     name: t.services.defense.name,         desc: t.services.defense.desc },
    { key: 'faceRecognition', icon: <IconFaceScan />,   name: t.services.faceRecognition.name, desc: t.services.faceRecognition.desc },
    { key: 'droneInspection', icon: <IconDrone />,      name: t.services.droneInspection.name, desc: t.services.droneInspection.desc },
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
   INDUSTRIES SECTION
   ============================================================ */
const industryImages = {
  0: '/assets/oil.jpeg',
  1: '/assets/mining.jpeg',
  2: '/assets/infustracture.jpeg',
  3: '/assets/cctv.jpeg',
}

function IndustryCard({ item, index }) {
  const ref = useScrollReveal({ threshold: 0.1 })
  const imgSrc = industryImages[index]

  return (
    <article
      className="d2-industry-card"
      ref={ref}
      style={{ transitionDelay: `${index * 80}ms` }}
      aria-label={item.name}
    >
      <img
        src={imgSrc}
        alt={item.name}
        className="d2-industry-card__img"
        loading="lazy"
      />
      <div className="d2-industry-card__overlay" aria-hidden="true" />
      <div className="d2-industry-card__content">
        <h3 className="d2-industry-card__name">{item.name}</h3>
        <p className="d2-industry-card__desc">{item.desc}</p>
        <div className="d2-industry-card__tags" aria-label={`Tags: ${item.tags.join(', ')}`}>
          {item.tags.map((tag, i) => (
            <span key={i} className="d2-industry-tag">{tag}</span>
          ))}
        </div>
      </div>
    </article>
  )
}

function Industries() {
  const { t } = useLang()
  const headerRef = useScrollReveal()

  return (
    <section id="industries" className="d2-section d2-industries" aria-labelledby="industries-title">
      <div className="d2-container">
        <header className="d2-section-header" ref={headerRef}>
          <span className="d2-section-eyebrow">Sectors</span>
          <h2 id="industries-title" className="d2-section-title">{t.industries.title}</h2>
          <p className="d2-section-subtitle">{t.industries.subtitle}</p>
        </header>

        <div className="d2-industries-grid" role="list">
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

          {/* Right: data center image + compliance badges */}
          <div className="d2-about__right" ref={rightRef}>
            <img
              src="/assets/data-center2.jpeg"
              alt="ISL data center operations"
              className="d2-about__dc-image"
              loading="lazy"
            />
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
   CASE STUDIES SECTION
   ============================================================ */
const caseStudyImages = {
  0: '/assets/infustracture.jpeg',
  1: '/assets/oil-gas.jpeg',
  2: '/assets/cctv.jpeg',
}

function CaseStudyCard({ item, index }) {
  const ref = useScrollReveal({ threshold: 0.1 })

  return (
    <article
      className="d2-case-card"
      ref={ref}
      style={{ transitionDelay: `${index * 100}ms` }}
      aria-label={item.title}
    >
      <div className="d2-case-card__accent" aria-hidden="true" />
      <div className="d2-case-card__thumb">
        <img
          src={caseStudyImages[index]}
          alt={item.title}
          className="d2-case-card__thumb-img"
          loading="lazy"
        />
      </div>
      <div className="d2-case-card__body">
        <div className="d2-case-card__eyebrow">{item.client}</div>
        <span className="d2-case-card__metric-badge" aria-label={`Key metric: ${item.metric}`}>
          {item.metricValue}
        </span>
        <h3 className="d2-case-card__title">{item.title}</h3>
        <p className="d2-case-card__desc">{item.desc}</p>
        <div className="d2-case-card__metric-full">{item.metric}</div>
      </div>
    </article>
  )
}

function CaseStudies() {
  const { t } = useLang()
  const headerRef = useScrollReveal()

  return (
    <section id="case-studies" className="d2-section d2-case-studies" aria-labelledby="case-studies-title">
      <div className="d2-container">
        <header className="d2-section-header" ref={headerRef}>
          <span className="d2-section-eyebrow">Results</span>
          <h2 id="case-studies-title" className="d2-section-title">{t.caseStudies.title}</h2>
          <p className="d2-section-subtitle">{t.caseStudies.subtitle}</p>
        </header>

        <div className="d2-case-studies-grid" role="list">
          {t.caseStudies.items.map((item, i) => (
            <div key={i} role="listitem">
              <CaseStudyCard item={item} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   PARTNERS TICKER
   ============================================================ */
function Partners() {
  const { t } = useLang()
  const headerRef = useScrollReveal()

  // Triple the logos array for a seamless infinite marquee loop
  const logos = [...t.partners.logos, ...t.partners.logos, ...t.partners.logos]

  return (
    <section id="partners" className="d2-section d2-partners" aria-labelledby="partners-title">
      <div className="d2-container">
        <header className="d2-section-header" ref={headerRef}>
          <span className="d2-section-eyebrow">Partners</span>
          <h2 id="partners-title" className="d2-section-title">{t.partners.title}</h2>
        </header>
      </div>

      <div className="d2-partners__track-wrap" aria-label={`Partners: ${t.partners.logos.join(', ')}`}>
        <div className="d2-partners__fade-left" aria-hidden="true" />
        <div className="d2-partners__fade-right" aria-hidden="true" />
        <div className="d2-partners__track" aria-hidden="true">
          {logos.map((name, i) => (
            <span key={i} className="d2-partner-name">{name}</span>
          ))}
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
  const { formData, handleChange, handleSubmit, submitted, sending, error } = useContactForm()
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
                  <button type="submit" className="d2-form-submit" disabled={sending}>
                    {sending ? '...' : t.contact.form.submit}
                  </button>
                  {error && <p className="d2-form-error">{error}</p>}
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
    { label: t.nav.services,   href: '#services' },
    { label: t.nav.industries, href: '#industries' },
    { label: t.nav.about,      href: '#about' },
    { label: t.nav.clients,    href: '#clients' },
    { label: t.nav.contact,    href: '#contact' },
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
            <Logo style={{ height: '28px', width: 'auto' }} />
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
      <main id="main-content">
        <Hero />
        <Services />
        <Metrics />
        <Industries />
        <About />
        <CaseStudies />
        <Partners />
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
