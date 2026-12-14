'use client'

import './GridShine.css'

/* ============================================================================
   GRID SHINE — light comets racing along the grid lines (home2)
   Each streak flashes across a major grid line once in a while: sudden
   flash, fast sweep, then dark again. Position is inline
   calc(N * var(--uni-major)), so every streak sits exactly on a grid line
   at every breakpoint. Rendering is deterministic — server and client
   produce identical markup, so hydration never mismatches.
   ============================================================================ */

// Deterministic PRNG — stable markup between server render and hydration.
function mulberry32(seed) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const MAX_ROW = 6  // horizontal lines: rows 1 to 6 cover typical section heights cleanly
const MAX_COL = 6  // vertical lines: columns 1 to 6 span standard section widths

const GridShine = ({ seed = 1, count = 6 }) => {
  const rand = mulberry32(seed)
  const used = new Set()
  const streaks = []

  for (let i = 0; i < count; i++) {
    const vertical = rand() < 0.45
    // Pick well-distributed grid tracks that are always in view
    const maxTrack = vertical ? MAX_COL : MAX_ROW
    const track = 1 + Math.floor(rand() * maxTrack)
    const key = `${vertical ? 'v' : 'h'}${track}`
    if (used.has(key)) continue // one streak per grid line
    used.add(key)

    const dir = rand() < 0.5 ? 'f' : 'b'
    const typeClass = vertical ? `grid-streak--v-${dir}` : `grid-streak--h-${dir}`
    const colorClass = rand() < 0.55 ? 'grid-streak--blue' : 'grid-streak--yellow'

    streaks.push(
      <span
        key={i}
        className={`grid-streak ${typeClass} ${colorClass}`}
        style={{
          '--gs-track': track,
          '--gs-cycle': `${(7 + rand() * 3.5).toFixed(1)}s`,   // slightly brisker: ~4s glide time across screen
          '--gs-delay': `${(-rand() * 10).toFixed(1)}s`,      // organic desynchronization
        }}
      />
    )
  }

  return (
    <div className="grid-shine" aria-hidden="true">
      {streaks}
    </div>
  )
}

export default GridShine
