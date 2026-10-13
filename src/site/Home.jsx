import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useLang } from '../shared/useLang'
import { useDocumentSeo } from '../shared/useDocumentSeo'
import { LICENSES, CASES } from '../content/monitoring'
import { SitePage } from './Layout'
import HeroDiagram from './HeroDiagram'
import Icon from './Icon'
import CertGallery from './CertGallery'

// Landing page: structural monitoring (AMS HT) first, short copy. Sections:
// hero (dark) → object names → what we measure → sectors → why it matters (Atyrau
// photos from the akim deck, credited) → projects →
// documents → process → about (links to /bezopasnost) → contact (Layout).
// Section ids are the header anchors (Layout.jsx NAV_ANCHORS).

const MEASURE_ICONS = ['vibration', 'tilt', 'deform', 'concrete', 'air', 'water']
const LEVELS = ['ok', 'warn', 'alert']
// order matches t.home.sectors.items
const SECTOR_ICONS = ['oil', 'power', 'chemicals', 'mining', 'bridges', 'transport', 'highrise', 'sport', 'public']

// Two-tone heading used by every section: first line ink, second line muted.
function Title({ id, lines, level = 2 }) {
  const Tag = `h${level}`
  return (
    <Tag id={id} className="isl-title" data-reveal>
      {lines[0]}
      <span>{lines[1]}</span>
    </Tag>
  )
}

function Hero() {
  const { t } = useLang()
  const h = t.home.hero
  return (
    <section className="isl-hero" aria-labelledby="hero-title">
      <div className="isl-wrap">
        <p className="isl-pill"><i aria-hidden="true" />{h.pill}</p>
        <h1 id="hero-title" className="isl-hero__title">
          {h.line1}
          <span>{h.line2}</span>
        </h1>
        <p className="isl-hero__sub">{h.sub}</p>
        <div className="isl-hero__ctas">
          <a className="isl-btn isl-btn--light" href="#contact">{h.primary} <ArrowRight size={18} aria-hidden="true" /></a>
          <a className="isl-btn isl-btn--outline-dark" href="#solution">{h.secondary}</a>
        </div>
        <HeroDiagram />
      </div>
    </section>
  )
}

function Trusted() {
  const { t } = useLang()
  const tr = t.home.trusted
  return (
    <section className="isl-trusted" aria-label={tr.label}>
      <div className="isl-wrap">
        <p className="isl-mono">{tr.label}</p>
        <ul>
          {tr.names.map((n, i) => <li key={n} data-reveal style={{ '--i': i }}>{n}</li>)}
        </ul>
      </div>
    </section>
  )
}

