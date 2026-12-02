/**
 * Cảnh nông trại sữa vẽ bằng SVG: trời xanh, mây, nắng, đồi cỏ, hàng cây, bò sữa.
 * Dùng cho banner trang chủ, mục "Về PG Food" và chân trang.
 */
function Cow({ x, y, s = 1, flip = false }: { x: number; y: number; s?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <ellipse cx="0" cy="0" rx="26" ry="14" fill="#fff" stroke="#2b2b2b" strokeWidth="1.6" />
      <path d="M-14 -8 q 6 -6 12 0 q 2 8 -8 9 q -8 0 -4 -9 Z" fill="#2b2b2b" />
      <path d="M8 2 q 6 -8 12 -2 q 0 8 -8 8 Z" fill="#2b2b2b" />
      <rect x="-20" y="9" width="5" height="14" rx="2" fill="#fff" stroke="#2b2b2b" strokeWidth="1.4" />
      <rect x="-8" y="10" width="5" height="13" rx="2" fill="#fff" stroke="#2b2b2b" strokeWidth="1.4" />
      <rect x="8" y="10" width="5" height="13" rx="2" fill="#fff" stroke="#2b2b2b" strokeWidth="1.4" />
      <rect x="17" y="9" width="5" height="14" rx="2" fill="#fff" stroke="#2b2b2b" strokeWidth="1.4" />
      <ellipse cx="31" cy="-6" rx="10" ry="8" fill="#fff" stroke="#2b2b2b" strokeWidth="1.6" />
      <ellipse cx="38" cy="-3" rx="5" ry="4" fill="#f6b6c6" />
      <path d="M26 -13 l -3 -6 M34 -13 l 2 -6" stroke="#2b2b2b" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="30" cy="-8" r="1.4" fill="#2b2b2b" />
      <path d="M-26 -2 q -8 4 -6 12" stroke="#2b2b2b" strokeWidth="1.4" fill="none" />
    </g>
  );
}

export function SkyScene({ cows = true, className = "" }: { cows?: boolean; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 700" preserveAspectRatio="xMidYMax slice" className={className}>
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5fb8f0" />
          <stop offset="0.55" stopColor="#bfe5fb" />
          <stop offset="1" stopColor="#eef8ff" />
        </linearGradient>
        <radialGradient id="sun" cx="0.86" cy="0.1" r="0.45">
          <stop offset="0" stopColor="#fff7d1" stopOpacity="0.95" />
          <stop offset="0.35" stopColor="#ffe99a" stopOpacity="0.45" />
          <stop offset="1" stopColor="#ffe99a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hillBack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fcf7c" />
          <stop offset="1" stopColor="#6db85d" />
        </linearGradient>
        <linearGradient id="hillFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9be07f" />
          <stop offset="1" stopColor="#58b144" />
        </linearGradient>
      </defs>
      <rect width="1440" height="700" fill="url(#sky)" />
      <rect width="1440" height="700" fill="url(#sun)" />
      <g className="cloud-drift" fill="#fff" opacity="0.9">
        <g transform="translate(160 110)"><ellipse rx="70" ry="22" /><ellipse cx="-40" cy="8" rx="44" ry="18" /><ellipse cx="44" cy="6" rx="50" ry="20" /><ellipse cx="0" cy="-14" rx="40" ry="22" /></g>
        <g transform="translate(980 70) scale(.8)"><ellipse rx="70" ry="22" /><ellipse cx="-40" cy="8" rx="44" ry="18" /><ellipse cx="44" cy="6" rx="50" ry="20" /><ellipse cx="0" cy="-14" rx="40" ry="22" /></g>
        <g transform="translate(620 170) scale(.6)" opacity="0.8"><ellipse rx="70" ry="22" /><ellipse cx="-40" cy="8" rx="44" ry="18" /><ellipse cx="44" cy="6" rx="50" ry="20" /></g>
      </g>
      {/* núi xa */}
      <path d="M0 470 L 180 390 L 300 430 L 470 360 L 640 430 L 820 370 L 1000 420 L 1180 360 L 1440 430 V700 H0Z" fill="#9cc4d8" opacity="0.55" />
      {/* đồi sau + hàng cây */}
      <path d="M0 500 C 240 450 420 470 640 490 S 1100 450 1440 480 V700 H0Z" fill="url(#hillBack)" />
      <g fill="#3f9a45" opacity="0.85">
        {[60, 110, 150, 520, 560, 610, 1180, 1230, 1290, 1330].map((x, i) => (
          <ellipse key={i} cx={x} cy={488 - (i % 3) * 4} rx={22 + (i % 2) * 8} ry={16 + (i % 3) * 3} />
        ))}
      </g>
      {/* đồi trước */}
      <path d="M0 560 C 300 520 560 540 820 565 S 1260 540 1440 555 V700 H0Z" fill="url(#hillFront)" />
      <path d="M0 610 C 360 590 700 600 1000 615 S 1340 600 1440 605 V700 H0Z" fill="#4ea83c" opacity="0.6" />
      {cows && (
        <g>
          <Cow x={210} y={578} s={0.9} />
          <Cow x={330} y={600} s={1.1} flip />
          <Cow x={1110} y={585} s={1} flip />
          <Cow x={1250} y={612} s={1.25} />
        </g>
      )}
    </svg>
  );
}

/** Đường cong ngăn giữa các mục (giống viền sữa) */
export function Curve({ position = "bottom", color = "#ffffff", className = "" }: { position?: "top" | "bottom"; color?: string; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 80" preserveAspectRatio="none" className={`pointer-events-none absolute inset-x-0 h-10 w-full md:h-16 ${position === "bottom" ? "bottom-[-1px]" : "top-[-1px] rotate-180"} ${className}`}>
      <path d="M0 80 L0 30 Q 720 110 1440 30 L1440 80 Z" fill={color} />
    </svg>
  );
}
