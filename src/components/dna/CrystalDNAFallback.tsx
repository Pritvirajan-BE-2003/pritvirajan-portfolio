export function CrystalDNAFallback() {
  const rungs = [0, 1, 2, 3, 4, 5, 6, 7]

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-charcoal-950"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(207, 58, 73, 0.14) 0%, rgba(20, 20, 26, 0.35) 48%, rgba(9, 9, 11, 0.98) 88%)',
        }}
      />

      <svg
        viewBox="0 0 360 420"
        className="relative z-10 h-[88%] w-auto max-w-[92%]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="obsidianStrand" x1="80" y1="360" x2="280" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1c1d24" />
            <stop offset="50%" stopColor="#2e303a" />
            <stop offset="100%" stopColor="#14141a" />
          </linearGradient>
        </defs>

        {/* Diagonal bottom-left to top-right orientation (~38deg) */}
        <g transform="rotate(38 180 210)">
          {rungs.map((i) => {
            const y = 48 + i * 46
            const phase = i * 0.72
            const offset = Math.cos(phase) * 58
            const x1 = 180 - offset
            const x2 = 180 + offset
            return (
              <g key={i}>
                <line
                  x1={x1}
                  y1={y}
                  x2={x2}
                  y2={y}
                  stroke="#cf3a49"
                  strokeWidth="2.5"
                  strokeOpacity="0.78"
                />
                <polygon
                  points={`180,${y - 6} 188,${y} 180,${y + 6} 172,${y}`}
                  fill="#1b1c23"
                  stroke="#f3efe6"
                  strokeOpacity="0.55"
                  strokeWidth="1"
                />
                <circle cx={x1} cy={y} r="4.5" fill="#343640" stroke="#cf3a49" strokeWidth="1" />
                <circle cx={x2} cy={y} r="4.5" fill="#343640" stroke="#cf3a49" strokeWidth="1" />
              </g>
            )
          })}

          <path
            d="M122,28 C122,95 238,135 238,210 C238,285 122,325 122,392"
            stroke="url(#obsidianStrand)"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M238,28 C238,95 122,135 122,210 C122,285 238,325 238,392"
            stroke="#cf3a49"
            strokeWidth="3.5"
            strokeOpacity="0.72"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  )
}
