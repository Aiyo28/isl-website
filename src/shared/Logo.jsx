export default function Logo({ className, style }) {
  return (
    <img
      src="/assets/logo.png"
      alt="ISL — Intellect Solutions Laboratory"
      className={className}
      style={style}
      onError={(e) => {
        e.target.style.display = 'none'
        const fallback = document.createElement('span')
        fallback.textContent = 'ISL'
        fallback.style.cssText =
          'font-weight:800;font-size:1.5rem;color:#1A9FD4;letter-spacing:0.05em;'
        e.target.parentNode.insertBefore(fallback, e.target)
      }}
    />
  )
}
