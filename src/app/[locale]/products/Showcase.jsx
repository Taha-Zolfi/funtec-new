'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, ArrowUpLeft, ArrowUpRight } from 'lucide-react'
import { labels } from './copy'
import s from './products.module.css'

const scenes = [
  ['لیزر-تگ', 'tag', '/laser-tag-profit-hero.webp', 'lasertag-vest', 'lasertag-phaser', '#2468ff'],
  [
    'بسکتبال-شهربازی',
    'basket',
    '/basketball-arcade-hero.webp',
    'group-basketball',
    'group-trophy',
    '#ff5922',
  ],
  ['خانه-کودک', 'kids', '/kids-club-softplay.webp', 'kids-crane', 'kids-balls', '#cc4096'],
  ['لیزر-ماز', 'maze', '/laser-maze-detail.webp', 'lasermaze-prism', 'lasermaze-cube', '#00cb9c'],
]
const art = (id) => '/images/landing/' + id + '.webp'

export default function Showcase({ locale, links }) {
  const slides = useMemo(() => scenes.filter(([slug]) => links[slug]), [links])
  const root = useRef(null)
  const [index, setIndex] = useState(0)
  const [target, select] = useState(0)
  const touch = useRef(null)
  const t = labels[locale]
  const rtl = locale !== 'en'
  const Arrow = rtl ? ArrowUpLeft : ArrowUpRight
  const Prev = rtl ? ChevronRight : ChevronLeft
  const Next = rtl ? ChevronLeft : ChevronRight
  function move(by) {
    select((i) => (i + by + slides.length) % slides.length)
  }
  useEffect(() => {
    const node = root.current
    if (!node || !('IntersectionObserver' in window)) return
    let visible = true
    const update = () => node.toggleAttribute('data-idle', document.hidden || !visible)
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(node)
    document.addEventListener('visibilitychange', update)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
    }
  }, [slides])
  useEffect(() => {
    if (target === index) return
    let active = true
    const [, , bg, main, prop] = slides[target]
    const images = [bg, art(main), art(prop)].map((url) => {
      const img = new Image()
      img.src = url
      return img.decode?.()
    })
    function commit() {
      if (active) setIndex(target)
    }
    const fallback = setTimeout(commit, 3500)
    Promise.allSettled(images).then(() => {
      clearTimeout(fallback)
      commit()
    })
    return () => {
      active = false
      clearTimeout(fallback)
    }
  }, [target, index, slides])
  if (!slides.length) return null
  const [slug, theme, bg, main, prop, glow] = slides[index]
  return (
    <div
      ref={root}
      className={s.showcase}
      role="group"
      aria-label={t.gallery}
      style={{ '--glow': glow }}
      data-theme={theme}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault()
          move((e.key === 'ArrowLeft') === rtl ? 1 : -1)
        }
      }}
      onTouchStart={(e) => {
        touch.current = e.touches.length === 1 ? e.touches[0] : null
      }}
      onTouchEnd={(e) => {
        const start = touch.current
        touch.current = null
        if (!start) return
        const dx = e.changedTouches[0].clientX - start.clientX
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - start.clientY) * 1.5)
          move(Math.sign(dx) * (rtl ? 1 : -1))
      }}
    >
      <div className={s.scenery} key={theme} aria-hidden="true">
        <img className={s.arena} alt="" src={bg} fetchPriority="high" />
        <div className={s.orbit} />
        <div className={s.halo} />
        <img className={s.lead} alt="" src={art(main)} fetchPriority="high" draggable="false" />
        <img className={s.prop} alt="" src={art(prop)} fetchPriority="high" draggable="false" />
        <span className={s.spark} />
        <span className={s.spark} />
      </div>
      <div className={s.switcher}>
        {slides.length > 1 && (
          <button type="button" aria-label={t.prev} onClick={() => move(-1)}>
            <Prev size={20} />
          </button>
        )}
        <a href={links[slug].href} aria-live="polite">
          {links[slug].name}
          <Arrow size={17} />
        </a>
        {slides.length > 1 && (
          <button type="button" aria-label={t.next} onClick={() => move(1)}>
            <Next size={20} />
          </button>
        )}
      </div>
    </div>
  )
}
