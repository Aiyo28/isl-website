export default function HeroMedia({ className, style }) {
  return (
    <img
      src="/assets/hero-animation.gif"
      alt="ISL Technology Animation"
      className={className}
      style={style}
      onError={(e) => {
        e.target.style.display = 'none'
        const fallback = document.createElement('div')
        fallback.textContent = 'ISL Technology'
        fallback.style.cssText =
          'display:flex;align-items:center;justify-content:center;width:100%;height:100%;min-height:280px;background:linear-gradient(135deg,#1A2B4A 0%,#1A9FD4 100%);color:#fff;font-size:1.25rem;font-weight:600;border-radius:12px;letter-spacing:0.04em;'
        e.target.parentNode.insertBefore(fallback, e.target)
      }}
    />
  )
}
