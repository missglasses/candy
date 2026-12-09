// Hand-drawn style film canister. variant: 'yellow' (landing) | 'ink' (preloader)
export default function Canister({ number, variant = 'yellow', className = '' }) {
  const body = variant === 'yellow' ? '#E8A83A' : '#F3EEE3'
  return (
    <svg className={className} viewBox="0 0 130 150" aria-hidden="true" focusable="false">
      {/* cap */}
      <rect x="42" y="6" width="38" height="20" rx="5" fill="#2A2522" />
      <ellipse cx="61" cy="8" rx="15" ry="5" fill="#4a423d" />
      {/* body */}
      <rect x="12" y="24" width="98" height="108" rx="12" fill={body} stroke="#2A2522" strokeWidth="4" />
      <rect x="8" y="22" width="106" height="16" rx="7" fill="#2A2522" />
      <rect x="8" y="118" width="106" height="16" rx="7" fill="#2A2522" />
      {/* label */}
      {number ? (
        <g>
          <rect x="28" y="50" width="66" height="54" rx="6" fill="#F3EEE3" stroke="#2A2522" strokeWidth="2" />
          <text x="61" y="70" textAnchor="middle" className="canister-text small">MONTH</text>
          <text x="61" y="96" textAnchor="middle" className="canister-text big">{number}</text>
        </g>
      ) : (
        <g stroke="#2A2522" strokeWidth="2" opacity=".55">
          <line x1="34" y1="54" x2="34" y2="108" />
          <line x1="42" y1="54" x2="42" y2="108" />
        </g>
      )}
      {/* peeking film strip */}
      {variant === 'ink' && (
        <path d="M110 52 q22 -8 16 18 l-10 44 q-6 6 -14 0z" fill="#2A2522" />
      )}
    </svg>
  )
}
