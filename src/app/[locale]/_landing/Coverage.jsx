'use client'

import { useState, useRef, useEffect } from 'react'
import { MapPin } from 'lucide-react'
import { iran } from './iran'
import g from './guide.module.css'

// Approximate city centres in the same order as the translated labels. Sari represents Mazandaran.
const points = [
  [51.39, 35.69],
  [59.606, 36.3],
  [51.68, 32.65],
  [53.98, 26.54],
  [53.06, 36.56],
  [48.67, 31.32],
  [46.29, 38.08],
  [52.53, 29.59],
].map(([lon, lat]) => [Math.round((lon - 43) * 21), Math.round((41 - lat) * 25)])
const [hubX, hubY] = points[0]

export default function Coverage({ cities, location }) {
  const map = useRef(null)
  useEffect(() => {
    const node = map.current
    let near = false
    function sync() {
      node.toggleAttribute('data-idle', !near || document.hidden)
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting
        sync()
      },
      { rootMargin: '180px 0px' },
    )
    observer.observe(node)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])
  const [active, select] = useState(0)
  const [cx, cy] = points[active]
  return (
    <div className={g.coverage}>
      <div>
        <h3>{location.title}</h3>
        <p>{location.desc}</p>
        <div className={g.cities}>
          {cities.map((city, index) => (
            <button type="button" key={city} aria-pressed={index === active} onClick={() => select(index)}>
              <MapPin size={16} />
              {city}
            </button>
          ))}
        </div>
      </div>
      <div ref={map} className={g.map} aria-hidden="true">
        <svg viewBox="0 0 450 425" direction="ltr">
          <defs>
            <pattern id="territory" width="6" height="6" patternUnits="userSpaceOnUse">
              <circle cx="3" cy="3" r="1.3" fill="#6996ff" opacity=".7" />
            </pattern>
            <linearGradient id="land" x2="0" y2="1">
              <stop stopColor="#2057df" stopOpacity=".56" />
              <stop offset="1" stopColor="#132966" stopOpacity=".24" />
            </linearGradient>
          </defs>
          <path d={iran} fill="url(#land)" stroke="#5887fe" strokeWidth="1.5" />
          <path d={iran} fill="url(#territory)" />
          {points.map(([x, y], i) => (
            <g key={i}>
              {i > 0 && (
                <path
                  d={`M${hubX} ${hubY} Q${(x + hubX) / 2 + 22} ${(y + hubY) / 2 - 55} ${x} ${y}`}
                  fill="none"
                  stroke={!active || i === active ? '#ffcc66' : '#abcaff'}
                  strokeWidth={i === active ? 2 : 1.3}
                  strokeDasharray="4 5"
                  className={g.route}
                />
              )}
              <circle
                cx={x}
                cy={y}
                r={i === 0 ? 6 : 4.5}
                fill={i === 0 || i === active ? '#ffc252' : 'white'}
                stroke="#132768"
                strokeWidth="2"
              />
            </g>
          ))}
          <circle key={active} cx={cx} cy={cy} r="12" stroke="#ffcb68" fill="#ffb43444" className={g.pulse} />
        </svg>
        <span style={{ left: cx / 4.5 + '%', top: cy / 4.25 + '%' }}>{cities[active]}</span>
      </div>
    </div>
  )
}
