export default function HeroArt() {
  return (
    <svg viewBox="0 0 420 340" role="img" aria-label="A stack of books" className="heroart">
      <circle cx="215" cy="175" r="150" fill="#fff" opacity=".1" />
      <circle cx="215" cy="175" r="105" fill="#fff" opacity=".1" />
      <g>
        <rect x="58" y="238" width="290" height="46" rx="9" fill="#f59e0b" />
        <rect x="74" y="238" width="10" height="46" fill="#b45309" opacity=".45" />
        <rect x="100" y="256" width="150" height="7" rx="3.5" fill="#fff" opacity=".7" />
        <rect x="80" y="188" width="256" height="46" rx="9" fill="#22c55e" />
        <rect x="96" y="188" width="10" height="46" fill="#166534" opacity=".45" />
        <rect x="122" y="206" width="120" height="7" rx="3.5" fill="#fff" opacity=".75" />
        <rect x="66" y="138" width="272" height="46" rx="9" fill="#ffffff" />
        <rect x="82" y="138" width="10" height="46" fill="#1d4ed8" opacity=".35" />
        <rect x="108" y="156" width="140" height="7" rx="3.5" fill="#1d4ed8" opacity=".6" />
        <g transform="rotate(-10 205 100)">
          <rect x="150" y="44" width="110" height="88" rx="9" fill="#1d4ed8" stroke="#fff" strokeWidth="3" />
          <rect x="164" y="60" width="62" height="8" rx="4" fill="#fff" />
          <rect x="164" y="78" width="82" height="6" rx="3" fill="#fff" opacity=".6" />
          <rect x="164" y="92" width="70" height="6" rx="3" fill="#fff" opacity=".6" />
          <rect x="164" y="106" width="48" height="6" rx="3" fill="#fff" opacity=".6" />
        </g>
      </g>
      <g transform="translate(310 62)">
        <rect width="82" height="38" rx="19" fill="#fff" />
        <text x="41" y="25" textAnchor="middle" fontSize="16" fontWeight="800" fill="#15803d" fontFamily="system-ui,sans-serif">PDF ✓</text>
      </g>
      <g transform="translate(26 112)">
        <rect width="76" height="38" rx="19" fill="#fbbf24" />
        <text x="38" y="25" textAnchor="middle" fontSize="16" fontWeight="800" fill="#1b1300" fontFamily="system-ui,sans-serif">FREE</text>
      </g>
    </svg>
  );
}
