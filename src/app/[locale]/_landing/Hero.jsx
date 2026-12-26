'use client'

import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Pause, Play, LayoutGrid } from 'lucide-react'
import { getUrl } from '@/lib/utils'
import s from './hero.module.css'

// The order in each scene is the lead object, companion, foreground right and left.
const worlds = [
  ['general', 'ferris', 'carousel', 'bumper-car', 'tokens'],
  ['lasertag', 'phaser', 'vest', 'beacon', 'beam'],
  ['horror', 'mask', 'lantern', 'door'],
  ['lasermaze', 'prism', 'node', 'cube'],
  ['kids', 'crane', 'balls', 'slide', 'blocks'],
  ['group', 'basketball', 'buzzer', 'trophy'],
  ['investment', 'building', 'blueprint', 'chart', 'coins'],
]

// The HTML parser sees the artwork before React hydrates, especially on slow
// connections. Start decoding then, without blocking the text or the controls.
// This script is static and never interpolates page data.
const initialArtwork = `(() => {
  const group = document.currentScript.previousElementSibling
  const images = Array.from(group.querySelectorAll('img'))
  if (!images.length || !images[0].decode) return
  group.setAttribute('data-waiting', '')
  const show = () => group.removeAttribute('data-waiting')
  const timeout = setTimeout(show, 4000)
  Promise.allSettled(images.map(image => image.decode())).then(() => {
    clearTimeout(timeout)
    show()
  })
})()`

function loadScene(index, priority) {
  const [world, ...items] = worlds[index]
  return items.map((item) => {
    const image = new Image()
    image.fetchPriority = priority
    image.src = '/images/landing/' + world + '-' + item + '.webp'
    return image
  })
}

const Sky = memo(function Sky() {
  return (
    <svg aria-hidden="true" className={s.sky} viewBox="0 0 1600 960" preserveAspectRatio="none">
      <defs>
        <linearGradient id="track" x1="0" x2="1" y1="0" y2="0">
          <stop stopColor="var(--glow)" />
          <stop offset=".14" stopColor="var(--beam)" />
          <stop offset=".5" stopColor="var(--glow)" stopOpacity=".15" />
          <stop offset=".84" stopColor="var(--beam)" />
          <stop offset="1" stopColor="var(--glow)" />
        </linearGradient>
        <path id="loop" d="M-45 402C178 1078 1511 991 1650 330" />
        <path id="rim" d="M-40 909 Q800 630 1640 909" />
        <path id="flare" d="M0 -12 Q1 -1 9 0 Q1 1 0 12 Q-1 1 -9 0 Q-1 -1 0 -12" />
      </defs>
      <g fill="none" stroke="url(#track)">
        <use href="#loop" strokeWidth="28" opacity=".34" className={s.haze} />
        <use href="#loop" strokeWidth="2" opacity=".75" />
        <use href="#loop" transform="translate(-65 -64) rotate(5 800 520)" opacity=".55" />
        <use href="#loop" transform="translate(78 -65) rotate(-5 800 520)" opacity=".45" />
        <use href="#rim" strokeWidth="26" opacity=".5" className={s.haze} />
        <use href="#rim" strokeWidth="1.5" opacity=".68" />
        <use href="#rim" transform="translate(0 11)" opacity=".34" />
        <ellipse cx="800" cy="483" rx="930" ry="350" transform="rotate(-16 800 483)" opacity=".24" />
        {/* Paint the animated dash separately from the static tracks and their blur. */}
        <use href="#loop" className={s.runner} stroke="white" strokeWidth="2" />
      </g>
      <g fill="white">
        {[
          [355, 180],
          [1225, 235],
          [107, 485],
          [542, 738],
          [1122, 714],
          [1466, 542],
          [835, 132],
          [387, 599],
          [1325, 862],
        ].map(([x, y], i) => (
          <use key={x} href="#flare" className={s.flare} x={x} y={y} style={{ animationDelay: -i * 0.7 + 's' }} />
        ))}
      </g>
    </svg>
  )
})

