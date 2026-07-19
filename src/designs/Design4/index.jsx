import { useState, useEffect, useRef, useCallback } from 'react'
import { LangProvider, useLang } from '../../shared/useLang'
import { useCounter } from '../../shared/useCounter'
import { useScrollReveal } from '../../shared/useScrollReveal'
import { useContactForm } from '../../shared/useContactForm'
import Logo from '../../shared/Logo'
import './style.css'

/* ─────────────────────────────────────────
   Staggered reveal hook
───────────────────────────────────────── */
function useStaggerReveal(containerRef, selector = '[data-stagger]') {
  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const items = container.querySelectorAll(selector)
    items.forEach((el) => el.classList.add('d4-stagger-item'))

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          items.forEach((el, i) => {
            setTimeout(() => el.classList.add('d4-revealed'), i * 110)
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
   SVG ICONS — inline line icons
───────────────────────────────────────── */
function IconShield() {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M32 4L8 14v18c0 14 10 24 24 28 14-4 24-14 24-28V14L32 4z" />
      <path d="M22 32l7 7 13-14" />
    </svg>
  )
}

function IconCamera() {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="16" width="56" height="38" rx="5" />
      <circle cx="32" cy="35" r="10" />
      <circle cx="32" cy="35" r="5" />
      <path d="M22 16l4-8h16l4 8" />
      <circle cx="52" cy="24" r="2" />
    </svg>
  )
}

function IconChartLine() {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="4,52 20,32 32,40 44,20 60,12" />
      <line x1="4" y1="60" x2="60" y2="60" />
      <line x1="4" y1="4" x2="4" y2="60" />
      <circle cx="20" cy="32" r="3" fill="currentColor" stroke="none" />
      <circle cx="32" cy="40" r="3" fill="currentColor" stroke="none" />
      <circle cx="44" cy="20" r="3" fill="currentColor" stroke="none" />
      <circle cx="60" cy="12" r="3" fill="currentColor" stroke="none" />
    </svg>
  )
}

function IconDrone() {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="22" y="22" width="20" height="20" rx="4" />
      <line x1="22" y1="22" x2="10" y2="10" />
      <line x1="42" y1="22" x2="54" y2="10" />
      <line x1="22" y1="42" x2="10" y2="54" />
      <line x1="42" y1="42" x2="54" y2="54" />
      <circle cx="10" cy="10" r="5" />
      <circle cx="54" cy="10" r="5" />
      <circle cx="10" cy="54" r="5" />
      <circle cx="54" cy="54" r="5" />
      <circle cx="32" cy="32" r="4" />
    </svg>
  )
}

function IconFaceScan() {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 20V8h12" />
      <path d="M60 20V8H48" />
      <path d="M4 44v12h12" />
      <path d="M60 44v12H48" />
      <circle cx="32" cy="32" r="14" />
      <line x1="24" y1="28" x2="24" y2="30" />
      <line x1="40" y1="28" x2="40" y2="30" />
      <path d="M26 38c1.5 2 4.5 3 6 3s4.5-1 6-3" />
      <line x1="32" y1="18" x2="32" y2="22" />
    </svg>
  )
}

function IconSearch() {
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="27" cy="27" r="18" />
      <line x1="40" y1="40" x2="58" y2="58" />
      <line x1="19" y1="27" x2="35" y2="27" />
      <line x1="27" y1="19" x2="27" y2="35" />
    </svg>
  )
}

const SERVICE_ICONS = {
  consulting: IconShield,
  vision: IconCamera,
  monitoring: IconChartLine,
  defense: IconDrone,
  faceRecognition: IconFaceScan,
  droneInspection: IconSearch,
}

/* ─────────────────────────────────────────
   NAVBAR
───────────────────────────────────────── */
function IconSun() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <line x1="12" y1="2" x2="12" y2="4" />
      <line x1="12" y1="20" x2="12" y2="22" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="2" y1="12" x2="4" y2="12" />
      <line x1="20" y1="12" x2="22" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  )
}

function IconMoon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

// Scroll to a section id; if it isn't on the current page (e.g. a scenario
// landing page that doesn't render that section), fall back to a full
// navigation to the home page anchor instead of silently doing nothing.
function scrollToOrGoHome(id) {
  const el = document.getElementById(id)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  } else {
    window.location.href = `/#${id}`
  }
}

// Logo click: scroll to top on the home page, navigate home from anywhere else.
function goHomeOrScrollTop() {
  if (window.location.pathname === '/') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } else {
    window.location.href = '/'
  }
}

