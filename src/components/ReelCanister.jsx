// Upright yellow film cartridge the strip pulls out of (month view).
// Rims sit at the very ends so they poke out above/below the black strip.
export default function ReelCanister({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 90 194" aria-hidden="true" focusable="false">
      {/* knob on top */}
      <rect x="30" y="0" width="30" height="14" rx="4" fill="#2A2522" />
      <ellipse cx="45" cy="3" rx="11" ry="3" fill="#4a423d" />
      {/* body */}
      <rect x="10" y="20" width="70" height="162" rx="6" fill="#E8A83A" stroke="#2A2522" strokeWidth="4" />
      {/* shine + shade */}
      <rect x="18" y="30" width="9" height="142" rx="4" fill="#fff" opacity=".35" />
      <rect x="60" y="24" width="16" height="154" fill="#000" opacity=".12" />
      {/* sketchy pencil strokes */}
      <g stroke="#2A2522" strokeWidth="1.4" strokeLinecap="round" opacity=".28">
        <line x1="34" y1="36" x2="33" y2="168" />
        <line x1="42" y1="42" x2="43" y2="162" />
        <line x1="50" y1="34" x2="49" y2="170" />
        <line x1="66" y1="40" x2="67" y2="164" />
      </g>
      {/* top + bottom rims */}
      <rect x="4" y="10" width="82" height="16" rx="7" fill="#2A2522" />
      <rect x="4" y="176" width="82" height="16" rx="7" fill="#2A2522" />
    </svg>
  )
}