import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Design2 from './designs/Design2'
import Design3 from './designs/Design3'
import Design4 from './designs/Design4'
import Design5 from './designs/Design5'
import Design6 from './designs/Design6'
import ScenarioPage from './designs/Design4/ScenarioPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Design4 />} />
        <Route path="/1" element={<Design2 />} />
        <Route path="/2" element={<Design3 />} />
        <Route path="/3" element={<Design4 />} />
        <Route path="/4" element={<Design5 />} />
        <Route path="/5" element={<Design6 />} />
        {/* Intent-driven SEO scenario pages — built once against the
            current default design (Design4). See src/seo/scenarios.js
            and docs/specs/SEO.md. */}
        <Route path="/resheniya/:slug" element={<ScenarioPage />} />
      </Routes>
    </BrowserRouter>
  )
}
