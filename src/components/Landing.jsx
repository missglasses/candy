import { useRef, useState } from 'react'
import FilmRoll from './FilmRoll'
import useDragScroll from '../hooks/useDragScroll'

// little video-game style key icon (L / R)
function KeyCap({ children }) {
  return <span className="keycap" aria-hidden="true">{children}</span>
}

function Ticks({ flip }) {
  return (
    <svg className={`ticks ${flip ? 'flip' : ''}`} viewBox="0 0 28 30" aria-hidden="true">
      <g stroke="#E8A83A" strokeWidth="3" strokeLinecap="round">
        <line x1="4" y1="6" x2="14" y2="10" />
        <line x1="2" y1="20" x2="12" y2="18" />
      </g>
    </svg>
  )
}

export default function Landing({ months, onOpen }) {
  const trackRef = useRef(null)
  const [index, setIndex] = useState(0)
  const { dragged } = useDragScroll(trackRef)

  const handleScroll = () => {
    const el = trackRef.current
    const mid = el.scrollLeft + el.clientWidth / 2
    let best = 0
    let bestDist = Infinity
    ;[...el.children].forEach((c, i) => {
      const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid)
      if (d < bestDist) {
        bestDist = d
        best = i
      }
    })
    setIndex(best)
  }

  const goTo = (i) =>
    trackRef.current.children[i]?.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest',
    })

  return (
    <section className="landing">
      <header className="hero">
        <h1>
          <Ticks />
          PAO
          <Ticks flip />
        </h1>
        <p className="tagline">A roll for every month</p>
        <span className="heart">♥</span>
      </header>

      <div className="tracks" ref={trackRef} onScroll={handleScroll}>
        {months.map((m, i) => (
          <div className="slot" key={m.id}>
            <FilmRoll
              month={m}
              active={i === index}
              onClick={() => (dragged.current ? null : onOpen(m.id))}
            />
          </div>
        ))}
      </div>

      {/* how-to hint: phones see swipe/tap, computers see drag/click */}
      <p className="hint">
        <span className="hint-touch">
          Swipe the roll <span className="keys"><KeyCap>L</KeyCap><KeyCap>R</KeyCap></span> to browse · Tap a roll to view photos
        </span>
        <span className="hint-mouse">
          Drag the roll <span className="keys"><KeyCap>L</KeyCap><KeyCap>R</KeyCap></span> to browse · Click a roll to view photos
        </span>
      </p>

      <div className="dots" role="tablist" aria-label="Months">
        {months.map((m, i) => (
          <button
            key={m.id}
            role="tab"
            aria-selected={i === index}
            aria-label={m.name}
            className={`dot ${i === index ? 'on' : ''}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>
    </section>
  )
}