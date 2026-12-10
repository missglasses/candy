import canisterImg from '../assets/canister-month.png'

export default function FilmRoll({ month, active, onClick }) {
  return (
    <button
      type="button"
      className={`roll ${active ? 'is-active' : ''}`}
      onClick={onClick}
      aria-label={`Open ${month.name}`}
    >
      <span className="roll-can">
        <img src={canisterImg} alt="" draggable="false" />
        <span className="roll-label">{month.short}</span>
      </span>
    </button>
  )
}