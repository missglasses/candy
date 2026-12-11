import { useState } from 'react'
import Preloader from './components/Preloader'
import Landing from './components/Landing'
import MonthView from './components/MonthView'
import { MONTHS, allImageUrls } from './data/months'

function Credit() {
  return (
    <a className="credit" href="https://github.com/missglasses" target="_blank" rel="noopener noreferrer">
      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
      </svg>
      <span>
        made with <span className="credit-heart">♥</span> by <strong>Cindy Leps</strong>
      </span>
    </a>
  )
}

export default function App() {
  const [activeId, setActiveId] = useState(null)
  const month = MONTHS.find((m) => m.id === activeId)

  return (
    <>
      <Preloader urls={allImageUrls} />
      <main className="app">
        {month ? (
          <MonthView month={month} onBack={() => setActiveId(null)} />
        ) : (
          <Landing months={MONTHS} onOpen={setActiveId} />
        )}
      </main>
      <Credit />
    </>
  )
}