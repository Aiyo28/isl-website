import { useState, useEffect, useRef, useCallback } from 'react'
import { LangProvider, useLang } from '../../shared/useLang'
import { useCounter } from '../../shared/useCounter'
import { useScrollReveal } from '../../shared/useScrollReveal'
import { useContactForm } from '../../shared/useContactForm'
import Logo from '../../shared/Logo'
import HeroMedia from '../../shared/HeroMedia'
import './style.css'

/* ─────────────────────────────────────────
   Staggered reveal hook — attaches
   IntersectionObserver to a container and
   adds .revealed with staggered delay to
   each child matching [data-stagger].
───────────────────────────────────────── */
function useStaggerReveal(containerRef, selector = '[data-stagger]') {
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const items = container.querySelectorAll(selector)
    items.forEach((el) => el.classList.add('stagger-item'))

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          items.forEach((el, i) => {
            setTimeout(() => el.classList.add('revealed'), i * 150)
          })
          observer.unobserve(container)
        }
      },
      { threshold: 0.08 }
    )

    observer.observe(container)
    return () => observer.disconnect()
  }, [containerRef, selector])
}

/* ─────────────────────────────────────────
   NAVBAR
───────────────────────────────────────── */
function Navbar() {
  const { lang, toggle, t } = useLang()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    const root = document.documentElement
    if (menuOpen) {
      root.style.overflow = 'hidden'
    } else {
      root.style.overflow = ''
    }
    return () => { root.style.overflow = '' }
  }, [menuOpen])

  const scrollTo = useCallback((id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }, [])

  return (
    <nav className={`d3-nav${scrolled ? ' d3-nav--scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="d3-nav__inner">
        <a
          href="#"
          className="d3-nav__logo"
          aria-label="ISL — Home"
          onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
        >
          <Logo className="d3-nav__logo-img" />
        </a>

        <ul className="d3-nav__links" role="list">
          {[
            { key: 'services', id: 'services' },
            { key: 'about',    id: 'about'    },
            { key: 'clients',  id: 'clients'  },
            { key: 'contact',  id: 'contact'  },
          ].map(({ key, id }) => (
            <li key={key}>
              <button className="d3-nav__link" onClick={() => scrollTo(id)} type="button">
                {t.nav[key]}
              </button>
            </li>
          ))}
        </ul>

        <button
          className="d3-nav__lang"
          onClick={toggle}
          type="button"
          aria-label={`Switch to ${lang === 'en' ? 'Russian' : 'English'}`}
        >
          <span className={lang === 'en' ? 'active' : ''}>EN</span>
          <span className="d3-nav__lang-sep">/</span>
          <span className={lang === 'ru' ? 'active' : ''}>RU</span>
        </button>

        <button
          className={`d3-nav__burger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          type="button"
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      <div className={`d3-nav__drawer${menuOpen ? ' open' : ''}`} role="dialog" aria-modal="true">
        <ul role="list">
          {[
            { key: 'services', id: 'services' },
            { key: 'about',    id: 'about'    },
            { key: 'clients',  id: 'clients'  },
            { key: 'contact',  id: 'contact'  },
          ].map(({ key, id }) => (
            <li key={key}>
              <button className="d3-nav__drawer-link" onClick={() => scrollTo(id)} type="button">
                {t.nav[key]}
              </button>
            </li>
          ))}
          <li>
            <button className="d3-nav__drawer-link d3-nav__drawer-lang" onClick={toggle} type="button">
              {lang === 'en' ? 'RU' : 'EN'}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}

/* ─────────────────────────────────────────
   HERO — Architectural asymmetric layout
───────────────────────────────────────── */
function Hero() {
  const { t } = useLang()
  const containerRef = useRef(null)
  useStaggerReveal(containerRef)

  const scrollToServices = useCallback(() => {
    const el = document.getElementById('services')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const scrollToContact = useCallback(() => {
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <section className="d3-hero" aria-label="Hero">
      {/* Diagonal blue accent plane */}
      <div className="d3-hero__accent" aria-hidden="true" />

      <div className="d3-hero__layout" ref={containerRef}>
        {/* Left: editorial text column */}
        <div className="d3-hero__text">
          <p className="d3-hero__eyebrow" data-stagger>
            Intellect Solutions Laboratory
          </p>

          <h1 className="d3-hero__headline" data-stagger>
            {t.hero.headline}
          </h1>

          <p className="d3-hero__subtext" data-stagger>
            {t.hero.subtext}
          </p>

          <div className="d3-hero__ctas" data-stagger>
            <button className="d3-btn d3-btn--primary" onClick={scrollToServices} type="button">
              {t.hero.cta1}
            </button>
            <button className="d3-btn d3-btn--ghost" onClick={scrollToContact} type="button">
              {t.hero.cta2}
            </button>
          </div>

          {/* Editorial rule + issue label */}
          <div className="d3-hero__rule" data-stagger aria-hidden="true">
            <span className="d3-hero__rule-line" />
            <span className="d3-hero__rule-label">Atyrau, Kazakhstan</span>
          </div>
        </div>

        {/* Right: media with architectural color block */}
        <div className="d3-hero__media-wrap" data-stagger>
          <div className="d3-hero__media-block" aria-hidden="true" />
          <div className="d3-hero__media-frame">
            <HeroMedia className="d3-hero__media-img" alt="ISL Technology" />
          </div>
          <div className="d3-hero__media-tag" aria-hidden="true">
            <span>Kazakhstan</span>
            <span>Energy Sector</span>
            <span>Technology</span>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="d3-hero__scroll-cue" aria-hidden="true">
        <span className="d3-hero__scroll-line" />
        <span className="d3-hero__scroll-label">scroll</span>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   SERVICES — Editorial horizontal scroll
───────────────────────────────────────── */
const SERVICE_DATA = [
  { key: 'consulting', num: '01', color: '#1A9FD4' },
  { key: 'vision',     num: '02', color: '#1A2B4A' },
  { key: 'monitoring', num: '03', color: '#0078B4' },
  { key: 'defense',    num: '04', color: '#1A9FD4' },
]

function Services() {
  const { t } = useLang()
  const [active, setActive] = useState(0)
  const trackRef = useRef(null)
  const headerRef = useRef(null)
  useStaggerReveal(headerRef)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const onScroll = () => {
      const panels = track.querySelectorAll('.d3-services__panel')
      const trackLeft = track.getBoundingClientRect().left
      let closest = 0
      let minDist = Infinity

      panels.forEach((panel, i) => {
        const dist = Math.abs(panel.getBoundingClientRect().left - trackLeft)
        if (dist < minDist) { minDist = dist; closest = i }
      })
      setActive(closest)
    }

    track.addEventListener('scroll', onScroll, { passive: true })
    return () => track.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToPanel = useCallback((index) => {
    const track = trackRef.current
    if (!track) return
    const panels = track.querySelectorAll('.d3-services__panel')
    if (panels[index]) {
      panels[index].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' })
    }
  }, [])

  return (
    <section id="services" className="d3-services" aria-label="Services">
      <div className="d3-services__header" ref={headerRef}>
        <div className="d3-services__header-left" data-stagger>
          <span className="d3-section-tag">Services</span>
          <h2 className="d3-services__title">{t.services.title}</h2>
        </div>
        <div className="d3-services__header-right" data-stagger>
          <p className="d3-services__subtitle">{t.services.subtitle}</p>
          <span className="d3-services__counter">
            {String(active + 1).padStart(2, '0')}<span className="d3-services__counter-total"> / {String(SERVICE_DATA.length).padStart(2, '0')}</span>
          </span>
        </div>
      </div>

      <div
        className="d3-services__track"
        ref={trackRef}
        role="region"
        aria-label="Services — scroll horizontally"
      >
        {SERVICE_DATA.map((svc, i) => (
          <article
            key={svc.key}
            className="d3-services__panel"
            aria-label={t.services[svc.key].name}
          >
            <div className="d3-services__panel-bar" style={{ background: svc.color }} aria-hidden="true" />

            <div className="d3-services__num" style={{ color: svc.color }} aria-hidden="true">
              {svc.num}<span className="d3-services__num-denom">/{String(SERVICE_DATA.length).padStart(2, '0')}</span>
            </div>

            <div className="d3-services__panel-content">
              <h3 className="d3-services__panel-title">{t.services[svc.key].name}</h3>
              <div className="d3-services__panel-rule" style={{ background: svc.color }} aria-hidden="true" />
              <p className="d3-services__panel-desc">{t.services[svc.key].desc}</p>
            </div>

            <div className="d3-services__panel-index" aria-hidden="true">
              {String(i + 1).padStart(2, '0')} — {t.services[svc.key].name}
            </div>
          </article>
        ))}
      </div>

      {/* Dot navigation */}
      <div className="d3-services__nav">
        <div className="d3-services__dots" role="tablist" aria-label="Service panels">
          {SERVICE_DATA.map((svc, i) => (
            <button
              key={svc.key}
              className={`d3-services__dot${active === i ? ' active' : ''}`}
              onClick={() => scrollToPanel(i)}
              type="button"
              role="tab"
              aria-selected={active === i}
              aria-label={`Go to ${t.services[svc.key].name}`}
            />
          ))}
        </div>
        <p className="d3-services__hint" aria-hidden="true">Drag to explore</p>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   METRICS — Editorial KPI strip
───────────────────────────────────────── */
function MetricItem({ value, label }) {
  const isNeg = value.startsWith('-')
  const isPos = value.startsWith('+')
  const prefix = isNeg ? '-' : isPos ? '+' : ''
  const numStr = value.replace(/[^0-9]/g, '')
  const numericPart = parseInt(numStr, 10)
  const suffix = value.replace(/^[+-]?\d+/, '')
  const { count, ref } = useCounter(isNaN(numericPart) ? 0 : numericPart, 2000)
  const revealRef = useScrollReveal({ threshold: 0.2 })

  const mergedRef = useCallback((node) => {
    ref.current = node
    revealRef.current = node
  }, [ref, revealRef])

  return (
    <div className="d3-metric" ref={mergedRef}>
      <span className="d3-metric__value">
        {prefix}{count}{suffix}
      </span>
      <span className="d3-metric__label">{label}</span>
    </div>
  )
}

function Metrics() {
  const { t } = useLang()
  const containerRef = useRef(null)
  useStaggerReveal(containerRef)

  return (
    <section className="d3-metrics" aria-label="Proven Impact">
      <div className="d3-metrics__inner" ref={containerRef}>
        <div className="d3-metrics__header" data-stagger>
          <span className="d3-section-tag">{t.metrics.tag}</span>
          <h2 className="d3-metrics__title">{t.metrics.title}</h2>
          <p className="d3-metrics__subtitle">{t.metrics.subtitle}</p>
        </div>
        <div className="d3-metrics__grid" data-stagger role="list">
          {t.metrics.items.map((item, i) => (
            <div key={i} role="listitem" className="d3-metrics__cell">
              <MetricItem value={item.value} label={item.label} />
              {i < t.metrics.items.length - 1 && (
                <div className="d3-metrics__sep" aria-hidden="true" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   ABOUT — Editorial split with authority
───────────────────────────────────────── */
function StatItem({ label, value, suffix = '' }) {
  const cleaned = value.replace(/\s/g, '')
  const parsed = parseInt(cleaned, 10)
  const isNumeric = !isNaN(parsed)
  const { count, ref } = useCounter(isNumeric ? parsed : 0, 1800)
  const revealRef = useScrollReveal({ threshold: 0.2 })

  const mergedRef = useCallback((node) => {
    ref.current = node
    revealRef.current = node
  }, [ref, revealRef])

  return (
    <div className="d3-about__stat" ref={mergedRef}>
      <span className="d3-about__stat-value">
        {isNumeric ? `${count.toLocaleString()}${suffix}` : value}
      </span>
      <span className="d3-about__stat-label">{label}</span>
    </div>
  )
}

function About() {
  const { t } = useLang()
  const containerRef = useRef(null)
  const quoteRef = useScrollReveal({ threshold: 0.15 })
  useStaggerReveal(containerRef)

  return (
    <section id="about" className="d3-about" aria-label="About ISL">
      <div className="d3-about__inner">
        {/* Left: content column */}
        <div className="d3-about__left">
          <div ref={containerRef}>
            <span className="d3-section-tag" data-stagger>About</span>
            <h2 className="d3-about__title" data-stagger>{t.about.title}</h2>
            <p className="d3-about__subtitle" data-stagger>{t.about.subtitle}</p>
          </div>

          {/* Pull-quote — heavier treatment */}
          <blockquote className="d3-about__quote" ref={quoteRef}>
            <div className="d3-about__quote-ornament" aria-hidden="true">
              <span className="d3-about__quote-mark">&ldquo;</span>
              <span className="d3-about__quote-rule" />
            </div>
            <p>{t.about.description}</p>
          </blockquote>

          {t.about.descriptionExtra && (
            <p className="d3-about__extra">{t.about.descriptionExtra}</p>
          )}

          {/* Compliance badges */}
          <div className="d3-about__compliance">
            <p className="d3-about__compliance-title">{t.about.compliance.title}</p>
            <div className="d3-about__badges">
              {t.about.compliance.items.map((item, i) => (
                <div className="d3-about__badge" key={i}>
                  <span className="d3-about__badge-dot" aria-hidden="true" />
                  <span className="d3-about__badge-org">{item.org}</span>
                  <span className="d3-about__badge-sep">—</span>
                  <span className="d3-about__badge-detail">{item.detail}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: stats column */}
        <div className="d3-about__right" role="list" aria-label="Key statistics">
          <div role="listitem">
            <StatItem label={t.about.stats.camerasLabel} value={t.about.stats.cameras} suffix="+" />
          </div>
          <div className="d3-about__stat-sep" aria-hidden="true" />
          <div role="listitem">
            <StatItem label={t.about.stats.sensorsLabel} value={t.about.stats.sensors} suffix="+" />
          </div>
          <div className="d3-about__stat-sep" aria-hidden="true" />
          <div role="listitem">
            <StatItem label={t.about.stats.projectsLabel} value={t.about.stats.projects} suffix="+" />
          </div>
          <div className="d3-about__stat-sep" aria-hidden="true" />
          <div role="listitem">
            <StatItem label={t.about.stats.uptimeLabel} value={t.about.stats.uptime} />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   PROJECTS — Curated magazine grid
───────────────────────────────────────── */
function ProjectCard({ project, size = 'md', index = 0 }) {
  const revealRef = useScrollReveal({ threshold: 0.1 })

  return (
    <div
      className={`d3-clients__card d3-clients__card--${size}`}
      ref={revealRef}
      style={{ transitionDelay: `${index * 100}ms` }}
      role="img"
      aria-label={`Project: ${project.name}`}
    >
      <div className="d3-clients__card-inner">
        <span className="d3-clients__card-name">{project.name}</span>
        <div className="d3-clients__card-line" aria-hidden="true" />
        <span className="d3-clients__card-detail">{project.detail}</span>
        <span className="d3-clients__card-label">{project.sector}</span>
      </div>
    </div>
  )
}

function Clients() {
  const { t } = useLang()
  const containerRef = useRef(null)
  useStaggerReveal(containerRef)

  const projects = t.clients.projects
  // Assign sizes: first large, next 2 medium, last 2 small
  const sizes = ['lg', 'md', 'md', 'sm', 'sm']

  return (
    <section id="clients" className="d3-clients" aria-label="Projects and Partners">
      <div className="d3-clients__inner">
        <div className="d3-clients__header" ref={containerRef}>
          <span className="d3-section-tag" data-stagger>Projects</span>
          <h2 className="d3-clients__title" data-stagger>{t.clients.title}</h2>
          <p className="d3-clients__subtitle" data-stagger>{t.clients.subtitle}</p>
        </div>

        <div className="d3-clients__grid" role="list" aria-label="Project list">
          {projects.map((project, i) => (
            <div key={i} role="listitem">
              <ProjectCard project={project} size={sizes[i] || 'sm'} index={i} />
            </div>
          ))}
        </div>

        <p className="d3-clients__note">
          ISL is an approved supplier and CHESM-registered contractor across Kazakhstan&rsquo;s major energy operations.
        </p>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   CONTACT — Full blue bg with refined form
───────────────────────────────────────── */
function Contact() {
  const { t } = useLang()
  const { formData, handleChange, handleSubmit, submitted, sending, error } = useContactForm()
  const containerRef = useRef(null)
  useStaggerReveal(containerRef)

  return (
    <section id="contact" className="d3-contact" aria-label="Contact">
      <div className="d3-contact__inner">
        <div className="d3-contact__info" ref={containerRef}>
          <span className="d3-section-tag d3-section-tag--light" data-stagger>Contact</span>
          <h2 className="d3-contact__title" data-stagger>{t.contact.title}</h2>
          <p className="d3-contact__subtitle" data-stagger>{t.contact.subtitle}</p>

          <dl className="d3-contact__details" data-stagger>
            <div className="d3-contact__detail">
              <dt className="d3-contact__detail-label">Address</dt>
              <dd className="d3-contact__detail-value">{t.contact.address}</dd>
            </div>
            <div className="d3-contact__detail">
              <dt className="d3-contact__detail-label">Phone</dt>
              <dd className="d3-contact__detail-value">
                <a href={`tel:${t.contact.phone.replace(/\s/g, '')}`} className="d3-contact__detail-link">{t.contact.phone}</a>
              </dd>
            </div>
            <div className="d3-contact__detail">
              <dt className="d3-contact__detail-label">Email</dt>
              <dd className="d3-contact__detail-value">
                <a href={`mailto:${t.contact.email}`} className="d3-contact__detail-link">{t.contact.email}</a>
              </dd>
            </div>
            <div className="d3-contact__detail">
              <dt className="d3-contact__detail-label">Registration</dt>
              <dd className="d3-contact__detail-value">{t.contact.bin}</dd>
            </div>
          </dl>

          <div className="d3-contact__deco" aria-hidden="true">ISL</div>
        </div>

        <div className="d3-contact__form-wrap">
          <div className="d3-contact__form-header" aria-hidden="true">Inquiry Form</div>
          {submitted ? (
            <div className="d3-contact__thanks" role="status" aria-live="polite">
              <span className="d3-contact__thanks-icon" aria-hidden="true">&#10003;</span>
              <p>{t.contact.form.thanks}</p>
            </div>
          ) : (
            <form className="d3-contact__form" onSubmit={handleSubmit} noValidate>
              <div className="d3-contact__form-row">
                <div className="d3-contact__field">
                  <label htmlFor="d3-name" className="d3-contact__label">{t.contact.form.name}</label>
                  <input id="d3-name" type="text" name="name" className="d3-contact__input" value={formData.name} onChange={handleChange} autoComplete="name" required />
                </div>
                <div className="d3-contact__field">
                  <label htmlFor="d3-email" className="d3-contact__label">{t.contact.form.email}</label>
                  <input id="d3-email" type="email" name="email" className="d3-contact__input" value={formData.email} onChange={handleChange} autoComplete="email" required />
                </div>
              </div>
              <div className="d3-contact__field">
                <label htmlFor="d3-company" className="d3-contact__label">{t.contact.form.company}</label>
                <input id="d3-company" type="text" name="company" className="d3-contact__input" value={formData.company} onChange={handleChange} autoComplete="organization" />
              </div>
              <div className="d3-contact__field">
                <label htmlFor="d3-message" className="d3-contact__label">{t.contact.form.message}</label>
                <textarea id="d3-message" name="message" className="d3-contact__input d3-contact__textarea" value={formData.message} onChange={handleChange} rows={5} required />
              </div>
              <button className="d3-contact__submit" type="submit" disabled={sending}>
                {sending ? '...' : t.contact.form.submit}
                {!sending && <span className="d3-contact__submit-arrow" aria-hidden="true">&rarr;</span>}
              </button>
              {error && <p className="d3-contact__error">{error}</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   FOOTER — Minimal editorial
───────────────────────────────────────── */
function Footer() {
  const { t } = useLang()
  const scrollTop = useCallback(() => window.scrollTo({ top: 0, behavior: 'smooth' }), [])

  return (
    <footer className="d3-footer" role="contentinfo">
      <div className="d3-footer__inner">
        <div className="d3-footer__brand">
          <Logo className="d3-footer__logo" />
        </div>

        <div className="d3-footer__legal">
          <p className="d3-footer__copy">{t.footer.copyright}</p>
          <p className="d3-footer__bin">{t.footer.bin}</p>
        </div>

        <button className="d3-footer__top" onClick={scrollTop} type="button" aria-label="Back to top">
          &uarr; Top
        </button>
      </div>
    </footer>
  )
}

/* ─────────────────────────────────────────
   ROOT EXPORT
───────────────────────────────────────── */
export default function Design3() {
  return (
    <LangProvider>
      <div className="design3">
        <Navbar />
        <main id="main-content">
          <Hero />
          <Services />
          <Metrics />
          <About />
          <Clients />
          <Contact />
        </main>
        <Footer />
      </div>
    </LangProvider>
  )
}
