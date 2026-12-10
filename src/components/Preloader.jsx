import { useEffect, useState } from 'react'
import filmImg from '../assets/preloader-film.png'

const MIN_MS = 2600 // always show the animation at least this long

// Sparkles are drawn in code, separate from the film picture,
// so they can twinkle on their own while the film wiggles.
const SPARKS = [
  { top: '6%', left: '2%', size: 46, delay: 0 },
  { top: '26%', right: '4%', size: 26, delay: 0.4 },
  { bottom: '4%', right: '10%', size: 48, delay: 0.8 },
  { top: '42%', left: '4%', size: 12, delay: 1.2 },
]

function Sparkle({ size, delay, ...pos }) {
  return (
    <svg
      className="sparkle"
      style={{ ...pos, width: size, height: size, animationDelay: `${delay}s` }}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M12 0C13 8 16 11 24 12C16 13 13 16 12 24C11 16 8 13 0 12C8 11 11 8 12 0Z" fill="#D4503F" />
    </svg>
  )
}

// little red "motion" dashes at the bottom left
function Dashes() {
  return (
    <svg className="pre-dashes" viewBox="0 0 30 26" aria-hidden="true">
      <g stroke="#D4503F" strokeWidth="2.6" strokeLinecap="round">
        <line x1="3" y1="4" x2="13" y2="6" />
        <line x1="6" y1="12" x2="15" y2="16" />
        <line x1="12" y1="20" x2="18" y2="25" />
      </g>
    </svg>
  )
}

export default function Preloader({ urls = [] }) {
  const [dots, setDots] = useState(0)
  const [assetsReady, setAssetsReady] = useState(false)
  const [minPassed, setMinPassed] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)

  // preload every photo
  useEffect(() => {
    let alive = true
    Promise.all(
      urls.map(
        (u) =>
          new Promise((res) => {
            const img = new Image()
            img.onload = img.onerror = res
            img.src = u
          })
      )
    ).then(() => alive && setAssetsReady(true))
    return () => {
      alive = false
    }
  }, [urls])

  useEffect(() => {
    const t = setTimeout(() => setMinPassed(true), MIN_MS)
    return () => clearTimeout(t)
  }, [])

  // dots light up one by one
  useEffect(() => {
    const id = setInterval(() => setDots((d) => Math.min(d + 1, 3)), 650)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (dots === 3 && assetsReady && minPassed) {
      const t = setTimeout(() => setLeaving(true), 350)
      return () => clearTimeout(t)
    }
  }, [dots, assetsReady, minPassed])

  // curtain finished -> remove from DOM
  useEffect(() => {
    if (!leaving) return
    const t = setTimeout(() => setGone(true), 1000)
    return () => clearTimeout(t)
  }, [leaving])

  if (gone) return null

  return (
    <div className={`preloader ${leaving ? 'leaving' : ''}`} role="status" aria-label="Loading">
      <div className="pre-stage">
        <img src={filmImg} alt="" className="pre-roll" draggable="false" />
        {SPARKS.map((s, i) => (
          <Sparkle key={i} {...s} />
        ))}
        <Dashes />
      </div>
      <div className="pre-dots" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span key={i} className={i < dots ? 'on' : ''} />
        ))}
      </div>
    </div>
  )
}