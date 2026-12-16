export function TesseractFallback() {
  const frames = [1, 0.78, 0.58, 0.4, 0.24]

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-charcoal-950"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(207, 58, 73, 0.14) 0%, rgba(16, 16, 22, 0.4) 50%, rgba(8, 8, 10, 0.98) 90%)',
        }}
      />

      <svg
        viewBox="0 0 360 360"
        className="relative z-10 h-[86%] w-auto max-w-[90%]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Nested perspective dimensional corridor frames */}
        {frames.map((scale, idx) => {
          const size = 260 * scale
          const offset = (360 - size) / 2
          return (
            <rect
              key={idx}
              x={offset}
              y={offset}
              width={size}
              height={size}
              stroke={idx % 2 === 0 ? '#f3efe6' : '#cf3a49'}
              strokeOpacity={0.22 + idx * 0.12}
              strokeWidth={idx === 0 ? 1.5 : 1}
            />
          )
        })}

        {/* Diagonal 4D hypercube projection struts */}
        <line x1="50" y1="50" x2="149" y2="149" stroke="#cf3a49" strokeOpacity="0.65" strokeWidth="1.2" />
        <line x1="310" y1="50" x2="211" y2="149" stroke="#cf3a49" strokeOpacity="0.65" strokeWidth="1.2" />
        <line x1="50" y1="310" x2="149" y2="211" stroke="#cf3a49" strokeOpacity="0.65" strokeWidth="1.2" />
        <line x1="310" y1="310" x2="211" y2="211" stroke="#cf3a49" strokeOpacity="0.65" strokeWidth="1.2" />

        {/* Central focus core */}
        <polygon
          points="180,158 202,180 180,202 158,180"
          fill="#1b1c23"
          stroke="#f3efe6"
          strokeWidth="1.4"
        />
      </svg>
    </div>
  )
}
