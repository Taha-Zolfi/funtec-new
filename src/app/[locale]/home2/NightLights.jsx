// The light paths use the 1840 × 855 coordinates of the park photograph.
export default function NightLights() {
  return (
    <svg
      className="park-lights"
      aria-hidden="true"
      viewBox="0 0 1840 855"
      preserveAspectRatio="none"
      fill="none"
    >
      <defs>
        <radialGradient id="park-mist">
          <stop stopColor="#458aff" stopOpacity=".55" />
          <stop offset="1" stopColor="#1649fa" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="park-flare">
          <stop stopColor="white" />
          <stop offset=".12" stopColor="#fff8ca" stopOpacity=".92" />
          <stop offset="1" stopColor="#ffac2b" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse className="mist" fill="url(#park-mist)" cx="530" cy="742" rx="530" ry="170" />
      {[0, 1, 2].map((group) => (
        <g key={group} className="stars" style={{ animationDelay: -group * 1.4 + 's' }}>
          {Array.from({ length: 12 }, (_, n) => {
            const i = 3 * n + group
            return (
              <circle
                key={i}
                cx={175 + ((i * 379) % 1520)}
                cy={105 + ((i * i * 89) % 418)}
                r={i % 4 === 0 ? 1.8 : 1}
                fill="#bbdcff"
              />
            )
          })}
        </g>
      ))}
      <g className="wheel-flare">
        <circle fill="url(#park-flare)" cx="1810" cy="470" r="94" />
        {[
          [1460, 452],
          [1575, 296],
          [1685, 219],
          [1772, 184],
          [1441, 632],
          [1521, 416],
          [1623, 704],
        ].map(([x, y], i) => (
          <circle
            key={x}
            cx={x}
            cy={y}
            r="26"
            fill="url(#park-flare)"
            style={{ animationDelay: -i * 0.61 + 's' }}
          />
        ))}
      </g>
      <g className="spark-run" strokeLinecap="round">
        <path
          pathLength="1"
          stroke="#ffedb8"
          strokeWidth="4"
          d="M1454 853C1388 637 1454 408 1605 274Q1715 172 1845 156"
        />
        <path
          pathLength="1"
          stroke="#bcefff"
          strokeWidth="4"
          d="M-10 425C180 435 254 286 367 308C469 332 417 708 524 708C578 663 611 684 681 761"
        />
      </g>
    </svg>
  )
}
