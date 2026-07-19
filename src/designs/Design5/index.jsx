import { useState, useEffect, useRef } from 'react'
import './style.css'
import { LangProvider, useLang } from '../../shared/useLang'
import { useCounter } from '../../shared/useCounter'
import { useScrollReveal } from '../../shared/useScrollReveal'
import { useContactForm } from '../../shared/useContactForm'
import Logo from '../../shared/Logo'

/* ============================================================
   SVG SERVICE ICONS
   ============================================================ */
function IconConsulting() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="6" y="10" width="28" height="20" rx="3" stroke="#00b4d8" strokeWidth="2"/>
      <path d="M14 30v6M34 30v6M8 36h28" stroke="#00b4d8" strokeWidth="2" strokeLinecap="round"/>
      <path d="M12 18h16M12 22h10" stroke="#00b4d8" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="36" cy="14" r="6" fill="#0f1a2e" stroke="#00b4d8" strokeWidth="2"/>
      <path d="M33 14l2 2 4-4" stroke="#00b4d8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

function IconVision() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <ellipse cx="24" cy="24" rx="18" ry="11" stroke="#00b4d8" strokeWidth="2"/>
      <circle cx="24" cy="24" r="5" stroke="#00b4d8" strokeWidth="2"/>
      <circle cx="24" cy="24" r="2" fill="#00b4d8"/>
      <path d="M24 8v4M24 36v4M6 24H2M46 24h-4" stroke="#00b4d8" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="36" cy="12" r="4" fill="#0f1a2e" stroke="#00b4d8" strokeWidth="1.5"/>
      <path d="M35 12l.8.8 1.6-1.6" stroke="#00b4d8" strokeWidth="1.2" strokeLinecap="round"/>
    </svg>
  )
}

function IconMonitoring() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M4 36 Q12 20 20 28 Q28 36 36 16 Q40 8 44 12" stroke="#00b4d8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <circle cx="20" cy="28" r="3" fill="#00b4d8"/>
      <circle cx="36" cy="16" r="3" fill="#00b4d8"/>
      <line x1="4" y1="40" x2="44" y2="40" stroke="#1a2a40" strokeWidth="1.5"/>
      <line x1="4" y1="40" x2="4" y2="12" stroke="#1a2a40" strokeWidth="1.5"/>
      <path d="M8 12h2M8 20h2M8 28h2" stroke="#1a2a40" strokeWidth="1" strokeLinecap="round"/>
    </svg>
  )
}

function IconDefense() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M24 6 L38 12 L38 26 Q38 36 24 42 Q10 36 10 26 L10 12 Z" stroke="#00b4d8" strokeWidth="2" fill="none"/>
      <path d="M18 24l4 4 8-8" stroke="#00b4d8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M24 6v6M38 12l-4 3M10 12l4 3" stroke="#00b4d8" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}

function IconFaceRecognition() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="6" y="6" width="10" height="10" rx="1" stroke="#00b4d8" strokeWidth="2"/>
      <rect x="32" y="6" width="10" height="10" rx="1" stroke="#00b4d8" strokeWidth="2"/>
      <rect x="6" y="32" width="10" height="10" rx="1" stroke="#00b4d8" strokeWidth="2"/>
      <rect x="32" y="32" width="10" height="10" rx="1" stroke="#00b4d8" strokeWidth="2"/>
      <circle cx="24" cy="22" r="6" stroke="#00b4d8" strokeWidth="2"/>
      <circle cx="21" cy="21" r="1" fill="#00b4d8"/>
      <circle cx="27" cy="21" r="1" fill="#00b4d8"/>
      <path d="M20 25 Q24 28 28 25" stroke="#00b4d8" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <path d="M16 32 Q18 28 24 28 Q30 28 32 32" stroke="#00b4d8" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    </svg>
  )
}

function IconDrone() {
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="5" stroke="#00b4d8" strokeWidth="2"/>
      <line x1="19" y1="24" x2="10" y2="24" stroke="#00b4d8" strokeWidth="2"/>
      <line x1="29" y1="24" x2="38" y2="24" stroke="#00b4d8" strokeWidth="2"/>
      <line x1="24" y1="19" x2="24" y2="10" stroke="#00b4d8" strokeWidth="2"/>
      <line x1="24" y1="29" x2="24" y2="38" stroke="#00b4d8" strokeWidth="2"/>
      <ellipse cx="10" cy="24" rx="5" ry="3" stroke="#00b4d8" strokeWidth="1.5"/>
      <ellipse cx="38" cy="24" rx="5" ry="3" stroke="#00b4d8" strokeWidth="1.5"/>
      <ellipse cx="24" cy="10" rx="3" ry="5" stroke="#00b4d8" strokeWidth="1.5"/>
      <ellipse cx="24" cy="38" rx="3" ry="5" stroke="#00b4d8" strokeWidth="1.5"/>
      <circle cx="24" cy="24" r="2" fill="#00b4d8"/>
    </svg>
  )
}