function Measures() {
  const { t } = useLang()
  const m = t.home.measures
  return (
    <section id="solution" className="isl-section" aria-labelledby="measures-title">
      <div className="isl-wrap">
        <div className="isl-head">
          <div>
            <p className="isl-mono">{m.kicker}</p>
            <Title id="measures-title" lines={m.title} />
          </div>
          <p className="isl-head__side">{m.side}</p>
        </div>
        <div className="isl-params">
          <ul className="isl-params__grid">
            {m.items.map((it, i) => (
              <li key={it.name} data-reveal style={{ '--i': i }}>
                <span className="isl-icon"><Icon name={MEASURE_ICONS[i]} /></span>
                <span className="isl-params__n">{String(i + 1).padStart(2, '0')}</span>
                <strong>{it.name}</strong>
                <p>{it.text}</p>
              </li>
            ))}
          </ul>
          <aside className="isl-panel" aria-labelledby="levels-title" data-reveal>
            <p className="isl-mono">{m.panel.kicker}</p>
            <Title id="levels-title" level={3} lines={m.panel.title} />
            <ol className="isl-levels">
              {m.panel.levels.map((l, i) => (
                <li key={l.name} className={`is-${LEVELS[i]}`}>
                  <strong>{l.name}</strong>
                  <span>{l.text}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </div>
    </section>
  )
}

function Sectors() {
  const { t } = useLang()
  const s = t.home.sectors
  return (
    <section id="sectors" className="isl-section isl-section--dark" aria-labelledby="sectors-title">
      <div className="isl-wrap">
        <div className="isl-head">
          <div>
            <p className="isl-mono">{s.kicker}</p>
            <Title id="sectors-title" lines={s.title} />
          </div>
          <p className="isl-head__side">{s.side}</p>
        </div>
        <ul className="isl-sectors">
          {s.items.map((it, i) => (
            <li key={it.name} data-reveal style={{ '--i': i % 3 }}>
              <span className="isl-icon"><Icon name={SECTOR_ICONS[i]} /></span>
              <div>
                <strong>{it.name}</strong>
                <p>{it.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

// Source credit: a link when the exact URL is known, plain text otherwise.
function Source({ src }) {
  if (!src.url) return <span className="isl-source">{src.label}</span>
  return (
    <a className="isl-source" href={src.url} target="_blank" rel="noopener noreferrer">
      {src.label}
    </a>
  )
}

function Why() {
  const { t } = useLang()
  const w = t.home.why
  return (
    <section className="isl-section isl-section--tint" aria-labelledby="why-title">
      <div className="isl-wrap">
        <p className="isl-mono">{w.kicker}</p>
        <Title id="why-title" lines={w.title} />
        <div className="isl-shots">
          {w.photos.map((ph) => (
            <figure key={ph.src} className="isl-shot" data-reveal>
              <img src={ph.src} alt={ph.caption} loading="lazy" />
              <figcaption>
                <span className="isl-shot__year">{ph.year}</span>
                <span>{ph.caption}</span>
                <small>{ph.credit}</small>
              </figcaption>
            </figure>
          ))}
        </div>
        <ul className="isl-stats">
          {w.stats.map((st) => (
            <li key={st.value} data-reveal>
              <strong>{st.value}</strong>
              <p>{st.label}</p>
              <small>{st.note} · <Source src={st.source} /></small>
            </li>
          ))}
        </ul>
        <ol className="isl-incidents">
          {w.cases.map((c, i) => (
            <li key={c.year + c.place} data-reveal style={{ '--i': i % 3 }}>
              <span className="isl-incidents__year">{c.year}</span>
              <div>
                <span className="isl-mono">{c.place}</span>
                <h3>{c.title}</h3>
                <p>{c.effect}</p>
              </div>
              <div className="isl-incidents__meta">
                {c.signal && (
                  <p className="isl-incidents__signal">
                    <span className="isl-mono">{w.signalLabel}</span>
                    {c.signal}
                  </p>
                )}
                <Source src={c.source} />
              </div>
            </li>
          ))}
        </ol>
        <div className="isl-norm" data-reveal>
          <p className="isl-norm__label">{w.norm.label}</p>
          <ul>
            {w.norm.groups.map((g, i) => <li key={g} data-reveal style={{ '--i': i + 1 }}>{g}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const { t, lang } = useLang()
  const p = t.home.projects
  const featured = CASES.filter((c) => c.photo)
  const rest = CASES.filter((c) => !c.photo)
  return (
    <section id="projects" className="isl-section" aria-labelledby="projects-title">
      <div className="isl-wrap">
        <div className="isl-head">
          <div>
            <p className="isl-mono">{p.kicker}</p>
            <Title id="projects-title" lines={p.title} />
          </div>
          <p className="isl-head__side">{p.note}</p>
        </div>
        <div className="isl-featured">
          {featured.map((c) => (
            <figure key={c.en.name} className="isl-shot-reveal" data-reveal>
              <img src={c.photo} alt={c[lang].name} loading="lazy" />
              <figcaption>
                <strong>{c[lang].name}</strong>
                <span>{c[lang].city}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <ul className="isl-objects">
          {rest.map((c, i) => (
            <li key={c.en.name} data-reveal style={{ '--i': i % 3 }}>
              <strong>{c[lang].name}</strong>
              <span>{c[lang].city || c[lang].sector}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Documents() {
  const { t, lang } = useLang()
  const d = t.home.documents
  const scans = LICENSES.flatMap((l) =>
    (l.scans || []).map((sc) => ({
      src: `/assets/docs/${sc.file}.jpg`,
      thumb: `/assets/docs/${sc.file}-thumb.jpg`,
      title: l[lang].doc,
      sub: sc[lang],
    }))
  )
  const unscanned = LICENSES.filter((l) => !l.scans)
  return (
    <section id="documents" className="isl-section isl-section--tint" aria-labelledby="documents-title">
      <div className="isl-wrap">
        <div className="isl-head">
          <div>
            <p className="isl-mono">{d.kicker}</p>
            <Title id="documents-title" lines={d.title} />
          </div>
          <ol className="isl-chain">
            {d.chain.map((c) => (
              <li key={c.name}>
                <span className="isl-mono">{c.role}</span>
                <strong>{c.name}</strong>
              </li>
            ))}
          </ol>
        </div>
        <CertGallery items={scans} labels={d.gallery} />
        <ul className="isl-docs-more">
          {unscanned.map((l) => (
            <li key={l.en.ref}>
              <strong>{l[lang].doc}</strong>
              <span className="isl-docs__ref">{l[lang].ref}</span>
            </li>
          ))}
        </ul>
        <a className="isl-btn isl-btn--ghost" href="#contact">{d.request}</a>
      </div>
    </section>
  )
}

function Process() {
  const { t } = useLang()
  const p = t.home.process
  return (
    <section className="isl-section" aria-labelledby="process-title">
      <div className="isl-wrap">
        <p className="isl-mono">{p.kicker}</p>
        <Title id="process-title" lines={p.title} />
        <ol className="isl-steps">
          {p.steps.map((s, i) => (
            <li key={s.name} data-reveal style={{ '--i': i }}>
              <span className="isl-mono">{String(i + 1).padStart(2, '0')}</span>
              <strong>{s.name}</strong>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function About() {
  const { t } = useLang()
  const a = t.home.about
  return (
    <section id="about" className="isl-section isl-section--dark" aria-labelledby="about-title">
      <div className="isl-wrap isl-about">
        <div>
          <Title id="about-title" lines={a.title} />
          <p className="isl-about__text">{a.text}</p>
          <Link className="isl-link" to="/bezopasnost">{a.link} <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <dl className="isl-facts">
          {a.facts.map((f, i) => (
            <div key={f.label} data-reveal style={{ '--i': i }}>
              <dt className="isl-mono">{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function HomeBody() {
  const { t } = useLang()
  useDocumentSeo({
    title: t.home.seo.title,
    description: t.home.seo.description,
    canonicalUrl: 'https://isl.kz/',
  })
  return (
    <>
      <Hero />
      <Trusted />
      <Measures />
      <Sectors />
      <Why />
      <Projects />
      <Documents />
      <Process />
      <About />
    </>
  )
}

export default function Home() {
  return (
    <SitePage>
      <HomeBody />
    </SitePage>
  )
}
