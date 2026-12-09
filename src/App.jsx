import { useState } from 'react'
import Preloader from './components/Preloader'
import Landing from './components/Landing'
import MonthView from './components/MonthView'
import { MONTHS, allImageUrls } from './data/months'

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
    </>
  )
}
