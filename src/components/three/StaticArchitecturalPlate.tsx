export function StaticArchitecturalPlate() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-charcoal-900/60"
    >
      {/* Subtle atmospheric radial depth */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 54% 46%, rgba(178, 34, 50, 0.16) 0%, rgba(18, 18, 22, 0.4) 48%, rgba(11, 11, 13, 0.92) 88%)',
        }}
      />

      {/* Architectural SVG twin of the folded monolith */}
      <svg
        viewBox="0 0 360 400"
        className="relative z-10 h-[82%] w-auto max-w-[88%] drop-shadow-[0_24px_42px_rgba(0,0,0,0.8)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="obsidianCore" x1="120" y1="36" x2="250" y2="352" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#262630" />
            <stop offset="48%" stopColor="#131319" />
            <stop offset="100%" stopColor="#09090c" />
          </linearGradient>
          <linearGradient id="obsidianWingLeft" x1="78" y1="88" x2="165" y2="310" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1d1d24" />
            <stop offset="100%" stopColor="#0a0a0d" />
          </linearGradient>
          <linearGradient id="obsidianWingRight" x1="205" y1="68" x2="282" y2="320" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#202028" />
            <stop offset="100%" stopColor="#0b0b0f" />
          </linearGradient>
          <linearGradient id="crimsonSpine" x1="180" y1="68" x2="180" y2="322" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#cf3a49" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#cf3a49" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#9e1b28" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Outer orbital datum ring */}
        <ellipse
          cx="180"
          cy="204"
          rx="126"
          ry="44"
          transform="rotate(-14 180 204)"
          stroke="rgba(243,239,230,0.16)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />

        {/* Back/left folded architectural wing */}
        <polygon
          points="96,112 152,82 152,306 102,282"
          fill="url(#obsidianWingLeft)"
          stroke="#c93443"
          strokeOpacity="0.45"
          strokeWidth="1"
        />

        {/* Right folded architectural wing */}
        <polygon
          points="204,72 264,104 256,294 204,318"
          fill="url(#obsidianWingRight)"
          stroke="#c93443"
          strokeOpacity="0.55"
          strokeWidth="1"
        />

        {/* Core sculpted monolith */}
        <polygon
          points="146,56 196,38 220,70 220,178 206,192 220,206 220,334 176,356 142,330 142,164 154,150 142,136"
          fill="url(#obsidianCore)"
          stroke="#cf3a49"
          strokeOpacity="0.78"
          strokeWidth="1.2"
        />

        {/* Facet ridge highlight */}
        <polyline
          points="196,38 184,186 176,356"
          stroke="rgba(243,239,230,0.24)"
          strokeWidth="1"
        />

        {/* Crimson emissive spine seam */}
        <line
          x1="182"
          y1="72"
          x2="180"
          y2="322"
          stroke="url(#crimsonSpine)"
          strokeWidth="2.2"
        />

        {/* Architectural shadow plinth */}
        <ellipse
          cx="180"
          cy="372"
          rx="74"
          ry="8"
          fill="rgba(0,0,0,0.55)"
        />
      </svg>
    </div>
  )
}
