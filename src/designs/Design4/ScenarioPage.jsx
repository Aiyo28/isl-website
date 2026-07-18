import { useState, useCallback } from 'react'
import { useParams, Link } from 'react-router-dom'
import { LangProvider, useLang } from '../../shared/useLang'
import { useDocumentSeo } from '../../shared/useDocumentSeo'
import { getScenarioBySlug } from '../../seo/scenarios'
import { Navbar, Contact, Footer } from './index'
import './scenario.css'

const CANONICAL_ORIGIN = 'https://isl.kz'

// Thin content-driven page: all copy lives in src/seo/scenarios.js. This
// component only lays it out against the current design's tokens/classes —
// re-skinning to a different design variant means rewriting this file, not
// the content.
function ScenarioBody({ scenario }) {
  const { lang, t } = useLang()
  const copy = scenario[lang]
  const isRu = lang === 'ru'

  useDocumentSeo({
    title: copy.title,
    description: copy.metaDescription,
    canonicalUrl: `${CANONICAL_ORIGIN}/resheniya/${scenario.slug}`,
  })

  const services = scenario.serviceKeys.map((key) => t.services[key]).filter(Boolean)
  const industryNames = scenario.industryNames[lang] || []
  const industries = t.industries.items.filter((item) => industryNames.includes(item.name))
  const caseStudy = scenario.caseStudyIndex != null ? t.caseStudies.items[scenario.caseStudyIndex] : null

  const scrollToContact = useCallback(() => {
    const el = document.getElementById('d4-contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <div className="d4-scenario">
      <nav className="d4-scenario__breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li>
            <Link to="/">{isRu ? 'Главная' : 'Home'}</Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>{t.nav.services}</li>
          <li aria-hidden="true">/</li>
          <li aria-current="page">{copy.breadcrumb}</li>
        </ol>
      </nav>

      <section className="d4-scenario__hero" aria-label={copy.h1}>
        <p className="d4-section-label">// ISL</p>
        <h1 className="d4-scenario__h1">{copy.h1}</h1>
        <p className="d4-scenario__intro">{copy.intro}</p>
        <div className="d4-scenario__hero-ctas">
          <button className="d4-btn d4-btn--primary" onClick={scrollToContact} type="button">
            {t.hero.cta2}
          </button>
        </div>
      </section>

      {services.length > 0 && (
        <section className="d4-scenario__section" aria-label={t.services.title}>
          <p className="d4-section-label">// {t.services.title}</p>
          <div className="d4-scenario__service-list">
            {services.map((svc) => (
              <article className="d4-scenario__service" key={svc.name}>
                <h2 className="d4-service-card__title">{svc.name}</h2>
                <p className="d4-service-card__desc">{svc.desc}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {industries.length > 0 && (
        <section className="d4-scenario__section" aria-label={t.industries.title}>
          <p className="d4-section-label">// {t.industries.title}</p>
          <ul className="d4-scenario__industry-list" role="list">
            {industries.map((item) => (
              <li className="d4-scenario__industry" key={item.name}>
                <span className="d4-industries__item-name">{item.name}</span>
                <p className="d4-industries__item-desc">{item.desc}</p>
                <div className="d4-industries__item-tags">
                  {item.tags.map((tag) => (
                    <span className="d4-industries__tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {caseStudy && (
        <section className="d4-scenario__section" aria-label={t.caseStudies.title}>
          <p className="d4-section-label">// {t.caseStudies.title}</p>
          <article className="d4-scenario__case">
            <div className="d4-case-card__meta">
              <span className="d4-case-card__client">{caseStudy.client}</span>
              <span className="d4-case-card__metric">{caseStudy.metric}</span>
            </div>
            <h2 className="d4-case-card__title">{caseStudy.title}</h2>
            <p className="d4-case-card__desc">{caseStudy.desc}</p>
          </article>
        </section>
      )}

      <section className="d4-scenario__section" aria-label="FAQ">
        <p className="d4-section-label">FAQ</p>
        <dl className="d4-scenario__faq">
          {copy.faq.map((item) => (
            <div className="d4-scenario__faq-item" key={item.q}>
              <dt>{item.q}</dt>
              <dd>{item.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="d4-scenario__kk" lang="kk" aria-label={scenario.kk.heading}>
        <p className="d4-scenario__kk-heading">{scenario.kk.heading}</p>
        <p className="d4-scenario__kk-terms">{scenario.kk.terms.join(' · ')}</p>
      </section>
    </div>
  )
}

export default function ScenarioPage() {
  const { slug } = useParams()
  const [theme, setTheme] = useState('dark')
  const toggleTheme = useCallback(() => {
    setTheme((th) => (th === 'dark' ? 'light' : 'dark'))
  }, [])

  const scenario = getScenarioBySlug(slug)

  return (
    <LangProvider>
      <div className={`design4${theme === 'light' ? ' d4-light' : ''}`}>
        <Navbar theme={theme} toggleTheme={toggleTheme} />
        <main id="main-content">
          {scenario ? (
            <ScenarioBody scenario={scenario} />
          ) : (
            <div className="d4-scenario">
              <section className="d4-scenario__hero">
                <h1 className="d4-scenario__h1">404</h1>
                <p className="d4-scenario__intro">
                  <Link to="/">Back to ISL home</Link>
                </p>
              </section>
            </div>
          )}
          <Contact />
        </main>
        <Footer />
      </div>
    </LangProvider>
  )
}
