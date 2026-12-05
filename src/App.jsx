import { useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { LangProvider } from './shared/useLang'
import Home from './site/Home'
import SecurityPage from './site/SecurityPage'
import ScenarioPage from './site/ScenarioPage'

// New route → start at the top; hash links (/#documents) scroll themselves.
function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <LangProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bezopasnost" element={<SecurityPage />} />
          {/* Intent-driven SEO pages for the security line — content in
              src/seo/scenarios.js, see ~/Documents/Developer/knowledge-os/Specs/isl-website/SEO.md. */}
          <Route path="/resheniya/:slug" element={<ScenarioPage />} />
          {/* Old design-showcase routes (/1–/5) and anything unknown → home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </LangProvider>
  )
}
