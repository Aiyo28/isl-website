import { useParams, Link, Navigate } from 'react-router-dom'
import { useLang } from '../shared/useLang'
import { useDocumentSeo } from '../shared/useDocumentSeo'
import { getScenarioBySlug } from '../seo/scenarios'
import { SitePage } from './Layout'

// /resheniya/:slug — intent-driven SEO pages for the security line. All copy
// lives in src/seo/scenarios.js; services, industries and the case study are
// resolved by key/index against translations.js.
function ScenarioBody({ scenario }) {
  const { lang, t } = useLang()
  const copy = scenario[lang]

  useDocumentSeo({
    title: copy.title,
    description: copy.metaDescription,
    canonicalUrl: `https://isl.kz/resheniya/${scenario.slug}`,
  })

  const services = scenario.serviceKeys.map((key) => t.services[key]).filter(Boolean)
  const industryNames = scenario.industryNames[lang] || []
  const industries = t.industries.items.filter((item) => industryNames.includes(item.name))
  const caseStudy = scenario.caseStudyIndex != null ? t.caseStudies.items[scenario.caseStudyIndex] : null

  return (
    <>
      <section className="isl-page-hero" aria-labelledby="sc-title">
        <div className="isl-wrap isl-page-hero__grid">
          <div>
            <nav className="isl-crumbs" aria-label={t.nav.breadcrumb}>
              <Link to="/">{t.nav.home}</Link> / <Link to="/bezopasnost">{t.security.kicker}</Link> /{' '}
              <span aria-current="page">{copy.breadcrumb}</span>
            </nav>
            <h1 id="sc-title" className="isl-h1 isl-h1--page">{copy.h1}</h1>
            <p className="isl-lead isl-lead--lg">{copy.intro}</p>
            <a className="isl-btn isl-btn--primary" href="#contact">{t.nav.cta}</a>
          </div>
          <img className="isl-page-hero__img" src="/assets/cctv.jpeg" alt="" />
        </div>
      </section>

      <section className="isl-section" aria-label={t.services.title}>
        <div className="isl-wrap">
          <h2 className="isl-title">{t.services.title}</h2>
          <dl className="isl-measures">
            {services.map((svc) => (
              <div key={svc.name}>
                <dt>{svc.name}</dt>
                <dd>{svc.desc}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {(industries.length > 0 || caseStudy) && (
        <section className="isl-section isl-section--tint" aria-label={t.industries.title}>
          <div className="isl-wrap">
            {industries.length > 0 && (
              <>
                <h2 className="isl-title">{t.industries.title}</h2>
                <ul className="isl-cases">
                  {industries.map((item) => (
                    <li key={item.name}>
                      <h3>{item.name}</h3>
                      <p>{item.desc}</p>
                      <span className="isl-objects__meta">{item.tags.join(' · ')}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {caseStudy && (
              <ul className="isl-cases">
                <li>
                  <span className="isl-tag">{caseStudy.client}</span>
                  <h3>{caseStudy.title}</h3>
                  <p>{caseStudy.desc}</p>
                  <strong>{caseStudy.metric}</strong>
                </li>
              </ul>
            )}
          </div>
        </section>
      )}

      <section className="isl-section" aria-label={t.nav.faq}>
        <div className="isl-wrap">
          <h2 className="isl-title">{t.nav.faq}</h2>
          <dl className="isl-faq">
            {copy.faq.map((item) => (
              <div key={item.q}>
                <dt>{item.q}</dt>
                <dd>{item.a}</dd>
              </div>
            ))}
          </dl>
          <p className="isl-kk" lang="kk">
            <strong>{scenario.kk.heading}</strong> {scenario.kk.terms.join(' · ')}
          </p>
        </div>
      </section>
    </>
  )
}

// Unknown slug → home, same as the catch-all route (no soft-404 page).
export default function ScenarioPage() {
  const { slug } = useParams()
  const scenario = getScenarioBySlug(slug)
  if (!scenario) return <Navigate to="/" replace />
  return (
    <SitePage>
      <ScenarioBody scenario={scenario} />
    </SitePage>
  )
}
