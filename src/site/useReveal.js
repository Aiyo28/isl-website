import { useEffect } from 'react'

// One-time entrance for [data-reveal] elements: adds `is-in` when each one
// scrolls into view. A MutationObserver picks up elements that mount later —
// a language switch re-keys list items and React replaces their nodes, which
// would otherwise stay invisible. The motion itself lives in site.css and only
// runs under prefers-reduced-motion: no-preference.
export function useReveal(rootRef) {
  useEffect(() => {
    const root = rootRef.current
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('is-in')
          io.unobserve(entry.target)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    const watch = () => root.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => io.observe(el))
    watch()
    const mo = new MutationObserver(watch)
    mo.observe(root, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [rootRef])
}
