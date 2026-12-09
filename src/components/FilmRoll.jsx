import Canister from './Canister'

export default function FilmRoll({ month, active, onClick }) {
  return (
    <button
      type="button"
      className={`roll ${active ? 'is-active' : ''}`}
      onClick={onClick}
      aria-label={`Open ${month.name}`}
    >
      <Canister label={month.short} />
    </button>
  )
}