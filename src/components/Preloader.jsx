import { useEffect, useState } from 'react'
import Canister from './Canister'

const MIN_MS = 2600 // always show the animation at least this long
const SPARKS = [
  { top: '4%', left: '6%', size: 44, delay: 0 },
  { top: '18%', right: '2%', size: 26, delay: 0.5 },
  { bottom: '8%', right: '8%', size: 52, delay: 0.9 },
  { bottom: '30%', left: '0%', size: 16, delay: 0.3 },
  { top: '-2%', right: '30%', size: 18, delay: 1.2 },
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
        {SPARKS.map((s, i) => (
          <Sparkle key={i} {...s} />
        ))}
        <Canister variant="ink" className="pre-roll" />
      </div>
      <div className="pre-dots" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span key={i} className={i < dots ? 'on' : ''} />
        ))}
      </div>
    </div>
  )
}
