import { useEffect, useRef, useState } from 'react'
import useDragScroll from '../hooks/useDragScroll'
import canisterImg from '../assets/canister-red.png'

// same L / R key icon as the month-picker hint
function KeyCap({ children }) {
  return <span className="keycap" aria-hidden="true">{children}</span>
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  )
}

export default function MonthView({ month, onBack }) {
  const scrollRef = useRef(null)
  const { dragged } = useDragScroll(scrollRef)
  const [open, setOpen] = useState(null) // index of the photo shown in the pop-up
  const [scrollable, setScrollable] = useState(false) // more photos than fit on screen?

  const photos = month.photos
  // The number of frames follows the number of photos in the folder.
  // Empty folder? Show 3 blank frames so the strip never looks broken.
  const frames = photos.length ? photos : [null, null, null]

  const nudge = (dir) => {
    const el = scrollRef.current
    el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: 'smooth' })
  }

  // Only show arrows + "drag" hint when the photos don't all fit.
  // (Usually that's more than 3 photos; on a small phone it can be fewer.)
  useEffect(() => {
    const el = scrollRef.current
    const check = () => setScrollable(el.scrollWidth > el.clientWidth + 4)
    check()
    const ro = new ResizeObserver(check)
    ro.observe(el)
    ro.observe(el.firstElementChild)
    return () => ro.disconnect()
  }, [photos])

  useEffect(() => {
    const onKey = (e) => {
      if (open !== null) {
        // pop-up is showing: Esc just closes it
        if (e.key === 'Escape') setOpen(null)
        return
      }
      if (e.key === 'ArrowRight') nudge(1)
      if (e.key === 'ArrowLeft') nudge(-1)
      if (e.key === 'Escape') onBack()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onBack, open])

  return (
    <section className="month">
      <button className="back" onClick={onBack} aria-label="Back to all rolls">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M19 12H5M11 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <header className="month-head">
        <h2>{month.name}</h2>
        <p className="tagline">
          <span className="tagline-line">Out of all the beautiful things I’ve captured,</span>
          <span className="tagline-line">you’ll always be my favorite subject.</span>
        </p>
        <span className="heart">♥</span>
      </header>

      <div className="reel">
        <img src={canisterImg} alt="" className="spool" draggable="false" />
        <div className="reel-scroll" ref={scrollRef}>
          <ul className="strip">
            {frames.map((src, i) => (
              <li className="frame" key={i}>
                {src ? (
                  <button
                    type="button"
                    className="frame-btn"
                    onClick={() => !dragged.current && setOpen(i)}
                    aria-label={`View ${month.name} photo ${i + 1}`}
                  >
                    <img src={src} alt="" draggable="false" loading="lazy" />
                  </button>
                ) : (
                  <div className="blank">Add photo</div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* how-to hint: phones see swipe/tap, computers see drag/click */}
      {photos.length > 0 && (
        <p className="hint month-hint">
          {scrollable ? (
            <>
              <span className="hint-touch">
                Swipe the roll <span className="keys"><KeyCap>L</KeyCap><KeyCap>R</KeyCap></span> for more · Tap a photo to view 
              </span>
              <span className="hint-mouse">
                Drag the roll <span className="keys"><KeyCap>L</KeyCap><KeyCap>R</KeyCap></span> for more · Click a photo to view 
              </span>
            </>
          ) : (
            <>
              <span className="hint-touch">Tap a photo to view </span>
              <span className="hint-mouse">Click a photo to view </span>
            </>
          )}
        </p>
      )}

      {scrollable && (
        <div className="arrows">
          <button onClick={() => nudge(-1)} aria-label="Scroll left">‹</button>
          <button onClick={() => nudge(1)} aria-label="Scroll right">›</button>
        </div>
      )}

      {/* photo pop-up */}
      {open !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${month.name} photo ${open + 1}`}
          onClick={() => setOpen(null)}
        >
          <figure className="lb-photo" onClick={(e) => e.stopPropagation()}>
            <img src={photos[open]} alt={`${month.name}, photo ${open + 1}`} />
            <button className="lb-close" onClick={() => setOpen(null)} aria-label="Close photo" autoFocus>
              <CloseIcon />
            </button>
          </figure>
        </div>
      )}
    </section>
  )
}