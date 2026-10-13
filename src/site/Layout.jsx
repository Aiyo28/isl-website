import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLang } from '../shared/useLang'
import { useContactForm } from '../shared/useContactForm'
import { useReveal } from './useReveal'
import './site.css'

// Landing-page anchors. Plain <a href="/#id"> so they scroll on the home page
// and navigate home from any other route.
const NAV_ANCHORS = ['solution', 'sectors', 'projects', 'documents', 'about']

function Header() {
  const { t, lang, toggle } = useLang()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  // Escape closes the mobile menu. (Route changes already reset it: each page
  // renders its own SitePage, so the header remounts.)
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="isl-header">
      <div className="isl-header__inner">
        <Link to="/" className="isl-header__brand">
          <img src="/assets/logo-mark.png" alt="" width="56" height="40" />
          <span>Intellect Solutions Laboratory</span>
        </Link>

        <button
          type="button"
          className="isl-header__menu"
          aria-expanded={open}
          aria-controls="isl-nav"
          onClick={() => setOpen((o) => !o)}
        >
          {t.nav.menu}
        </button>

        <nav id="isl-nav" className={`isl-nav${open ? ' is-open' : ''}`} aria-label={t.nav.menu}>
          {NAV_ANCHORS.map((id) => (
            <a key={id} href={`/#${id}`} onClick={close}>
              {t.nav[id]}
            </a>
          ))}
          <Link to="/bezopasnost" onClick={close}>
            {t.nav.security}
          </Link>
          <button
            type="button"
            className="isl-lang"
            onClick={toggle}
            lang={lang === 'ru' ? 'en' : 'ru'}
            aria-label={lang === 'ru' ? 'Switch to English' : 'Переключить на русский'}
          >
            <span aria-hidden="true" className={lang === 'ru' ? 'is-on' : undefined}>RU</span>
            <span aria-hidden="true" className={lang === 'en' ? 'is-on' : undefined}>EN</span>
          </button>
          <a className="isl-btn isl-btn--primary isl-btn--sm" href="#contact" onClick={close}>
            {t.nav.cta}
          </a>
        </nav>
      </div>
    </header>
  )
}

export function Contact() {
  const { t } = useLang()
  const c = t.contact
  const { formData, handleChange, handleSubmit, submitted, sending, error } = useContactForm()

  return (
    <section id="contact" className="isl-section isl-contact" aria-labelledby="contact-title">
      <div className="isl-wrap isl-contact__grid">
        <div>
          <p className="isl-mono">{c.kicker}</p>
          <h2 id="contact-title" className="isl-title">{c.title}</h2>
          <p className="isl-lead">{c.subtitle}</p>
          <dl className="isl-contact__list">
            <div>
              <dt>{c.phoneLabel}</dt>
              <dd><a href={`tel:${c.phone.replace(/[^\d+]/g, '')}`}>{c.phone}</a></dd>
            </div>
            <div>
              <dt>{c.emailLabel}</dt>
              <dd><a href={`mailto:${c.email}`}>{c.email}</a></dd>
            </div>
            <div>
              <dt>{c.projectsEmailLabel}</dt>
              <dd><a href={`mailto:${c.projectsEmail}`}>{c.projectsEmail}</a></dd>
            </div>
            <div>
              <dt>{c.addressLabel}</dt>
              <dd>{c.address}</dd>
            </div>
          </dl>
        </div>

        {submitted ? (
          <p className="isl-contact__thanks" role="status">{c.form.thanks}</p>
        ) : (
          <form className="isl-form" onSubmit={handleSubmit}>
            <label>
              <span>{c.form.name}</span>
              <input name="name" value={formData.name} onChange={handleChange} required autoComplete="name" />
            </label>
            <label>
              <span>{c.form.email}</span>
              <input name="email" type="email" value={formData.email} onChange={handleChange} required autoComplete="email" />
            </label>
            <label className="isl-form__full">
              <span>{c.form.company}</span>
              <input name="company" value={formData.company} onChange={handleChange} autoComplete="organization" />
            </label>
            <label className="isl-form__full">
              <span>{c.form.message}</span>
              <textarea name="message" rows="4" value={formData.message} onChange={handleChange} required />
            </label>
            {error && <p className="isl-form__error" role="alert">{error}</p>}
            <button className="isl-btn isl-btn--primary isl-form__full" type="submit" disabled={sending}>
              {sending ? c.form.sending : c.form.submit}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}

function Footer() {
  const { t } = useLang()
  const f = t.footer
  const c = t.contact
  return (
    <footer className="isl-footer">
      <div className="isl-wrap isl-footer__grid">
        <div className="isl-footer__brand">
          <img src="/assets/logo-mark.png" alt="ISL" width="48" height="34" />
          <p>{f.tagline}</p>
          <a className="isl-btn isl-btn--light isl-btn--sm" href="/#contact">{t.nav.cta}</a>
        </div>
        <nav aria-labelledby="footer-nav">
          <p id="footer-nav" className="isl-mono">{f.navTitle}</p>
          {NAV_ANCHORS.map((id) => (
            <a key={id} href={`/#${id}`}>{t.nav[id]}</a>
          ))}
          <Link to="/bezopasnost">{t.nav.security}</Link>
        </nav>
        <div className="isl-footer__sectors">
          <a className="isl-mono" href="/#sectors">{f.sectorsTitle}</a>
          <ul>
            {t.home.sectors.items.map((it) => <li key={it.name}>{it.name}</li>)}
          </ul>
        </div>
        <div className="isl-footer__legal">
          <p className="isl-mono">{f.contactTitle}</p>
          <a href={`tel:${c.phone.replace(/[^\d+]/g, '')}`}>{c.phone}</a>
          <a href={`mailto:${c.email}`}>{c.email}</a>
          <p>{c.address}</p>
          <p>{f.company} · {f.bin}</p>
        </div>
      </div>
      <p className="isl-wrap isl-footer__copy">{f.copyright}</p>
    </footer>
  )
}

function Shell({ children }) {
  const rootRef = useRef(null)
  useReveal(rootRef)
  return (
    <div className="isl" ref={rootRef}>
      <Header />
      <main id="main-content">
        {children}
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

// Wraps every route: header, page body, contact, footer. Language context
// lives above the router (App.jsx) so the choice survives navigation.
export function SitePage({ children }) {
  return <Shell>{children}</Shell>
}
