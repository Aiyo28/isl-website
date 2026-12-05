import { useEffect } from 'react'

const SELECTORS = {
  description: 'meta[name="description"]',
  canonical: 'link[rel="canonical"]',
  ogTitle: 'meta[property="og:title"]',
  ogDescription: 'meta[property="og:description"]',
  ogUrl: 'meta[property="og:url"]',
  twitterTitle: 'meta[name="twitter:title"]',
  twitterDescription: 'meta[name="twitter:description"]',
}

// Reads the current value of every tag we're about to touch, so it can be
// restored when the caller unmounts (e.g. leaving a scenario page for `/`).
function snapshot() {
  const out = {}
  for (const [key, selector] of Object.entries(SELECTORS)) {
    const el = document.querySelector(selector)
    out[key] = el ? (el.tagName === 'LINK' ? el.href : el.content) : null
  }
  out.title = document.title
  return out
}

function apply(values) {
  if (values.title != null) document.title = values.title
  for (const key of Object.keys(SELECTORS)) {
    if (values[key] == null) continue
    const el = document.querySelector(SELECTORS[key])
    if (!el) continue
    if (el.tagName === 'LINK') el.href = values[key]
    else el.content = values[key]
  }
}

/**
 * Updates <title>, meta description, canonical, and OG/Twitter tags for the
 * lifetime of the calling component, then restores whatever was there before.
 *
 * This is a client-side-only patch — see ~/Documents/Developer/knowledge-os/Specs/isl-website/SEO.md for the crawler caveat: a
 * bot that doesn't execute JS still sees the static tags baked into
 * index.html, not these per-route values.
 */
export function useDocumentSeo({ title, description, canonicalUrl, ogTitle, ogDescription }) {
  useEffect(() => {
    const original = snapshot()
    apply({
      title,
      description,
      canonical: canonicalUrl,
      ogTitle: ogTitle ?? title,
      ogDescription: ogDescription ?? description,
      ogUrl: canonicalUrl,
      twitterTitle: ogTitle ?? title,
      twitterDescription: ogDescription ?? description,
    })
    return () => apply(original)
  }, [title, description, canonicalUrl, ogTitle, ogDescription])
}
