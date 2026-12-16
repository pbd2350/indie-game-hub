/**
 * Site mascot: a friendly gamepad-shaped character drawn in SVG.
 * Purely presentational (server-safe, no client JS needed).
 */
export function Mascot({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 112"
      className={className}
      role="img"
      aria-label="マスコット"
    >
      {/* antenna with star */}
      <line x1="60" y1="18" x2="60" y2="30" stroke="#4f46e5" strokeWidth="4" strokeLinecap="round" />
      <path
        d="M60 2l3.2 6.8 7.5.8-5.6 5 1.7 7.3L60 18.4l-6.8 3.5 1.7-7.3-5.6-5 7.5-.8z"
        fill="#fbbf24"
        stroke="#d97706"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* arms */}
      <ellipse cx="10" cy="62" rx="9" ry="6" fill="#4f46e5" transform="rotate(-25 10 62)" />
      <ellipse cx="110" cy="62" rx="9" ry="6" fill="#4f46e5" transform="rotate(25 110 62)" />
      {/* body (gamepad) */}
      <rect x="22" y="26" width="76" height="58" rx="24" fill="#6366f1" />
      <rect x="30" y="34" width="60" height="42" rx="16" fill="#818cf8" />
      {/* d-pad */}
      <g fill="#e0e7ff">
        <rect x="36" y="50" width="16" height="5" rx="2.5" />
        <rect x="41.5" y="44.5" width="5" height="16" rx="2.5" />
      </g>
      {/* buttons */}
      <circle cx="76" cy="48" r="4" fill="#f472b6" />
      <circle cx="84" cy="56" r="4" fill="#fbbf24" />
      <circle cx="68" cy="56" r="4" fill="#34d399" />
      <circle cx="76" cy="64" r="4" fill="#e0e7ff" />
      {/* face */}
      <circle cx="52" cy="66" r="4" fill="#1e1b4b" />
      <circle cx="68" cy="66" r="4" fill="#1e1b4b" />
      <path d="M54 73q6 5 12 0" fill="none" stroke="#1e1b4b" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="46" cy="71" rx="5" ry="3" fill="#f9a8d4" opacity="0.85" />
      <ellipse cx="74" cy="71" rx="5" ry="3" fill="#f9a8d4" opacity="0.85" />
      {/* feet */}
      <ellipse cx="42" cy="88" rx="10" ry="5" fill="#f472b6" />
      <ellipse cx="78" cy="88" rx="10" ry="5" fill="#f472b6" />
    </svg>
  );
}