/* ============================================================
   NAVBAR
   ============================================================ */
function Navbar() {
  const { lang, toggle, t } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [megaOpen, setMegaOpen] = useState(false)
  const megaRef = useRef(null)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    function onClickOutside(e) {
      if (megaRef.current && !megaRef.current.contains(e.target)) {
        setMegaOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [open])

  function handleNavClick(e, href) {
    e.preventDefault()
    setOpen(false)
    setMegaOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const navLinks = [
    { label: t.nav.services,   href: '#services',   hasMega: true },
    { label: t.nav.about,      href: '#about',       hasMega: false },
    { label: t.nav.industries, href: '#industries',  hasMega: false },
    { label: t.nav.clients,    href: '#clients',     hasMega: false },
    { label: t.nav.contact,    href: '#contact',     hasMega: false },
  ]

  const megaServices = [
    { key: 'consulting',     name: t.services.consulting.name },
    { key: 'vision',         name: t.services.vision.name },
    { key: 'monitoring',     name: t.services.monitoring.name },
    { key: 'defense',        name: t.services.defense.name },
    { key: 'faceRecognition',name: t.services.faceRecognition.name },
    { key: 'droneInspection',name: t.services.droneInspection.name },
  ]

  const contactLabel = lang === 'ru' ? 'Связаться' : 'Contact'

  return (
    <>
      <nav
        className={`d5-nav${scrolled ? ' d5-nav--scrolled' : ''}`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="d5-nav__inner">
          <a
            href="#top"
            className="d5-nav__logo"
            onClick={(e) => handleNavClick(e, '#top')}
            aria-label="ISL home"
          >
            <Logo style={{ height: '36px', width: 'auto', filter: 'brightness(1.15)' }} />
          </a>

          <ul className="d5-nav__links" role="list" ref={megaRef}>
            {navLinks.map((item) => (
              <li
                key={item.href}
                className={item.hasMega ? 'd5-nav__item d5-nav__item--has-mega' : 'd5-nav__item'}
                onMouseEnter={() => item.hasMega && setMegaOpen(true)}
                onMouseLeave={() => item.hasMega && setMegaOpen(false)}
              >
                <a
                  href={item.href}
                  className="d5-nav__link"
                  onClick={(e) => handleNavClick(e, item.href)}
                  aria-haspopup={item.hasMega ? 'true' : undefined}
                  aria-expanded={item.hasMega ? megaOpen : undefined}
                >
                  {item.label}
                  {item.hasMega && (
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true" className="d5-nav__chevron">
                      <path d="M3 5l3 3 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                    </svg>
                  )}
                </a>

                {item.hasMega && (
                  <div
                    className={`d5-mega${megaOpen ? ' d5-mega--open' : ''}`}
                    role="region"
                    aria-label="Services menu"
                  >
                    <div className="d5-mega__inner">
                      <div className="d5-mega__services">
                        <p className="d5-mega__label">{t.services.title}</p>
                        <ul className="d5-mega__list" role="list">
                          {megaServices.map((s) => (
                            <li key={s.key}>
                              <a
                                href="#services"
                                className="d5-mega__service-link"
                                onClick={(e) => handleNavClick(e, '#services')}
                              >
                                <span className="d5-mega__dot" aria-hidden="true" />
                                {s.name}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="d5-mega__feature">
                        <p className="d5-mega__label">{t.caseStudies.title}</p>
                        <div className="d5-mega__case-card">
                          <div className="d5-mega__case-metric">{t.caseStudies.items[0].metricValue}</div>
                          <div className="d5-mega__case-title">{t.caseStudies.items[0].title}</div>
                          <div className="d5-mega__case-client">{t.caseStudies.items[0].client}</div>
                          <a
                            href="#case-studies"
                            className="d5-mega__case-link"
                            onClick={(e) => handleNavClick(e, '#case-studies')}
                          >
                            {lang === 'ru' ? 'Читать кейс →' : 'Read case →'}
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>

          <div className="d5-nav__actions">
            <button
              className="d5-lang-toggle"
              onClick={toggle}
              aria-label={`Switch to ${lang === 'en' ? 'Russian' : 'English'}`}
            >
              <span className={lang === 'en' ? 'd5-lang-toggle__opt d5-lang-toggle__opt--active' : 'd5-lang-toggle__opt'}>EN</span>
              <span className={lang === 'ru' ? 'd5-lang-toggle__opt d5-lang-toggle__opt--active' : 'd5-lang-toggle__opt'}>RU</span>
            </button>
            <button
              className="d5-nav__cta"
              onClick={() => {
                const el = document.querySelector('#contact')
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
              type="button"
            >
              {contactLabel}
            </button>
            <button
              className={`d5-hamburger${open ? ' d5-hamburger--open' : ''}`}
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="d5-mobile-menu"
            >
              <span aria-hidden="true" />
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </button>
          </div>
        </div>
      </nav>

      {/* Backdrop overlay — blocks interaction with page content behind the menu */}
      <div
        className={`d5-mobile-overlay${open ? ' d5-mobile-overlay--open' : ''}`}
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />

      <nav
        id="d5-mobile-menu"
        className={`d5-mobile-menu${open ? ' d5-mobile-menu--open' : ''}`}
        aria-hidden={!open}
        aria-label="Mobile navigation"
      >
        <ul className="d5-mobile-menu__list" role="list">
          {navLinks.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="d5-mobile-menu__link"
                onClick={(e) => handleNavClick(e, item.href)}
                tabIndex={open ? 0 : -1}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="d5-mobile-menu__bottom">
          <button
            className="d5-lang-toggle"
            onClick={() => { toggle(); setOpen(false) }}
            aria-label={`Switch to ${lang === 'en' ? 'Russian' : 'English'}`}
          >
            <span className={lang === 'en' ? 'd5-lang-toggle__opt d5-lang-toggle__opt--active' : 'd5-lang-toggle__opt'}>EN</span>
            <span className={lang === 'ru' ? 'd5-lang-toggle__opt d5-lang-toggle__opt--active' : 'd5-lang-toggle__opt'}>RU</span>
          </button>
        </div>
      </nav>
    </>
  )
}

/* ============================================================
   DASHBOARD MOCKUP
   ============================================================ */
function DashboardMockup() {
  const feedImages = [
    '/assets/cctv.jpeg',
    null,
    '/assets/drone.jpeg',
    null,
  ]

  return (
    <div className="d5-dashboard" aria-hidden="true" role="presentation">
      <div className="d5-dashboard__bar">
        <div className="d5-dashboard__bar-dots">
          <span className="d5-dashboard__dot d5-dashboard__dot--red" />
          <span className="d5-dashboard__dot d5-dashboard__dot--yellow" />
          <span className="d5-dashboard__dot d5-dashboard__dot--green" />
        </div>
        <span className="d5-dashboard__bar-title">ISL VISION — Operations Center</span>
        <span className="d5-dashboard__status">
          <span className="d5-dashboard__status-dot" />
          LIVE
        </span>
      </div>

      <div className="d5-dashboard__body">
        <div className="d5-dashboard__feeds">
          {[1, 2, 3, 4].map((n, i) => (
            <div key={n} className="d5-dashboard__feed">
              <div className="d5-dashboard__feed-label">CAM {n.toString().padStart(2, '0')}</div>
              {feedImages[i] ? (
                <img
                  src={feedImages[i]}
                  alt=""
                  className="d5-dashboard__feed-img"
                  loading="lazy"
                />
              ) : null}
              <div className="d5-dashboard__feed-inner">
                <div className="d5-dashboard__feed-scan" />
                <div className="d5-dashboard__feed-box" style={{ top: `${20 + n * 8}%`, left: `${15 + n * 7}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="d5-dashboard__right">
          <div className="d5-dashboard__chart-label">Security Events — 24h</div>
          <div className="d5-dashboard__chart">
            <svg viewBox="0 0 200 60" preserveAspectRatio="none" width="100%" height="60">
              <defs>
                <linearGradient id="d5ChartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00b4d8" stopOpacity="0.4"/>
                  <stop offset="100%" stopColor="#00b4d8" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <path d="M0 45 Q20 30 40 35 Q60 40 80 20 Q100 5 120 15 Q140 25 160 10 Q180 -5 200 18 L200 60 L0 60Z" fill="url(#d5ChartGrad)"/>
              <path d="M0 45 Q20 30 40 35 Q60 40 80 20 Q100 5 120 15 Q140 25 160 10 Q180 -5 200 18" fill="none" stroke="#00b4d8" strokeWidth="2"/>
              <circle cx="160" cy="10" r="3" fill="#00b4d8"/>
            </svg>
          </div>

          <div className="d5-dashboard__stats-row">
            {[
              { label: 'Active Cameras', val: '800+' },
              { label: 'Alerts Today', val: '3' },
              { label: 'Uptime', val: '99.9%' },
            ].map((s) => (
              <div key={s.label} className="d5-dashboard__stat">
                <div className="d5-dashboard__stat-val">{s.val}</div>
                <div className="d5-dashboard__stat-label">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="d5-dashboard__alerts">
            {[
              { type: 'OK',   msg: 'Perimeter clear' },
              { type: 'WARN', msg: 'Motion Zone B-4' },
              { type: 'OK',   msg: 'Pipeline nominal' },
            ].map((a, i) => (
              <div key={i} className={`d5-dashboard__alert d5-dashboard__alert--${a.type.toLowerCase()}`}>
                <span className="d5-dashboard__alert-badge">{a.type}</span>
                <span className="d5-dashboard__alert-msg">{a.msg}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ============================================================
   HERO
   ============================================================ */
function Hero() {
  const { t } = useLang()

  function scroll(href) {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="top" className="d5-hero" aria-label="Hero">
      <div className="d5-hero__grid-overlay" aria-hidden="true" />
      <div className="d5-hero__dot-overlay" aria-hidden="true" />
      <div className="d5-hero__glow" aria-hidden="true" />

      <div className="d5-hero__inner">
        <div className="d5-hero__content">
          <span className="d5-hero__eyebrow">ISL — Intellect Solutions Laboratory</span>
          <h1 className="d5-hero__headline">{t.hero.headline}</h1>
          <p className="d5-hero__subtext">{t.hero.subtext}</p>
          <div className="d5-hero__ctas">
            <button
              className="d5-btn d5-btn--primary"
              onClick={() => scroll('#services')}
              type="button"
            >
              {t.hero.cta1}
            </button>
            <button
              className="d5-btn d5-btn--outline"
              onClick={() => scroll('#contact')}
              type="button"
            >
              {t.hero.cta2}
            </button>
          </div>
        </div>

        <div className="d5-hero__mockup-wrap">
          <DashboardMockup />
        </div>
      </div>

      <div className="d5-hero__scroll-hint" aria-hidden="true">
        <span />
      </div>
    </section>
  )
}

/* ============================================================
   SERVICE CARD
   ============================================================ */
function ServiceCard({ icon, name, desc, delay }) {
  const ref = useScrollReveal({ threshold: 0.1 })

  return (
    <article
      className="d5-service-card"
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="d5-service-card__accent" aria-hidden="true" />
      <div className="d5-service-card__icon">{icon}</div>
      <h3 className="d5-service-card__name">{name}</h3>
      <p className="d5-service-card__desc">{desc}</p>
      <div className="d5-service-card__learn" aria-hidden="true">
        Learn more →
      </div>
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
    { key: 'consulting',      icon: <IconConsulting />,      name: t.services.consulting.name,      desc: t.services.consulting.desc },
    { key: 'vision',          icon: <IconVision />,          name: t.services.vision.name,          desc: t.services.vision.desc },
    { key: 'monitoring',      icon: <IconMonitoring />,      name: t.services.monitoring.name,      desc: t.services.monitoring.desc },
    { key: 'defense',         icon: <IconDefense />,         name: t.services.defense.name,         desc: t.services.defense.desc },
    { key: 'faceRecognition', icon: <IconFaceRecognition />, name: t.services.faceRecognition.name, desc: t.services.faceRecognition.desc },
    { key: 'droneInspection', icon: <IconDrone />,           name: t.services.droneInspection.name, desc: t.services.droneInspection.desc },
  ]

  return (
    <section id="services" className="d5-section d5-services" aria-labelledby="d5-services-title">
      <div className="d5-container">
        <header className="d5-section-header" ref={headerRef}>
          <h2 id="d5-services-title" className="d5-section-title">{t.services.title}</h2>
          <p className="d5-section-subtitle">{t.services.subtitle}</p>
        </header>

        <div className="d5-services-grid" role="list">
          {services.map((s, i) => (
            <div key={s.key} role="listitem">
              <ServiceCard
                icon={s.icon}
                name={s.name}
                desc={s.desc}
                delay={i * 80}
              />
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

const industryImages = [
  '/assets/oil.jpeg',
  '/assets/mining.jpeg',
  '/assets/infustracture.jpeg',
  '/assets/cctv.jpeg',
]

const industryGradients = [
  'linear-gradient(to bottom, rgba(0,20,40,0.55) 0%, rgba(0,10,25,0.88) 60%, rgba(0,5,15,0.95) 100%)',
  'linear-gradient(to bottom, rgba(0,30,15,0.55) 0%, rgba(0,12,8,0.88) 60%, rgba(0,5,5,0.95) 100%)',
  'linear-gradient(to bottom, rgba(20,20,60,0.55) 0%, rgba(8,8,30,0.88) 60%, rgba(4,4,20,0.95) 100%)',
  'linear-gradient(to bottom, rgba(10,20,50,0.55) 0%, rgba(5,10,28,0.88) 60%, rgba(3,5,18,0.95) 100%)',
]

function IndustryCard({ item, index }) {
  const ref = useScrollReveal({ threshold: 0.08 })

  return (
    <article
      className="d5-industry-card"
      ref={ref}
      style={{
        backgroundImage: `${industryGradients[index % industryGradients.length]}, url(${industryImages[index % industryImages.length]})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        transitionDelay: `${index * 100}ms`,
      }}
    >
      <div className="d5-industry-card__content">
        <h3 className="d5-industry-card__name">{item.name}</h3>
        <p className="d5-industry-card__desc">{item.desc}</p>
        <div className="d5-industry-card__tags" aria-label="Tags">
          {item.tags.map((tag) => (
            <span key={tag} className="d5-industry-card__tag">{tag}</span>
          ))}
        </div>
      </div>
      <div className="d5-industry-card__arrow" aria-hidden="true">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M5 15L15 5M15 5H8M15 5v7" stroke="#00b4d8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </article>
  )
}

function Industries() {
  const { t } = useLang()
  const headerRef = useScrollReveal()

  return (
    <section id="industries" className="d5-section d5-industries" aria-labelledby="d5-industries-title">
      <div className="d5-industries__bg-gradient" aria-hidden="true" />
      <div className="d5-container">
        <header className="d5-section-header" ref={headerRef}>
          <h2 id="d5-industries-title" className="d5-section-title">{t.industries.title}</h2>
          <p className="d5-section-subtitle">{t.industries.subtitle}</p>
        </header>

        <div className="d5-industries-grid" role="list">
          {t.industries.items.map((item, i) => (
            <div key={item.name} role="listitem">
              <IndustryCard item={item} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   ABOUT STAT STRIP ITEM (with useCounter)
   ============================================================ */
function AboutStatItem({ value, label, delay }) {
  // Parse the numeric portion from strings like '14 000+' or '24/7'
  const cleaned = value.replace(/\s/g, '') // '14000+'
  const numMatch = cleaned.match(/^(\d+)/)
  const numericPart = numMatch ? parseInt(numMatch[1], 10) : null
  const suffix = numericPart !== null ? cleaned.slice(String(numericPart).length) : null

  const { count, ref } = useCounter(numericPart !== null ? numericPart : 0, 2200)

  return (
    <div
      className="d5-about-stat"
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      aria-label={`${label}: ${value}`}
    >
      <div className="d5-about-stat__value">
        {numericPart !== null ? (
          <>
            <span className="d5-about-stat__number">
              {/* Format large numbers with space separator */}
              {numericPart >= 1000
                ? count.toLocaleString('ru-RU').replace(/,/g, '\u00a0')
                : count}
            </span>
            {suffix && <span className="d5-about-stat__suffix">{suffix}</span>}
          </>
        ) : (
          <span className="d5-about-stat__number">{value}</span>
        )}
      </div>
      <div className="d5-about-stat__label">{label}</div>
    </div>
  )
}

/* ============================================================
   ABOUT SECTION
   ============================================================ */
function About() {
  const { t } = useLang()
  const colLeftRef = useScrollReveal({ threshold: 0.08 })
  const colRightRef = useScrollReveal({ threshold: 0.08 })
  const stripRef = useScrollReveal({ threshold: 0.1 })

  const stats = t.about.stats

  return (
    <section id="about" className="d5-section d5-about" aria-labelledby="d5-about-title">
      <div className="d5-about__bg-accent" aria-hidden="true" />
      <div className="d5-container">

        {/* Two-column layout */}
        <div className="d5-about__cols">
          <div className="d5-about__col-left" ref={colLeftRef}>
            <span className="d5-eyebrow-tag">{t.about.subtitle}</span>
            <h2 id="d5-about-title" className="d5-section-title d5-about__title">
              {t.about.title}
            </h2>
            <p className="d5-about__desc">{t.about.description}</p>
            <p className="d5-about__desc d5-about__desc--extra">{t.about.descriptionExtra}</p>
          </div>

          <div className="d5-about__col-right" ref={colRightRef}>
            <div className="d5-about__img-wrap">
              <img
                src="/assets/data-center2.jpeg"
                alt="ISL data center operations"
                className="d5-about__img"
                loading="lazy"
              />
              <div className="d5-about__img-overlay" aria-hidden="true" />
            </div>
          </div>
        </div>

        {/* 4-column stat strip */}
        <div className="d5-about__stat-strip" ref={stripRef} aria-label="Company statistics">
          <AboutStatItem
            value={stats.cameras}
            label={stats.camerasLabel}
            delay={0}
          />
          <AboutStatItem
            value={stats.sensors}
            label={stats.sensorsLabel}
            delay={120}
          />
          <AboutStatItem
            value={stats.projects}
            label={stats.projectsLabel}
            delay={240}
          />
          <AboutStatItem
            value={stats.uptime}
            label={stats.uptimeLabel}
            delay={360}
          />
        </div>

      </div>
    </section>
  )
}

/* ============================================================
   STATS COUNTER ITEM
   ============================================================ */
function StatItem({ item, delay }) {
  const isNeg = item.value.startsWith('-')
  const isPos = item.value.startsWith('+')
  const prefix = isNeg ? '-' : isPos ? '+' : ''
  const numStr = item.value.replace(/[^0-9]/g, '')
  const numericPart = parseInt(numStr, 10)
  const suffix = item.value.replace(/^[+-]?\d+/, '')
  const { count, ref } = useCounter(isNaN(numericPart) ? 0 : numericPart, 2000)

  return (
    <div
      className="d5-stat-item"
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      aria-label={`${item.label}: ${item.value}`}
    >
      <div className="d5-stat-item__value">
        {prefix}
        <span className="d5-stat-item__number">{isNaN(numericPart) ? item.value : count}</span>
        {!isNaN(numericPart) && suffix && (
          <span className="d5-stat-item__suffix">{suffix}</span>
        )}
      </div>
      <div className="d5-stat-item__label">{item.label}</div>
    </div>
  )
}

function Stats() {
  const { t } = useLang()
  const headerRef = useScrollReveal()

  return (
    <section className="d5-section d5-stats" aria-label={t.metrics.title}>
      <div className="d5-stats__rule d5-stats__rule--top" aria-hidden="true" />
      <div className="d5-container">
        <header className="d5-section-header" ref={headerRef}>
          <span className="d5-eyebrow-tag">{t.metrics.tag}</span>
          <h2 className="d5-section-title">{t.metrics.title}</h2>
          <p className="d5-section-subtitle">{t.metrics.subtitle}</p>
        </header>
        <div className="d5-stats-grid" role="list">
          {t.metrics.items.map((item, i) => (
            <div key={i} role="listitem">
              <StatItem item={item} delay={i * 120} />
            </div>
          ))}
        </div>
      </div>
      <div className="d5-stats__rule d5-stats__rule--bottom" aria-hidden="true" />
    </section>
  )
}

/* ============================================================
   PARTNERS SECTION
   ============================================================ */
function Partners() {
  const { t } = useLang()
  const headerRef = useScrollReveal()
  const complianceRef = useScrollReveal({ threshold: 0.1 })

  const logos = t.partners.logos
  const doubled = [...logos, ...logos]

  return (
    <section className="d5-section d5-partners" aria-label={t.partners.title}>
      <div className="d5-container">
        <header className="d5-section-header" ref={headerRef}>
          <span className="d5-eyebrow-tag d5-eyebrow-tag--sm">{t.partners.title}</span>
          <p className="d5-section-subtitle">{t.partners.subtitle}</p>
        </header>

        <div className="d5-carousel-outer" aria-label="Partner logos carousel">
          <div className="d5-carousel-track" aria-hidden="true">
            {doubled.map((name, i) => (
              <div key={i} className="d5-carousel-item">
                {name}
              </div>
            ))}
          </div>
        </div>

        <div className="d5-compliance" ref={complianceRef} aria-label={t.about.compliance.title}>
          <p className="d5-compliance__label">{t.about.compliance.title}</p>
          <div className="d5-compliance__grid">
            {t.about.compliance.items.map((item) => (
              <div key={item.org} className="d5-compliance__card">
                <div className="d5-compliance__org">{item.org}</div>
                <div className="d5-compliance__detail">{item.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ============================================================
   CASE STUDIES SECTION
   ============================================================ */
const caseImages = [
  '/assets/infustracture.jpeg',
  '/assets/oil-gas.jpeg',
  '/assets/cctv.jpeg',
]

function CaseStudyCard({ item, index }) {
  const ref = useScrollReveal({ threshold: 0.1 })
  const { lang } = useLang()

  const gradients = [
    'linear-gradient(135deg, #0d2137 0%, #0b1120 100%)',
    'linear-gradient(135deg, #0d2030 0%, #0a1520 100%)',
    'linear-gradient(135deg, #0c1f35 0%, #0b1120 100%)',
  ]

  return (
    <article
      className="d5-case-card"
      ref={ref}
      style={{ background: gradients[index % gradients.length], transitionDelay: `${index * 150}ms` }}
    >
      <div className="d5-case-card__img-strip">
        <img
          src={caseImages[index % caseImages.length]}
          alt={item.title}
          className="d5-case-card__img"
          loading="lazy"
        />
      </div>
      <div className="d5-case-card__body">
        <div className="d5-case-card__client">{item.client}</div>
        <h3 className="d5-case-card__title">{item.title}</h3>
        <p className="d5-case-card__desc">{item.desc}</p>
        <div className="d5-case-card__metric-wrap">
          <div className="d5-case-card__metric-value">{item.metricValue}</div>
          <div className="d5-case-card__metric-label">{item.metric}</div>
        </div>
        <a href="#contact" className="d5-case-card__link">
          {lang === 'ru' ? 'Читать кейс →' : 'Read case →'}
        </a>
      </div>
    </article>
  )
}

function CaseStudies() {
  const { t } = useLang()
  const headerRef = useScrollReveal()

  return (
    <section id="case-studies" className="d5-section d5-case-studies" aria-labelledby="d5-case-title">
      <div className="d5-container">
        <header className="d5-section-header" ref={headerRef}>
          <h2 id="d5-case-title" className="d5-section-title">{t.caseStudies.title}</h2>
          <p className="d5-section-subtitle">{t.caseStudies.subtitle}</p>
        </header>

        <div className="d5-case-grid" role="list">
          {t.caseStudies.items.slice(0, 2).map((item, i) => (
            <div key={i} role="listitem">
              <CaseStudyCard item={item} index={i} />
            </div>
          ))}
        </div>

        {t.caseStudies.items[2] && (
          <div className="d5-case-grid d5-case-grid--full">
            <CaseStudyCard item={t.caseStudies.items[2]} index={2} />
          </div>
        )}
      </div>
    </section>
  )
}

/* ============================================================
   CLIENTS / PROJECTS SECTION
   ============================================================ */
function ClientCard({ project, delay }) {
  const ref = useScrollReveal({ threshold: 0.1 })
  return (
    <div
      className="d5-client-card"
      ref={ref}
      role="listitem"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="d5-client-card__sector">{project.sector}</div>
      <div className="d5-client-card__name">{project.name}</div>
      <div className="d5-client-card__detail">{project.detail}</div>
    </div>
  )
}

function Clients() {
  const { t } = useLang()
  const headerRef = useScrollReveal()

  return (
    <section id="clients" className="d5-section d5-clients" aria-labelledby="d5-clients-title">
      <div className="d5-container">
        <header className="d5-section-header" ref={headerRef}>
          <h2 id="d5-clients-title" className="d5-section-title">{t.clients.title}</h2>
          <p className="d5-section-subtitle">{t.clients.subtitle}</p>
        </header>
        <div className="d5-clients-grid" role="list">
          {t.clients.projects.map((project, i) => (
            <ClientCard key={i} project={project} delay={i * 80} />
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
  const infoRef = useScrollReveal({ threshold: 0.08 })
  const formRef = useScrollReveal({ threshold: 0.08 })

  return (
    <section id="contact" className="d5-section d5-contact" aria-labelledby="d5-contact-title">
      <div className="d5-contact__glow" aria-hidden="true" />
      <div className="d5-container">
        <div className="d5-contact__grid">
          <div className="d5-contact__info" ref={infoRef}>
            <h2 id="d5-contact-title" className="d5-contact__title">{t.contact.title}</h2>
            <p className="d5-contact__subtitle">{t.contact.subtitle}</p>

            <ul className="d5-contact__details" role="list">
              <li className="d5-contact__detail">
                <span className="d5-contact__detail-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M10 2C7.24 2 5 4.24 5 7c0 4.25 5 11 5 11s5-6.75 5-11c0-2.76-2.24-5-5-5z" stroke="#00b4d8" strokeWidth="1.5" fill="none"/>
                    <circle cx="10" cy="7" r="2" stroke="#00b4d8" strokeWidth="1.5"/>
                  </svg>
                </span>
                <span className="d5-contact__detail-text">{t.contact.address}</span>
              </li>
              <li className="d5-contact__detail">
                <span className="d5-contact__detail-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M3 5a2 2 0 012-2h1.5l2 4-1.5 1.5a11 11 0 004.5 4.5L13 11.5l4 2V15a2 2 0 01-2 2C7.4 17 3 12.6 3 7z" stroke="#00b4d8" strokeWidth="1.5" fill="none"/>
                  </svg>
                </span>
                <a href={`tel:${t.contact.phone.replace(/\s/g, '')}`} className="d5-contact__link">
                  {t.contact.phone}
                </a>
              </li>
              <li className="d5-contact__detail">
                <span className="d5-contact__detail-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <rect x="2" y="4" width="16" height="12" rx="2" stroke="#00b4d8" strokeWidth="1.5"/>
                    <path d="M2 7l8 5 8-5" stroke="#00b4d8" strokeWidth="1.5"/>
                  </svg>
                </span>
                <a href={`mailto:${t.contact.email}`} className="d5-contact__link">
                  {t.contact.email}
                </a>
              </li>
              <li className="d5-contact__detail">
                <span className="d5-contact__detail-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <rect x="3" y="3" width="14" height="14" rx="2" stroke="#00b4d8" strokeWidth="1.5"/>
                    <path d="M7 10h6M7 7h6M7 13h4" stroke="#00b4d8" strokeWidth="1.2" strokeLinecap="round"/>
                  </svg>
                </span>
                <span className="d5-contact__detail-text">{t.contact.bin}</span>
              </li>
            </ul>
          </div>

          <div className="d5-contact__form-wrap" ref={formRef}>
            {submitted ? (
              <div className="d5-form-thanks" role="alert" aria-live="polite">
                <div className="d5-form-thanks__icon" aria-hidden="true">
                  <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                    <circle cx="20" cy="20" r="18" stroke="#00b4d8" strokeWidth="2"/>
                    <path d="M12 20l6 6 10-10" stroke="#00b4d8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <p className="d5-form-thanks__text">{t.contact.form.thanks}</p>
              </div>
            ) : (
              <form
                className="d5-form"
                onSubmit={handleSubmit}
                noValidate
                aria-label="Contact form"
              >
                <div className="d5-form__row">
                  <div className="d5-form__group">
                    <label htmlFor="d5-name" className="d5-form__label">{t.contact.form.name}</label>
                    <input
                      id="d5-name"
                      className="d5-form__input"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder={t.contact.form.name}
                      required
                      autoComplete="name"
                    />
                  </div>
                  <div className="d5-form__group">
                    <label htmlFor="d5-email" className="d5-form__label">{t.contact.form.email}</label>
                    <input
                      id="d5-email"
                      className="d5-form__input"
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
                <div className="d5-form__group">
                  <label htmlFor="d5-company" className="d5-form__label">{t.contact.form.company}</label>
                  <input
                    id="d5-company"
                    className="d5-form__input"
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder={t.contact.form.company}
                    autoComplete="organization"
                  />
                </div>
                <div className="d5-form__group">
                  <label htmlFor="d5-message" className="d5-form__label">{t.contact.form.message}</label>
                  <textarea
                    id="d5-message"
                    className="d5-form__textarea"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={t.contact.form.message}
                    required
                    rows={5}
                  />
                </div>
                <button type="submit" className="d5-form__submit" disabled={sending}>
                  {sending ? '...' : t.contact.form.submit}
                </button>
                {error && <p className="d5-form__error">{error}</p>}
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

  function scroll(e, href) {
    e.preventDefault()
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const columns = [
    {
      title: t.nav.services,
      links: [
        { label: t.services.consulting.name,      href: '#services' },
        { label: t.services.vision.name,          href: '#services' },
        { label: t.services.monitoring.name,      href: '#services' },
        { label: t.services.defense.name,         href: '#services' },
      ],
    },
    {
      title: t.nav.industries,
      links: t.industries.items.map((item) => ({ label: item.name, href: '#industries' })),
    },
  ]

  return (
    <footer className="d5-footer" role="contentinfo">
      <div className="d5-container">
        <div className="d5-footer__main">
          <div className="d5-footer__brand">
            <Logo style={{ height: '32px', width: 'auto', opacity: 0.8, filter: 'brightness(1.1)' }} />
            <p className="d5-footer__tagline">{t.about.subtitle}</p>
            <address className="d5-footer__address">
              {t.contact.address}
            </address>
          </div>

          {columns.map((col) => (
            <div key={col.title} className="d5-footer__col">
              <p className="d5-footer__col-title">{col.title}</p>
              <ul className="d5-footer__col-list" role="list">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="d5-footer__col-link"
                      onClick={(e) => scroll(e, link.href)}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="d5-footer__col">
            <p className="d5-footer__col-title">{t.nav.contact}</p>
            <ul className="d5-footer__col-list" role="list">
              <li>
                <a href={`tel:${t.contact.phone.replace(/\s/g, '')}`} className="d5-footer__col-link">
                  {t.contact.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${t.contact.email}`} className="d5-footer__col-link">
                  {t.contact.email}
                </a>
              </li>
              <li className="d5-footer__col-text">{t.contact.bin}</li>
            </ul>
          </div>
        </div>

        <div className="d5-footer__bottom">
          <span className="d5-footer__copyright">{t.footer.copyright}</span>
          <div className="d5-footer__socials" aria-label="Social links">
            <a
              href="https://linkedin.com"
              className="d5-footer__social-link"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </a>
            <a
              href="mailto:zhenis.uzakbayev@islab.kz"
              className="d5-footer__social-link"
              aria-label="Email"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2"/>
                <path d="M2 8l10 7 10-7"/>
              </svg>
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
function Design5Inner() {
  return (
    <div className="design5">
      <Navbar />
      <main id="main-content">
        <Hero />
        <Services />
        <Industries />
        <About />
        <Stats />
        <Partners />
        <CaseStudies />
        <Clients />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default function Design5() {
  return (
    <LangProvider>
      <Design5Inner />
    </LangProvider>
  )
}
