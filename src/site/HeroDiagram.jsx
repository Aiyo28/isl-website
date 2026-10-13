import { useEffect, useRef, useState } from 'react'
import { useLang } from '../shared/useLang'
import Icon from './Icon'

// Hero diagram, read left to right: sensors + loggers + server + control room
// = site under control. Underneath, a sample signal scrolls inside the normal
// band, with the warning and alarm thresholds above, and readings rise from
// it into the tiles. The looping parts run only while the hero is on screen
// (`is-live`) and never under prefers-reduced-motion.

const CHAIN_ICONS = ['sensor', 'logger', 'server', 'screen']

const W = 1200
const H = 200
const WARN_Y = 70
const ALERT_Y = 34
const BASE_Y = 140

// Sample reading, periodic over W (integer harmonics) so two copies side by
// side scroll seamlessly. Stays well below WARN_Y.
function signalPath() {
  const pts = []
  for (let x = 0; x <= W * 2; x += 10) {
    const a = (2 * Math.PI * x) / W
    const y = BASE_Y + Math.sin(a * 8) * 9 + Math.sin(a * 23) * 3.5 + Math.sin(a * 3) * 6
    pts.push(`${x},${y.toFixed(1)}`)
  }
  return `M${pts.join(' L')}`
}
const SIGNAL = signalPath()

// x of the node under each of the five tiles (chain + result), as % of width
const NODE_X = [0.1, 0.3, 0.5, 0.7, 0.9]

function useOnScreen(ref) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setOn(entry.isIntersecting))
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [ref])
  return on
}

export default function HeroDiagram() {
  const { t } = useLang()
  const h = t.home.hero
  const ref = useRef(null)
  const live = useOnScreen(ref)
  const items = [...h.chain.map((c, i) => ({ ...c, icon: CHAIN_ICONS[i] })), { ...h.result, icon: 'shield', result: true }]

  return (
    <figure ref={ref} className={`isl-eq${live ? ' is-live' : ''}`} aria-label={[...h.chain.map((c) => c.name), h.result.name].join(' → ')}>
      <ol className="isl-eq__row">
        {items.map((it, i) => (
          <li key={it.name} className={it.result ? 'is-result' : undefined} style={{ '--i': i }}>
            <span className="isl-eq__op" aria-hidden="true">{i === 0 ? '' : it.result ? '=' : '+'}</span>
            <span className="isl-eq__tile"><Icon name={it.icon} size={30} /></span>
            <strong>{it.name}</strong>
            <span className="isl-eq__hint">{it.hint}</span>
          </li>
        ))}
      </ol>

      <div className="isl-eq__chart" aria-hidden="true">
        <svg className="isl-eq__signal" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none">
          <rect x="0" y={WARN_Y} width={W} height={H - WARN_Y} className="isl-eq__band" />
          <line x1="0" x2={W} y1={WARN_Y} y2={WARN_Y} className="isl-eq__th is-warn" />
          <line x1="0" x2={W} y1={ALERT_Y} y2={ALERT_Y} className="isl-eq__th is-alert" />
          <g className="isl-eq__wave">
            <path d={SIGNAL} pathLength="1" className="isl-eq__line" />
          </g>
          {NODE_X.map((f) => (
            <line key={f} x1={f * W} x2={f * W} y1="0" y2={BASE_Y - 22} className="isl-eq__drop" />
          ))}
        </svg>
        {NODE_X.map((f, i) => (
          <span key={f} className="isl-eq__flow" style={{ left: `${f * 100}%`, '--d': `${i * 0.7}s` }} />
        ))}
      </div>
      <ul className="isl-eq__legend" aria-hidden="true">
        <li className="is-alert">{h.signal.alert}</li>
        <li className="is-warn">{h.signal.warn}</li>
        <li className="is-ok">{h.signal.ok}</li>
      </ul>
    </figure>
  )
}
