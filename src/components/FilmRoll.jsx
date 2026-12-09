import Canister from './Canister'

export default function FilmRoll({ month, active, onClick }) {
  return (
    <button
      type="button"
      className={`roll ${active ? 'is-active' : ''}`}
      onClick={onClick}
      aria-label={`Open ${month.name}, month ${month.number}`}
    >
      <Canister number={month.number} />
      <span className="roll-name">{month.name}</span>
    </button>
  )
}
