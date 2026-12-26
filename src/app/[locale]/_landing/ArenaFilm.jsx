'use client'

import { useEffect, useRef } from 'react'

export default function ArenaFilm({ title }) {
  const player = useRef(null)
  useEffect(() => {
    const video = player.current
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let manuallyPaused = false
    let visible = false
    function sync() {
      if (!visible || document.hidden || reduced.matches) {
        if (!video.paused) video.pause()
      } else if (video.paused && !manuallyPaused && !navigator.connection?.saveData) {
        video.play().catch(() => {}) // The controls remain available if autoplay is blocked.
      }
    }
    function paused() {
      if (visible && !document.hidden && !reduced.matches) manuallyPaused = true
    }
    function resumed() {
      manuallyPaused = false
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.intersectionRatio >= 0.3
        sync()
      },
      { threshold: [0, 0.3] },
    )
    observer.observe(video)
    video.addEventListener('pause', paused)
    video.addEventListener('play', resumed)
    document.addEventListener('visibilitychange', sync)
    reduced.addEventListener('change', sync)
    return () => {
      observer.disconnect()
      video.removeEventListener('pause', paused)
      video.removeEventListener('play', resumed)
      document.removeEventListener('visibilitychange', sync)
      reduced.removeEventListener('change', sync)
    }
  }, [])

  return (
    <video
      ref={player}
      src="/lazertagvid.mp4"
      poster="/laser-tag-mega-arena.webp"
      aria-label={title}
      width="1280"
      height="720"
      playsInline
      muted
      controls
      loop
      preload="none"
    />
  )
}
