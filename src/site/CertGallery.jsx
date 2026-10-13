import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

// Document scans as a horizontal carousel (scroll-snap, prev/next buttons) and
// a lightbox on click. The lightbox is a native <dialog>: Escape, focus
// containment and focus return come from the browser; ←/→ switch pages.
// `items`: [{ src, thumb, title, sub }], `labels`: t.home.documents.gallery.
export default function CertGallery({ items, labels }) {
  const trackRef = useRef(null)
  const dialogRef = useRef(null)
  const [index, setIndex] = useState(0)

  const scrollBy = (dir) => {
    const track = trackRef.current
    const smooth = window.matchMedia('(prefers-reduced-motion: no-preference)').matches
    track.scrollBy({ left: dir * track.clientWidth * 0.8, behavior: smooth ? 'smooth' : 'auto' })
  }

  const open = (i) => {
    setIndex(i)
    dialogRef.current.showModal()
    dialogRef.current.querySelector('.isl-lightbox__close').focus()
  }
  const step = (dir) => setIndex((i) => (i + dir + items.length) % items.length)
  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }
  // click on the backdrop (the dialog element itself) closes it
  const onDialogClick = (e) => {
    if (e.target === dialogRef.current) dialogRef.current.close()
  }

  if (!items.length) return null
  const current = items[index]

  return (
    <div className="isl-gallery">
      <div className="isl-gallery__nav">
        <button type="button" className="isl-round" onClick={() => scrollBy(-1)} aria-label={labels.prev}><ChevronLeft size={20} aria-hidden="true" /></button>
        <button type="button" className="isl-round" onClick={() => scrollBy(1)} aria-label={labels.next}><ChevronRight size={20} aria-hidden="true" /></button>
      </div>

      <ul className="isl-gallery__track" ref={trackRef}>
        {items.map((it, i) => (
          <li key={it.src} data-reveal style={{ '--i': i }}>
            <button type="button" className="isl-cert" onClick={() => open(i)} aria-label={`${labels.open}: ${it.title}, ${it.sub}`}>
              <span className="isl-cert__paper">
                <img src={it.thumb} alt="" loading="lazy" width="480" height="679" />
              </span>
              <strong>{it.title}</strong>
              <span className="isl-cert__sub">{it.sub}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog ref={dialogRef} className="isl-lightbox" onKeyDown={onKeyDown} onClick={onDialogClick} aria-label={current.title}>
        <figure>
          <img key={current.src} src={current.src} alt={`${current.title}, ${current.sub}`} />
          <figcaption>
            <span>
              <strong>{current.title}</strong> · {current.sub}
            </span>
            <span className="isl-mono">{index + 1} / {items.length}</span>
          </figcaption>
        </figure>
        <button type="button" className="isl-round isl-lightbox__prev" onClick={() => step(-1)} aria-label={labels.prev}><ChevronLeft size={22} aria-hidden="true" /></button>
        <button type="button" className="isl-round isl-lightbox__next" onClick={() => step(1)} aria-label={labels.next}><ChevronRight size={22} aria-hidden="true" /></button>
        <button type="button" className="isl-round isl-lightbox__close" onClick={() => dialogRef.current.close()} aria-label={labels.close}><X size={20} aria-hidden="true" /></button>
      </dialog>
    </div>
  )
}