export function Navbar({ theme, toggleTheme }) {
  const { lang, toggle, t } = useLang()
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Body scroll lock when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  // Close menu on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const scrollTo = useCallback((id) => {
    scrollToOrGoHome(id)
    setMenuOpen(false)
  }, [])

  const NAV_LINKS = [
    { key: 'services', id: 'd4-services' },
    { key: 'about', id: 'd4-about' },
    { key: 'industries', id: 'd4-industries' },
    { key: 'clients', id: 'd4-clients' },
    { key: 'contact', id: 'd4-contact' },
  ]

  return (
    <nav
      className={`d4-nav${scrolled ? ' d4-nav--scrolled' : ''}`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="d4-nav__inner">
        <a
          href="#"
          className="d4-nav__logo"
          aria-label="ISL — Intellect Solutions Laboratory — Home"
          onClick={(e) => {
            e.preventDefault()
            goHomeOrScrollTop()
          }}
        >
          <Logo className="d4-nav__logo-img" />
        </a>

        <ul className="d4-nav__links" role="list">
          {NAV_LINKS.map(({ key, id }) => (
            <li key={key}>
              <button
                className="d4-nav__link"
                onClick={() => scrollTo(id)}
                type="button"
              >
                {t.nav[key]}
              </button>
            </li>
          ))}
        </ul>

        <button
          className="d4-nav__lang"
          onClick={toggle}
          type="button"
          aria-label={`Switch to ${lang === 'en' ? 'Russian' : 'English'}`}
        >
          <span className={lang === 'en' ? 'd4-nav__lang-active' : ''}>EN</span>
          <span className="d4-nav__lang-sep">/</span>
          <span className={lang === 'ru' ? 'd4-nav__lang-active' : ''}>RU</span>
        </button>

        <button
          className="d4-nav__theme"
          onClick={toggleTheme}
          type="button"
          aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {theme === 'dark' ? <IconSun /> : <IconMoon />}
        </button>

        <button
          className={`d4-nav__burger${menuOpen ? ' d4-nav__burger--open' : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          type="button"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {/* Backdrop overlay — closes drawer on tap outside */}
      {menuOpen && (
        <div
          className="d4-nav__backdrop"
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <div
        className={`d4-nav__drawer${menuOpen ? ' d4-nav__drawer--open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
      >
        <ul role="list">
          {NAV_LINKS.map(({ key, id }) => (
            <li key={key}>
              <button
                className="d4-nav__drawer-link"
                onClick={() => scrollTo(id)}
                type="button"
              >
                {t.nav[key]}
              </button>
            </li>
          ))}
          <li className="d4-nav__drawer-controls">
            <button
              className="d4-nav__drawer-ctrl-btn"
              onClick={toggle}
              type="button"
              aria-label={`Switch to ${lang === 'en' ? 'Russian' : 'English'}`}
            >
              {lang === 'en' ? 'RU' : 'EN'}
            </button>
            <button
              className="d4-nav__drawer-ctrl-btn"
              onClick={toggleTheme}
              type="button"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <span className="d4-nav__drawer-theme-icon">
                {theme === 'dark' ? <IconSun /> : <IconMoon />}
              </span>
            </button>
          </li>
        </ul>
      </div>
    </nav>
  )
}

/* ─────────────────────────────────────────
   ANIMATED NETWORK CONSTELLATION CANVAS
───────────────────────────────────────── */
function NetworkCanvas() {
  const canvasRef = useRef(null)
  const stateRef = useRef({ anim: null, nodes: [], w: 0, h: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const state = stateRef.current
    const dpr = window.devicePixelRatio || 1

    function resize() {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      state.w = rect.width
      state.h = rect.height
      canvas.width = Math.round(state.w * dpr)
      canvas.height = Math.round(state.h * dpr)
      canvas.style.width = state.w + 'px'
      canvas.style.height = state.h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()

    const { w, h } = state

    // Node types: hub (large glowing), medium, small (dust)
    const HUB_COUNT = 6
    const MED_COUNT = 30
    const DUST_COUNT = 45
    const nodes = []

    for (let i = 0; i < HUB_COUNT + MED_COUNT + DUST_COUNT; i++) {
      let type = 'dust'
      let r = 1.0 + Math.random() * 0.7
      if (i < HUB_COUNT) {
        type = 'hub'
        r = 3.2 + Math.random() * 1.4
      } else if (i < HUB_COUNT + MED_COUNT) {
        type = 'med'
        r = 1.6 + Math.random() * 1.0
      }
      nodes.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * (type === 'dust' ? 0.12 : 0.2),
        vy: (Math.random() - 0.5) * (type === 'dust' ? 0.12 : 0.2),
        r,
        type,
        phase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.8 + Math.random() * 1.2,
      })
    }
    state.nodes = nodes

    const CONNECT_DIST = 150
    const ac = [43, 140, 196] // accent #2B8CC4

    function draw(time) {
      const { w: cw, h: ch } = state
      ctx.clearRect(0, 0, cw, ch)
      const t = time * 0.001

      // Update positions
      for (const n of nodes) {
        n.x += n.vx + Math.sin(t * 0.35 + n.phase) * 0.08
        n.y += n.vy + Math.cos(t * 0.28 + n.phase) * 0.06
        if (n.x < -30) n.x = cw + 30
        if (n.x > cw + 30) n.x = -30
        if (n.y < -30) n.y = ch + 30
        if (n.y > ch + 30) n.y = -30
      }

      // Draw connections between ALL nodes — neural network style
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i]
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < CONNECT_DIST) {
            const strength = 1 - dist / CONNECT_DIST
            // Brighter lines when hubs are involved
            const hubBoost = (a.type === 'hub' || b.type === 'hub') ? 0.45
              : (a.type === 'med' || b.type === 'med') ? 0.3 : 0.18
            const alpha = strength * hubBoost
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.strokeStyle = `rgba(${ac[0]},${ac[1]},${ac[2]},${alpha})`
            ctx.lineWidth = strength * 1.0 + 0.25
            ctx.stroke()
          }
        }
      }

      // Draw nodes back-to-front: dust → med → hub
      for (const n of nodes) {
        const pulse = Math.sin(t * n.pulseSpeed + n.phase) * 0.5 + 0.5

        if (n.type === 'dust') {
          // Small accent-colored neuron dot
          const a = 0.25 + pulse * 0.25
          ctx.beginPath()
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${ac[0]},${ac[1]},${ac[2]},${a})`
          ctx.fill()
          continue
        }

        if (n.type === 'med') {
          // Subtle outer glow
          const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 4)
          g.addColorStop(0, `rgba(${ac[0]},${ac[1]},${ac[2]},${0.08 + pulse * 0.05})`)
          g.addColorStop(1, `rgba(${ac[0]},${ac[1]},${ac[2]},0)`)
          ctx.beginPath()
          ctx.arc(n.x, n.y, n.r * 4, 0, Math.PI * 2)
          ctx.fillStyle = g
          ctx.fill()

          // Core dot
          ctx.beginPath()
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(${ac[0]},${ac[1]},${ac[2]},${0.55 + pulse * 0.3})`
          ctx.fill()
          continue
        }

        // Hub: multi-layer glow + pulsing ring + bright core
        const g1 = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 10)
        g1.addColorStop(0, `rgba(${ac[0]},${ac[1]},${ac[2]},${0.1 + pulse * 0.06})`)
        g1.addColorStop(0.5, `rgba(${ac[0]},${ac[1]},${ac[2]},0.02)`)
        g1.addColorStop(1, `rgba(${ac[0]},${ac[1]},${ac[2]},0)`)
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r * 10, 0, Math.PI * 2)
        ctx.fillStyle = g1
        ctx.fill()

        // Pulsing ring
        const ringR = n.r * (3 + pulse * 2.5)
        const ringAlpha = (1 - pulse) * 0.15
        ctx.beginPath()
        ctx.arc(n.x, n.y, ringR, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(${ac[0]},${ac[1]},${ac[2]},${ringAlpha})`
        ctx.lineWidth = 0.6
        ctx.stroke()

        // Inner glow
        const g2 = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, n.r * 3)
        g2.addColorStop(0, `rgba(${ac[0]},${ac[1]},${ac[2]},0.35)`)
        g2.addColorStop(1, `rgba(${ac[0]},${ac[1]},${ac[2]},0)`)
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r * 3, 0, Math.PI * 2)
        ctx.fillStyle = g2
        ctx.fill()

        // Bright core
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${ac[0]},${ac[1]},${ac[2]},0.95)`
        ctx.fill()

        // White hot center
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r * 0.45, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(220,225,255,${0.5 + pulse * 0.3})`
        ctx.fill()
      }

      state.anim = requestAnimationFrame(draw)
    }

    state.anim = requestAnimationFrame(draw)

    const handleResize = () => {
      resize()
      // Redistribute nodes that are out of bounds after resize
      const { w: nw, h: nh } = state
      for (const n of nodes) {
        if (n.x > nw) n.x = Math.random() * nw
        if (n.y > nh) n.y = Math.random() * nh
      }
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(state.anim)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="d4-hero__canvas"
      aria-hidden="true"
    />
  )
}

/* ─────────────────────────────────────────
   HERO STAT COUNTER
───────────────────────────────────────── */
function HeroStat({ value, label }) {
  const cleaned = (value || '').replace(/[\s+]/g, '')
  const parsed = parseInt(cleaned, 10)
  const isNumeric = !isNaN(parsed)
  const suffix = isNumeric ? value.replace(/[\d\s]/g, '') : ''
  const { count, ref } = useCounter(isNumeric ? parsed : 0, 2000)

  return (
    <div className="d4-hero-stat" ref={ref}>
      <span className="d4-hero-stat__value">
        {isNumeric ? `${count.toLocaleString()}${suffix}` : value}
      </span>
      <span className="d4-hero-stat__label">{label}</span>
    </div>
  )
}

/* ─────────────────────────────────────────
   HERO — NTechLab-inspired with constellation
───────────────────────────────────────── */
function Hero() {
  const { lang, t } = useLang()
  const containerRef = useRef(null)
  useStaggerReveal(containerRef)
  const isRu = lang === 'ru'

  const scrollToServices = useCallback(() => {
    const el = document.getElementById('d4-services')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [])

  const scrollToContact = useCallback(() => {
    const el = document.getElementById('d4-contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [])

  // Split headline to highlight a portion in accent
  const headlineEn = 'Integrated Security & Intelligent Monitoring'
  const headlineRu = 'Комплексная безопасность и интеллектуальный мониторинг'
  const accentEn = 'Intelligent Monitoring'
  const accentRu = 'интеллектуальный мониторинг'

  const fullHeadline = isRu ? headlineRu : headlineEn
  const accentPart = isRu ? accentRu : accentEn
  const beforeAccent = fullHeadline.split(accentPart)[0]

  return (
    <section className="d4-hero" aria-label="Hero">
      <div className="d4-hero__radial" aria-hidden="true" />
      <div className="d4-hero__grain" aria-hidden="true" />
      <div className="d4-hero__canvas-bg" aria-hidden="true">
        <NetworkCanvas />
      </div>

      <div className="d4-hero__inner" ref={containerRef}>
        <p className="d4-hero__eyebrow" data-stagger aria-hidden="true">
          ISL: Intellect Solutions Laboratory
        </p>

        <h1 className="d4-hero__headline" data-stagger>
          {beforeAccent}
          <span className="d4-hero__headline-accent">{accentPart}</span>
        </h1>

        <p className="d4-hero__subtext" data-stagger>
          {t.hero.subtext}
        </p>

        <div className="d4-hero__ctas" data-stagger>
          <button
            className="d4-btn d4-btn--primary"
            onClick={scrollToServices}
            type="button"
          >
            {t.hero.cta1}
          </button>
          <button
            className="d4-btn d4-btn--ghost"
            onClick={scrollToContact}
            type="button"
          >
            {t.hero.cta2}
          </button>
        </div>

        <div className="d4-hero__stats-row" data-stagger>
          <HeroStat
            value={t.about.stats.cameras}
            label={t.about.stats.camerasLabel}
          />
          <div className="d4-hero__stats-divider" aria-hidden="true" />
          <HeroStat
            value={t.about.stats.sensors}
            label={t.about.stats.sensorsLabel}
          />
          <div className="d4-hero__stats-divider" aria-hidden="true" />
          <HeroStat
            value={t.about.stats.projects}
            label={t.about.stats.projectsLabel}
          />
        </div>
      </div>

      <div className="d4-hero__scroll-cue" aria-hidden="true">
        <span className="d4-hero__scroll-line" />
        <span className="d4-hero__scroll-label">scroll</span>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   ABOUT
───────────────────────────────────────── */
function AboutStatItem({ value, label }) {
  const cleaned = (value || '').replace(/[\s+]/g, '')
  const parsed = parseInt(cleaned, 10)
  const isNumeric = !isNaN(parsed)
  const suffix = isNumeric ? value.replace(/[\d\s]/g, '') : ''
  const { count, ref } = useCounter(isNumeric ? parsed : 0, 1800)
  const [revealed, setRevealed] = useState(false)
  const cardRef = useRef(null)

  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setRevealed(true); obs.disconnect() } },
      { threshold: 0.3 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const mergedRef = useCallback(
    (node) => {
      ref.current = node
      cardRef.current = node
    },
    [ref]
  )

  return (
    <div className={`d4-about__stat${revealed ? ' d4-revealed' : ''}`} ref={mergedRef}>
      <span className="d4-about__stat-value">
        {isNumeric ? `${count.toLocaleString()}${suffix}` : value}
      </span>
      <span className="d4-about__stat-label">{label}</span>
    </div>
  )
}

function About() {
  const { t } = useLang()
  const containerRef = useRef(null)
  useStaggerReveal(containerRef)

  return (
    <section id="d4-about" className="d4-about" aria-label="About ISL">
      <div className="d4-about__inner" ref={containerRef}>
        <div className="d4-about__header" data-stagger>
          <p className="d4-section-label">// ABOUT</p>
          <h2 className="d4-about__title">{t.about.title}</h2>
          <p className="d4-about__subtitle">{t.about.subtitle}</p>
        </div>

        <div className="d4-about__body" data-stagger>
          <p className="d4-about__desc">{t.about.description}</p>
          {t.about.descriptionExtra && (
            <p className="d4-about__desc d4-about__desc--extra">
              {t.about.descriptionExtra}
            </p>
          )}
        </div>

        <div className="d4-about__visual" data-stagger>
          {/* Decorative geometric elements */}
          <div className="d4-about__deco d4-about__deco--rect1" aria-hidden="true" />
          <div className="d4-about__deco d4-about__deco--rect2" aria-hidden="true" />
          <div className="d4-about__deco d4-about__deco--line1" aria-hidden="true" />
          <div className="d4-about__deco d4-about__deco--dot1" aria-hidden="true" />
          <div className="d4-about__deco d4-about__deco--dot2" aria-hidden="true" />
          <div className="d4-about__deco d4-about__deco--dot3" aria-hidden="true" />
          <div className="d4-about__image">
            <img
              src="/assets/data-center2.jpeg"
              alt="ISL operations center"
              className="d4-about__image-el"
              loading="lazy"
            />
          </div>
        </div>

        <div className="d4-about__stats" aria-label="Key statistics">
          <AboutStatItem
            value={t.about.stats.cameras}
            label={t.about.stats.camerasLabel}
          />
          <AboutStatItem
            value={t.about.stats.sensors}
            label={t.about.stats.sensorsLabel}
          />
          <AboutStatItem
            value={t.about.stats.projects}
            label={t.about.stats.projectsLabel}
          />
          <AboutStatItem
            value={t.about.stats.uptime}
            label={t.about.stats.uptimeLabel}
          />
        </div>

        <div className="d4-about__compliance" data-stagger>
          <p className="d4-about__compliance-title">{t.about.compliance.title}</p>
          <div className="d4-about__badges">
            {t.about.compliance.items.map((item, i) => (
              <div className="d4-about__badge" key={i}>
                <span className="d4-about__badge-org">{item.org}</span>
                <span className="d4-about__badge-detail">{item.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   SERVICES — 2x3 glow card grid
───────────────────────────────────────── */
const SERVICE_KEYS = [
  'consulting',
  'vision',
  'monitoring',
  'defense',
  'faceRecognition',
  'droneInspection',
]

function ServiceCard({ svcKey, index }) {
  const { t } = useLang()
  const revealRef = useScrollReveal({ threshold: 0.1 })
  const Icon = SERVICE_ICONS[svcKey]

  return (
    <article
      className="d4-service-card"
      ref={revealRef}
      style={{ transitionDelay: `${index * 80}ms` }}
      aria-label={t.services[svcKey].name}
    >
      <div className="d4-service-card__icon-wrap" aria-hidden="true">
        <div className="d4-service-card__icon-glow" />
        <div className="d4-service-card__icon">
          <Icon />
        </div>
      </div>
      <h3 className="d4-service-card__title">{t.services[svcKey].name}</h3>
      <p className="d4-service-card__desc">{t.services[svcKey].desc}</p>
    </article>
  )
}

function Services() {
  const { t } = useLang()
  const headerRef = useRef(null)
  useStaggerReveal(headerRef)

  return (
    <section id="d4-services" className="d4-services" aria-label="Services">
      <div className="d4-services__inner">
        <div className="d4-services__header" ref={headerRef}>
          <p className="d4-section-label" data-stagger>
            {t.services.title} &rarr;
          </p>
          <h2 className="d4-services__title" data-stagger>
            {t.services.title}
          </h2>
          <p className="d4-services__subtitle" data-stagger>
            {t.services.subtitle}
          </p>
        </div>

        <div
          className="d4-services__grid"
          role="list"
          aria-label="Service offerings"
        >
          {SERVICE_KEYS.map((key, i) => (
            <div role="listitem" key={key}>
              <ServiceCard svcKey={key} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   INDUSTRIES — Sidebar list + image slideshow
───────────────────────────────────────── */
const INDUSTRY_IMAGES = [
  '/assets/data-center2.jpeg',
  '/assets/gas2.jpg',
  '/assets/mining.jpeg',
  '/assets/drone.jpeg',
  '/assets/drone2.png',
  '/assets/cctv.jpeg',
]

function IndustrySlideshow() {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % INDUSTRY_IMAGES.length)
    }, 3000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="d4-industries__visual" aria-hidden="true">
      {INDUSTRY_IMAGES.map((src, i) => (
        <img
          key={src}
          src={src}
          alt=""
          className={`d4-industries__visual-img${i === current ? ' d4-industries__visual-img--active' : ''}`}
          loading={i === 0 ? 'eager' : 'lazy'}
        />
      ))}
      <div className="d4-industries__visual-dots">
        {INDUSTRY_IMAGES.map((_, i) => (
          <button
            key={i}
            className={`d4-industries__visual-dot${i === current ? ' d4-industries__visual-dot--active' : ''}`}
            onClick={() => setCurrent(i)}
            type="button"
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  )
}

function Industries() {
  const { t } = useLang()
  const containerRef = useRef(null)
  useStaggerReveal(containerRef)

  return (
    <section id="d4-industries" className="d4-industries" aria-label="Industries">
      <div className="d4-industries__inner" ref={containerRef}>
        <div className="d4-industries__header" data-stagger>
          <p className="d4-section-label">// {t.industries.title}</p>
          <h2 className="d4-industries__title">{t.industries.title}</h2>
          <p className="d4-industries__subtitle">{t.industries.subtitle}</p>
        </div>

        <div className="d4-industries__layout">
          <ul className="d4-industries__list" role="list" data-stagger>
            {t.industries.items.map((item, i) => (
              <li className="d4-industries__item" key={i}>
                <div className="d4-industries__item-inner">
                  <span className="d4-industries__item-name">{item.name}</span>
                  <span className="d4-industries__item-arrow" aria-hidden="true">
                    &rarr;
                  </span>
                </div>
                <p className="d4-industries__item-desc">{item.desc}</p>
                <div className="d4-industries__item-tags">
                  {item.tags.map((tag, j) => (
                    <span className="d4-industries__tag" key={j}>
                      {tag}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>

          <IndustrySlideshow />
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   STATS — Animated counter strip
───────────────────────────────────────── */
function StatCounter({ value, label }) {
  const isSign = value.startsWith('-') || value.startsWith('+')
  const prefix = isSign ? value[0] : ''
  const numStr = value.replace(/[^0-9]/g, '')
  const numericPart = parseInt(numStr, 10)
  const suffix = value.replace(/^[+-]?\d+/, '')
  const { count, ref } = useCounter(isNaN(numericPart) ? 0 : numericPart, 2200)
  const revealRef = useScrollReveal({ threshold: 0.2 })

  const mergedRef = useCallback(
    (node) => {
      ref.current = node
      revealRef.current = node
    },
    [ref, revealRef]
  )

  return (
    <div className="d4-stat" ref={mergedRef}>
      <span className="d4-stat__value">
        {prefix}
        {isNaN(numericPart) ? value : count}
        {suffix}
      </span>
      <span className="d4-stat__label">{label}</span>
    </div>
  )
}

function Stats() {
  const { t } = useLang()
  const items = t.metrics.items

  return (
    <section className="d4-stats" aria-label="Key Metrics">
      <div className="d4-stats__inner" role="list" aria-label="Performance statistics">
        {items.map((item, i) => (
          <div className="d4-stats__cell" key={i} role="listitem">
            <StatCounter value={item.value} label={item.label} />
            {i < items.length - 1 && (
              <div className="d4-stats__divider" aria-hidden="true" />
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   PARTNERS — Auto-scrolling ticker band
───────────────────────────────────────── */
function Partners() {
  const { t } = useLang()
  const logos = t.partners.logos
  // Duplicate for seamless loop
  const band = [...logos, ...logos, ...logos]
  const headerRef = useRef(null)
  useStaggerReveal(headerRef)

  return (
    <section className="d4-partners" aria-label={t.partners.title}>
      <div className="d4-partners__header" ref={headerRef}>
        <p className="d4-section-label" data-stagger>
          // {t.partners.title}
        </p>
        <h2 className="d4-partners__title" data-stagger>
          {t.partners.title}
        </h2>
      </div>

      <div
        className="d4-partners__track-wrap"
        role="marquee"
        aria-label="Partner organizations"
      >
        <div className="d4-partners__track">
          {band.map((name, i) => (
            <span className="d4-partners__logo" key={i} aria-label={name}>
              <span className="d4-partners__badge">{name}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   CASE STUDIES — Horizontal cards
───────────────────────────────────────── */
const CASE_STUDY_IMAGES = [
  { src: '/assets/infustracture.jpeg', alt: 'EXPO-2017 Astana Sphere pavilion structural monitoring' },
  { src: '/assets/oil.jpeg', alt: 'KarazhanbasMunai oil field video analytics deployment' },
  { src: '/assets/cctv.jpeg', alt: 'Baku Metro surveillance camera network installation' },
]

function CaseStudies() {
  const { t } = useLang()
  const containerRef = useRef(null)
  useStaggerReveal(containerRef)

  // Detect language from translation key (Russian title is 'Кейсы')
  const isRu = t.caseStudies.title === 'Кейсы'

  return (
    <section className="d4-cases" aria-label={t.caseStudies.title}>
      <div className="d4-cases__inner" ref={containerRef}>
        <div className="d4-cases__header" data-stagger>
          <p className="d4-section-label">// {t.caseStudies.title}</p>
          <h2 className="d4-cases__title">{t.caseStudies.title}</h2>
          <p className="d4-cases__subtitle">{t.caseStudies.subtitle}</p>
        </div>

        <div
          className="d4-cases__grid"
          role="list"
          aria-label="Case study list"
          data-stagger
        >
          {t.caseStudies.items.map((item, i) => (
            <article className="d4-case-card" key={i} role="listitem" aria-label={item.title}>
              <div className="d4-case-card__image-wrap" aria-hidden="true">
                <img
                  src={CASE_STUDY_IMAGES[i]?.src}
                  alt={CASE_STUDY_IMAGES[i]?.alt || ''}
                  className="d4-case-card__image"
                  loading="lazy"
                />
              </div>
              <div className="d4-case-card__body">
                <div className="d4-case-card__meta">
                  <span className="d4-case-card__client">{item.client}</span>
                  <span className="d4-case-card__metric">{item.metric}</span>
                </div>
                <h3 className="d4-case-card__title">{item.title}</h3>
                <p className="d4-case-card__desc">{item.desc}</p>
                <div className="d4-case-card__footer">
                  <span className="d4-case-card__read-more">
                    {isRu ? 'Подробнее' : 'Read more'} &rarr;
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   CLIENTS / PROJECTS
───────────────────────────────────────── */
function Clients() {
  const { t } = useLang()
  const containerRef = useRef(null)
  useStaggerReveal(containerRef)

  return (
    <section id="d4-clients" className="d4-clients" aria-label={t.clients.title}>
      <div className="d4-clients__inner" ref={containerRef}>
        <div className="d4-clients__header" data-stagger>
          <p className="d4-section-label">// {t.clients.title}</p>
          <h2 className="d4-clients__title">{t.clients.title}</h2>
          <p className="d4-clients__subtitle">{t.clients.subtitle}</p>
        </div>

        <div
          className="d4-clients__grid"
          role="list"
          aria-label="Project list"
          data-stagger
        >
          {t.clients.projects.map((project, i) => (
            <div
              className="d4-client-card"
              key={i}
              role="listitem"
              data-sector={project.sector}
            >
              <span className="d4-client-card__sector">{project.sector}</span>
              <span className="d4-client-card__name">{project.name}</span>
              <span className="d4-client-card__detail">{project.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   CONTACT — Two-column form
───────────────────────────────────────── */
export function Contact() {
  const { t } = useLang()
  const { formData, handleChange, handleSubmit, submitted, sending, error } = useContactForm()
  const containerRef = useRef(null)
  useStaggerReveal(containerRef)

  return (
    <section id="d4-contact" className="d4-contact" aria-label="Contact">
      <div className="d4-contact__inner" ref={containerRef}>
        <div className="d4-contact__info" data-stagger>
          <p className="d4-section-label">// {t.contact.title}</p>
          <h2 className="d4-contact__title">{t.contact.title}</h2>
          <p className="d4-contact__subtitle">{t.contact.subtitle}</p>

          <dl className="d4-contact__details">
            <div className="d4-contact__detail-item">
              <dt className="d4-contact__detail-label">
                {t.contact.address.includes('Atyrau') || t.contact.address.includes('Атырау')
                  ? 'Address'
                  : 'Address'}
              </dt>
              <dd className="d4-contact__detail-value">{t.contact.address}</dd>
            </div>
            <div className="d4-contact__detail-item">
              <dt className="d4-contact__detail-label">Phone</dt>
              <dd className="d4-contact__detail-value">
                <a
                  href={`tel:${t.contact.phone.replace(/\s/g, '')}`}
                  className="d4-contact__link"
                >
                  {t.contact.phone}
                </a>
              </dd>
            </div>
            <div className="d4-contact__detail-item">
              <dt className="d4-contact__detail-label">Email</dt>
              <dd className="d4-contact__detail-value">
                <a
                  href={`mailto:${t.contact.email}`}
                  className="d4-contact__link"
                >
                  {t.contact.email}
                </a>
              </dd>
            </div>
            <div className="d4-contact__detail-item">
              <dt className="d4-contact__detail-label">Registration</dt>
              <dd className="d4-contact__detail-value">{t.contact.bin}</dd>
            </div>
          </dl>
        </div>

        <div className="d4-contact__form-wrap" data-stagger>
          {submitted ? (
            <div className="d4-contact__thanks" role="status" aria-live="polite">
              <div className="d4-contact__thanks-icon" aria-hidden="true">&#10003;</div>
              <p>{t.contact.form.thanks}</p>
            </div>
          ) : (
            <form className="d4-contact__form" onSubmit={handleSubmit} noValidate>
              <div className="d4-contact__form-row">
                <div className="d4-contact__field">
                  <label htmlFor="d4-name" className="d4-contact__label">
                    {t.contact.form.name}
                  </label>
                  <input
                    id="d4-name"
                    type="text"
                    name="name"
                    className="d4-contact__input"
                    value={formData.name}
                    onChange={handleChange}
                    autoComplete="name"
                    required
                  />
                </div>
                <div className="d4-contact__field">
                  <label htmlFor="d4-email" className="d4-contact__label">
                    {t.contact.form.email}
                  </label>
                  <input
                    id="d4-email"
                    type="email"
                    name="email"
                    className="d4-contact__input"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    required
                  />
                </div>
              </div>
              <div className="d4-contact__field">
                <label htmlFor="d4-company" className="d4-contact__label">
                  {t.contact.form.company}
                </label>
                <input
                  id="d4-company"
                  type="text"
                  name="company"
                  className="d4-contact__input"
                  value={formData.company}
                  onChange={handleChange}
                  autoComplete="organization"
                />
              </div>
              <div className="d4-contact__field">
                <label htmlFor="d4-message" className="d4-contact__label">
                  {t.contact.form.message}
                </label>
                <textarea
                  id="d4-message"
                  name="message"
                  className="d4-contact__input d4-contact__textarea"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  required
                />
              </div>
              <button className="d4-contact__submit" type="submit" disabled={sending}>
                {sending ? '...' : t.contact.form.submit}
              </button>
              {error && <p className="d4-contact__error">{error}</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────────────────────
   FOOTER — Four-column dark
───────────────────────────────────────── */
export function Footer() {
  const { t, lang } = useLang()
  const isRu = lang === 'ru'

  const COLS = [
    {
      heading: isRu ? 'Компания' : 'Company',
      links: [
        { label: isRu ? 'О компании' : 'About', id: 'd4-about' },
        { label: isRu ? 'Контакты' : 'Contact', id: 'd4-contact' },
      ],
    },
    {
      heading: isRu ? 'Решения' : 'Solutions',
      links: [
        { label: isRu ? 'IT-консалтинг' : 'IT Consulting', id: 'd4-services' },
        { label: isRu ? 'Видеоаналитика' : 'Video Analytics', id: 'd4-services' },
        { label: isRu ? 'Мониторинг' : 'Monitoring', id: 'd4-services' },
        { label: isRu ? 'БПЛА защита' : 'Anti-Drone', id: 'd4-services' },
      ],
    },
    {
      heading: isRu ? 'Отрасли' : 'Industries',
      links: [
        { label: isRu ? 'Нефть и газ' : 'Oil & Gas', id: 'd4-industries' },
        { label: isRu ? 'Горнодобыча' : 'Mining', id: 'd4-industries' },
        { label: isRu ? 'Инфраструктура' : 'Infrastructure', id: 'd4-industries' },
        { label: isRu ? 'Оборона' : 'Defense', id: 'd4-industries' },
      ],
    },
    {
      heading: isRu ? 'Контакты' : 'Contacts',
      links: [
        { label: t.contact.address, id: null, isText: true },
        { label: t.contact.phone, id: null, href: `tel:${t.contact.phone.replace(/\s/g, '')}` },
        { label: t.contact.email, id: null, href: `mailto:${t.contact.email}` },
      ],
    },
  ]

  const scrollTo = (id) => {
    if (!id) return
    scrollToOrGoHome(id)
  }

  return (
    <footer className="d4-footer" role="contentinfo">
      <div className="d4-footer__inner">
        <div className="d4-footer__brand">
          <a
            href="#"
            className="d4-footer__logo-wrap"
            aria-label="ISL — back to top"
            onClick={(e) => {
              e.preventDefault()
              goHomeOrScrollTop()
            }}
          >
            <Logo className="d4-footer__logo-img" />
          </a>
          <p className="d4-footer__tagline">
            {isRu ? 'Безопасность и мониторинг критической инфраструктуры' : 'Security & monitoring for critical infrastructure'}
          </p>
        </div>

        <div className="d4-footer__cols">
          {COLS.map((col, ci) => (
            <div className="d4-footer__col" key={ci}>
              <h4 className="d4-footer__col-heading">{col.heading}</h4>
              <ul role="list">
                {col.links.map((link, li) => (
                  <li key={li}>
                    {link.isText ? (
                      <span className="d4-footer__col-text">{link.label}</span>
                    ) : link.href ? (
                      <a href={link.href} className="d4-footer__col-link">
                        {link.label}
                      </a>
                    ) : (
                      <button
                        className="d4-footer__col-link"
                        type="button"
                        onClick={() => scrollTo(link.id)}
                      >
                        {link.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="d4-footer__bottom">
        <div className="d4-footer__bottom-inner">
          <p className="d4-footer__copy">{t.footer.copyright}</p>
          <p className="d4-footer__bin">{t.footer.bin}</p>
          <div className="d4-footer__social" aria-label="Social links">
            <a
              href="https://linkedin.com"
              className="d4-footer__social-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href="mailto:zhenis.uzakbayev@islab.kz"
              className="d4-footer__social-link"
              aria-label="Email"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <polyline points="2,4 12,13 22,4" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ─────────────────────────────────────────
   ROOT EXPORT
───────────────────────────────────────── */
export default function Design4() {
  const [theme, setTheme] = useState('dark')
  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'))
  }, [])

  return (
    <LangProvider>
      <div className={`design4${theme === 'light' ? ' d4-light' : ''}`}>
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <main id="main-content">
          <Hero />
          <About />
          <Services />
          <Industries />
          <Stats />
          <Partners />
          <CaseStudies />
          <Clients />
          <Contact />
        </main>
        <Footer />
      </div>
    </LangProvider>
  )
}
