// Illustrated living room. `wall` sets the painted wall colour.
// `cover` makes it fill its box (cropping the sides) instead of keeping its own height.
export default function RoomArt({ wall = "#f2b632", label = "Living room painted in a Brikon shade", cover = false }: { wall?: string; label?: string; cover?: boolean }) {
  return (
    <svg
      viewBox="0 0 640 440"
      role="img"
      aria-label={label}
      preserveAspectRatio={cover ? "xMidYMid slice" : undefined}
      style={{ display: "block", width: "100%", height: cover ? "100%" : "auto" }}
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd0f5" />
          <stop offset="1" stopColor="#e6f5fd" />
        </linearGradient>
        <linearGradient id="shade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity=".18" />
          <stop offset=".55" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".16" />
        </linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c08a58" />
          <stop offset="1" stopColor="#9c6a3e" />
        </linearGradient>
      </defs>

      {/* wall */}
      <rect width="640" height="330" fill={wall} style={{ transition: "fill .4s" }} />
      <rect width="640" height="330" fill="url(#shade)" />

      {/* window */}
      <rect x="52" y="52" width="164" height="190" rx="6" fill="#fff" />
      <rect x="62" y="62" width="144" height="170" fill="url(#sky)" />
      <circle cx="170" cy="100" r="18" fill="#ffd451" />
      <path d="M62 200 Q110 160 150 190 T206 180 V232 H62Z" fill="#7cbf73" />
      <path d="M62 214 Q120 190 206 210 V232 H62Z" fill="#5a9e57" />
      <rect x="131" y="62" width="6" height="170" fill="#fff" />
      <rect x="62" y="144" width="144" height="6" fill="#fff" />
      <path d="M40 40 H90 Q78 140 92 252 H40Z" fill="#1f4f86" />
      <path d="M228 40 H182 Q192 140 178 252 H228Z" fill="#1f4f86" />
      <path d="M40 40 H90 Q84 90 86 140 L40 140Z" fill="#fff" opacity=".12" />
      <rect x="30" y="32" width="208" height="10" rx="5" fill="#5a3e30" />

      {/* frame */}
      <rect x="380" y="78" width="150" height="104" rx="4" fill="#5a3e30" />
      <rect x="390" y="88" width="130" height="84" fill="#fdf6ec" />
      <circle cx="430" cy="124" r="22" fill="#f39a1d" />
      <path d="M390 172 Q440 120 470 150 T520 135 V172Z" fill="#1f7a80" />
      <rect x="388" y="186" width="134" height="6" rx="3" fill="#000" opacity=".12" />

      {/* floor */}
      <rect y="330" width="640" height="110" fill="url(#floor)" />
      {[360, 395, 430].map((y) => (
        <line key={y} x1="0" x2="640" y1={y} y2={y} stroke="#8a5a32" strokeWidth="1.5" opacity=".5" />
      ))}
      <rect y="322" width="640" height="10" fill="#f4efe6" />

      {/* rug + shadow */}
      <ellipse cx="455" cy="392" rx="190" ry="30" fill="#2d3466" opacity=".9" />
      <ellipse cx="455" cy="392" rx="160" ry="22" fill="none" stroke="#f2c4c4" strokeWidth="3" opacity=".7" />
      <ellipse cx="455" cy="342" rx="160" ry="12" fill="#000" opacity=".18" />

      {/* sofa */}
      <rect x="318" y="222" width="274" height="74" rx="22" fill="#0f5c63" />
      <rect x="318" y="222" width="274" height="20" rx="10" fill="#fff" opacity=".1" />
      <rect x="306" y="262" width="298" height="58" rx="16" fill="#137079" />
      <rect x="296" y="248" width="38" height="84" rx="16" fill="#0d545a" />
      <rect x="576" y="248" width="38" height="84" rx="16" fill="#0d545a" />
      <rect x="334" y="270" width="118" height="22" rx="10" fill="#1a838c" />
      <rect x="458" y="270" width="118" height="22" rx="10" fill="#1a838c" />
      <rect x="350" y="234" width="56" height="44" rx="12" fill="#d6e8f7" transform="rotate(-8 378 256)" />
      <rect x="504" y="234" width="56" height="44" rx="12" fill="#e58a9a" transform="rotate(7 532 256)" />
      <rect x="312" y="330" width="10" height="16" fill="#3b2a22" />
      <rect x="588" y="330" width="10" height="16" fill="#3b2a22" />

      {/* plant */}
      <ellipse cx="262" cy="350" rx="34" ry="7" fill="#000" opacity=".18" />
      <path d="M262 290 C228 250 226 210 240 186 C252 220 258 250 262 290Z" fill="#3d6b4a" />
      <path d="M262 290 C292 246 300 214 290 186 C276 222 266 254 262 290Z" fill="#5c8a3c" />
      <path d="M262 292 C230 270 214 248 210 226 C236 238 254 262 262 292Z" fill="#5c8a3c" />
      <path d="M262 292 C294 274 312 256 318 236 C290 244 272 266 262 292Z" fill="#3d6b4a" />
      <path d="M236 290 H288 L280 348 H244Z" fill="#c8603f" />
      <path d="M262 290 H288 L280 348 H262Z" fill="#000" opacity=".12" />

      {/* paint tin + roller */}
      <ellipse cx="140" cy="396" rx="46" ry="8" fill="#000" opacity=".2" />
      <rect x="100" y="334" width="80" height="62" rx="6" fill="#e9e4dc" />
      <rect x="140" y="334" width="40" height="62" rx="0" fill="#000" opacity=".07" />
      <rect x="100" y="350" width="80" height="28" fill="#1f4f86" />
      <text x="140" y="369" textAnchor="middle" fontSize="12" fontWeight="800" fill="#fff" style={{ fontFamily: "var(--font-instrument), sans-serif" }}>BRIKON</text>
      <ellipse cx="140" cy="334" rx="40" ry="8" fill={wall} stroke="#c9c2b8" strokeWidth="3" />
      <rect x="182" y="372" width="56" height="20" rx="10" fill={wall} stroke="#00000030" />
      <path d="M210 372 V352 H252 V318" fill="none" stroke="#555" strokeWidth="4" strokeLinejoin="round" />
      <rect x="246" y="300" width="12" height="22" rx="4" fill="#1d1416" />
    </svg>
  );
}