export default function Hero({ t, locale }) {
  const section = useRef(null)
  const touch = useRef(null)
  const artwork = useRef(null)
  const cursor = useRef({ frame: 0, x: 0, y: 0 })
  const [index, setIndex] = useState(0)
  const [requested, request] = useState(0)
  const [running, setRunning] = useState(false)
  const [visible, setVisible] = useState(true)
  const [theme, ...objects] = worlds[index]
  const rtl = locale !== 'en'
  const Arrow = rtl ? ArrowLeft : ArrowRight
  const href = (path) => (path.startsWith('#') ? path : getUrl(locale, path))

  useEffect(() => {
    const element = section.current
    const media = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setRunning(!media.matches && !element.contains(document.activeElement))
    const pointer = cursor.current
    let inView = true
    const updateVisibility = () => setVisible(inView && !document.hidden)
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting
      updateVisibility()
    })
    updateVisibility()
    document.addEventListener('visibilitychange', updateVisibility)
    observer.observe(element)
    sync()
    media.addEventListener('change', sync)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(pointer.frame)
      document.removeEventListener('visibilitychange', updateVisibility)
      media.removeEventListener('change', sync)
    }
  }, [])

  // Keep the current scene visible on a cold swipe. A newer selection
  // cancels the previous handoff, even if downloads finish out of order.
  useLayoutEffect(() => {
    if (requested === index) return
    const images = loadScene(requested, 'high')
    let active = true
    function commit() {
      if (!active) return
      artwork.current.removeAttribute('data-waiting')
      setIndex(requested)
    }
    const timeout = setTimeout(commit, 4000)
    Promise.allSettled(images.map((image) => image.decode?.())).then(() => {
      clearTimeout(timeout)
      commit()
    })
    return () => {
      active = false
      clearTimeout(timeout)
    }
  }, [index, requested])

  useEffect(() => {
    if (!running || !visible || requested !== index) return
    const next = (index + 1) % worlds.length
    // Warm only the next scene, after the current artwork has loaded. Keep
    // decoded images alive until the scene changes, then release the references.
    const upcoming = []
    let timer
    function prepare() {
      if (navigator.connection?.saveData || document.hidden) return
      upcoming.push(...loadScene(next, 'low'))
      for (const image of upcoming) image.decode?.().catch(() => {})
    }
    function schedule() {
      timer = setTimeout(prepare, 600)
    }
    if (document.readyState === 'complete') schedule()
    else window.addEventListener('load', schedule, { once: true })
    const advance = setTimeout(() => request(next), 9800)
    return () => {
      window.removeEventListener('load', schedule)
      clearTimeout(timer)
      clearTimeout(advance)
      upcoming.length = 0
    }
  }, [index, requested, running, visible])

  function select(i) {
    request((i + worlds.length) % worlds.length)
  }
  // Scope parallax variables to the artwork. Inheriting them from the section
  // would invalidate the gradients, SVG and slide text on every pointer event.
  function drawPointer() {
    const pointer = cursor.current
    pointer.frame = 0
    const rect = section.current.getBoundingClientRect()
    const { style } = artwork.current
    style.setProperty('--x', ((pointer.x - rect.left) / rect.width - 0.5) * 32 + 'px')
    style.setProperty('--y', ((pointer.y - rect.top) / rect.height - 0.5) * 32 + 'px')
  }
  function move(event) {
    if (event.pointerType !== 'mouse' || !running || !visible) return
    const pointer = cursor.current
    pointer.x = event.clientX
    pointer.y = event.clientY
    if (!pointer.frame) pointer.frame = requestAnimationFrame(drawPointer)
  }
  function leave() {
    cancelAnimationFrame(cursor.current.frame)
    cursor.current.frame = 0
    artwork.current.style.removeProperty('--x')
    artwork.current.style.removeProperty('--y')
  }
  function swipe(event) {
    const start = touch.current
    touch.current = null
    if (!start) return
    const end = event.changedTouches[0]
    const dx = end.clientX - start.clientX
    if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(end.clientY - start.clientY) * 1.6)
      select(requested + (rtl ? 1 : -1) * Math.sign(dx))
  }

  return (
    <section
      className={s.hero}
      aria-label={t.label}
      ref={section}
      data-scene={theme}
      data-moving={running && visible}
      onPointerMove={move}
      onPointerLeave={leave}
      onTouchStart={(event) => {
        touch.current = event.touches.length === 1 ? event.touches[0] : null
      }}
      onTouchEnd={swipe}
      onTouchCancel={() => {
        touch.current = null
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          select(requested + ((event.key === 'ArrowLeft') === rtl ? 1 : -1))
        }
      }}
    >
      <Sky />
      <div ref={artwork} suppressHydrationWarning className={s.objects} aria-hidden="true">
        {objects.map((asset) => (
          <div className={s.float} key={asset} data-object={asset}>
            <div>
              <img
                src={'/images/landing/' + theme + '-' + asset + '.webp'}
                alt=""
                fetchPriority="high"
                draggable="false"
              />
            </div>
          </div>
        ))}
      </div>
      <script dangerouslySetInnerHTML={{ __html: initialArtwork }} />
      <div className={s.center} aria-live={running ? 'off' : 'polite'} aria-atomic="true">
        {t.slides.map(({ lines, intro, primary, secondary }, i) => {
          const Title = i === 0 ? 'h1' : 'h2'
          return (
            <div key={i} hidden={i !== index} className={s.slide}>
              <Title className={s.title}>
                {lines[0]} <span>{lines[1]}</span>
              </Title>
              <p>{intro}</p>
              <div className={s.actions} onFocus={() => setRunning(false)}>
                <a href={href(primary[1])}>
                  {primary[0]}
                  <Arrow size={20} />
                </a>
                <a href={href(secondary[1])}>
                  {secondary[1] === '/products' && <LayoutGrid size={18} />}
                  {secondary[0]}
                </a>
              </div>
            </div>
          )
        })}
      </div>
      <div className={s.controlBar}>
        <button aria-label={t.previous} onClick={() => select(requested - 1)}>
          {rtl ? <ChevronRight /> : <ChevronLeft />}
        </button>
        <div className={s.dots}>
          {t.slides.map(({ lines }, i) => (
            <button
              key={i}
              aria-current={i === index ? 'true' : undefined}
              aria-label={lines.join(' ')}
              onClick={() => select(i)}
            >
              <span />
            </button>
          ))}
        </div>
        <button aria-label={t.next} onClick={() => select(requested + 1)}>
          {rtl ? <ChevronLeft /> : <ChevronRight />}
        </button>
        <button className={s.motion} aria-label={running ? t.pause : t.resume} onClick={() => setRunning(!running)}>
          {running ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
        </button>
      </div>
    </section>
  )
}
