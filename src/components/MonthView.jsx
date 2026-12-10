import { useEffect, useRef } from 'react'
import useDragScroll from '../hooks/useDragScroll'
import canisterImg from '../assets/canister-red.png'

export default function MonthView({ month, onBack }) {
  const scrollRef = useRef(null)
  useDragScroll(scrollRef)

  const nudge = (dir) => {
    const el = scrollRef.current
    el.scrollBy({ left: dir * el.clientWidth * 0.7, behavior: 'smooth' })
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight') nudge(1)
      if (e.key === 'ArrowLeft') nudge(-1)
      if (e.key === 'Escape') onBack()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onBack])

  // The number of frames follows the number of photos in the folder.
  // Empty folder? Show 3 blank frames so the strip never looks broken.
  const frames = month.photos.length ? month.photos : [null, null, null]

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
                  <img src={src} alt={`${month.name}, photo ${i + 1}`} draggable="false" loading="lazy" />
                ) : (
                  <div className="blank">Add photo</div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="arrows">
        <button onClick={() => nudge(-1)} aria-label="Scroll left">‹</button>
        <button onClick={() => nudge(1)} aria-label="Scroll right">›</button>
      </div>
    </section>
  )
}