'use client'

import { useEffect } from 'react'
import s from './landing.module.css'

// View-timeline animations derive their progress from scroll position. Far
// outside the viewport their compositing layers can be released without
// restarting the effect, even when scrolling back up the page.
export default function ViewportEffects() {
  useEffect(() => {
    const root = document.getElementById('main')
    if (!('IntersectionObserver' in window)) {
      root.classList.add(s.venueReady)
      return
    }
    const sections = root.querySelectorAll('section[id]')
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          target.toggleAttribute('data-distant', !isIntersecting)
          // Both sections use the same venue photograph. Keep it loaded on return visits.
          if (isIntersecting && (target.id === 'about' || target.id === 'guide')) root.classList.add(s.venueReady)
        }
      },
      { rootMargin: '850px 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => {
      observer.disconnect()
      root.classList.remove(s.venueReady)
      sections.forEach((section) => section.removeAttribute('data-distant'))
    }
  }, [])
  return null
}
