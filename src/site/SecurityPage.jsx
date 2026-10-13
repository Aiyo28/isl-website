import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useLang } from '../shared/useLang'
import { useDocumentSeo } from '../shared/useDocumentSeo'
import { SCENARIOS } from '../seo/scenarios'
import { SitePage } from './Layout'

// /bezopasnost — the security & video analytics line, kept as ISL's second
// direction. Links out to the five /resheniya/* SEO pages.
const SECURITY_SERVICES = ['vision', 'faceRecognition', 'defense', 'droneInspection', 'consulting']

function SecurityBody() {
  const { t, lang } = useLang()
  const s = t.security
  useDocumentSeo({
    title: s.seo.title,
    description: s.seo.description,
    canonicalUrl: 'https://isl.kz/bezopasnost',
  })

  return (
    <>
      <section className="isl-page-hero" aria-labelledby="sec-title">
        <div className="isl-wrap isl-page-hero__grid">
          <div>
            <nav className="isl-crumbs" aria-label={t.nav.breadcrumb}>
              <Link to="/">{t.nav.home}</Link> / <span aria-current="page">{s.kicker}</span>
            </nav>
            <h1 id="sec-title" className="isl-h1 isl-h1--page">{s.title}</h1>
            <p className="isl-lead isl-lead--lg">{s.intro}</p>
          </div>
          <img className="isl-page-hero__img" src="/assets/cctv.jpeg" alt="" />
        </div>
      </section>

      <section className="isl-section" aria-labelledby="sec-services">
        <div className="isl-wrap">
          <h2 id="sec-services" className="isl-title">{s.servicesTitle}</h2>
          <dl className="isl-measures">
            {SECURITY_SERVICES.map((key) => (
              <div key={key} data-reveal>
                <dt>{t.services[key].name}</dt>
                <dd>{t.services[key].desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="isl-section isl-section--tint" aria-labelledby="sec-cases">
        <div className="isl-wrap">
          <h2 id="sec-cases" className="isl-title">{s.casesTitle}</h2>
          <ul className="isl-cases">
            {t.caseStudies.items.map((c) => (
              <li key={c.client} data-reveal>
                <span className="isl-tag">{c.client}</span>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <strong>{c.metric}</strong>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="isl-section" aria-labelledby="sec-scenarios">
        <div className="isl-wrap">
          <h2 id="sec-scenarios" className="isl-title">{s.scenariosTitle}</h2>
          <ul className="isl-linklist">
            {SCENARIOS.map((sc) => (
              <li key={sc.slug}>
                <Link to={`/resheniya/${sc.slug}`}>{sc[lang].h1} <ArrowRight size={18} aria-hidden="true" /></Link>
              </li>
            ))}
          </ul>
          <Link className="isl-link" to="/"><ArrowLeft size={16} aria-hidden="true" /> {s.back}</Link>
        </div>
      </section>
    </>
  )
}

export default function SecurityPage() {
  return (
    <SitePage>
      <SecurityBody />
    </SitePage>
  )
}
