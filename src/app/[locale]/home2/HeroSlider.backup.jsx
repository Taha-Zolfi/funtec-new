"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, MotionConfig, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import './HeroSlider.css'

/* ============================================================================
   HERO — "Funtec Worlds" cinematic showcase
   Full-viewport stage. Every slide transition is choreographed: the world
   pushes in, the 3D product objects fly in on springs, the headline unmasks
   word by word, and a live particle constellation reacts to the pointer.
   Motion is spring-based, pointer-parallaxed and GPU-composited only.
   ============================================================================ */

const AUTOPLAY_DELAY = 6000
const RESUME_DELAY = 10000

const THEME_ORDER = ['general', 'lasertag', 'horror', 'lasermaze', 'kids', 'group', 'investment']
const SLOTS = ['a', 'b', 'c', 'd']

// Each theme fills the same floating slots (a–d) in order with themed, 3D,
// transparent-background PNGs. Quality over quantity — a theme may fill fewer
// slots. All files live in /public/hero/.
const THEMES = {
  general: {
    accent: '#3b82f6', accent2: '#ffb800', glow: '#3b82f6',
    objects: ['/hero/general-ferris.png', '/hero/general-carousel.png', '/hero/general-bumper-car.png', '/hero/general-tokens.png'],
  },
  lasertag: {
    accent: '#22d3ee', accent2: '#8b5cf6', glow: '#22d3ee',
    objects: ['/hero/lasertag-phaser.png', '/hero/lasertag-vest.png', '/hero/lasertag-beacon.png', '/hero/lasertag-beam.png'],
  },
  horror: {
    accent: '#dc2626', accent2: '#7f1d1d', glow: '#dc2626',
    objects: ['/hero/horror-door.png', '/hero/horror-lantern.png', '/hero/horror-mask.png'],
  },
  lasermaze: {
    accent: '#34d399', accent2: '#22d3ee', glow: '#34d399',
    objects: ['/hero/lasermaze-prism.png', '/hero/lasermaze-node.png', '/hero/lasermaze-cube.png'],
  },
  kids: {
    accent: '#fb7185', accent2: '#fbbf24', glow: '#fb7185',
    objects: ['/hero/kids-blocks.png', '/hero/kids-balls.png', '/hero/kids-slide.png', '/hero/kids-crane.png'],
  },
  group: {
    accent: '#f97316', accent2: '#ef4444', glow: '#f97316',
    objects: ['/hero/group-basketball.png', '/hero/group-buzzer.png', '/hero/group-trophy.png'],
  },
  investment: {
    accent: '#2563eb', accent2: '#ffb800', glow: '#ffb800',
    objects: ['/hero/investment-blueprint.png', '/hero/investment-coins.png', '/hero/investment-building.png', '/hero/investment-chart.png'],
  },
}

const copy = {
  fa: {
    carousel: 'اسلایدر اصلی', slide: 'اسلاید', of: 'از', scroll: 'اسکرول کنید',
    emptyTitle: 'به زودی', emptyDescription: 'محتوای این بخش در حال آماده‌سازی است.',
  },
  en: {
    carousel: 'Featured slides', slide: 'Slide', of: 'of', scroll: 'Scroll down',
    emptyTitle: 'Coming soon', emptyDescription: 'This section is being prepared.',
  },
  ar: {
    carousel: 'الشرائح المميزة', slide: 'شريحة', of: 'من', scroll: 'مرّر للأسفل',
    emptyTitle: 'قريباً', emptyDescription: 'يجري تجهيز هذا القسم.',
  },
}

/* --- Choreography ----------------------------------------------------------
   Principles: entrances are long, soft and spring-damped just past critical
   (no bounce, no snap). Exits are plain opacity fades — never filter blur,
   because blurring a stack of full-size PNGs repaints the layer every frame
   and that is exactly what makes a slider feel "buggy". */

const EASE_OUT = [0.22, 1, 0.36, 1]
const EASE_IN = [0.4, 0, 1, 1]

const worldVariants = {
  hidden: { opacity: 0, scale: 1.055 },
  show: { opacity: 1, scale: 1, transition: { duration: 1.1, ease: EASE_OUT } },
  out: { opacity: 0, transition: { duration: 0.5, ease: EASE_IN } },
}

const copyVariants = {
  hidden: { transition: { staggerChildren: 0.075, delayChildren: 0.3 } },
  show: { transition: { staggerChildren: 0.075, delayChildren: 0.3 } },
  out: { transition: { staggerChildren: 0.02, staggerDirection: -1 } },
}

const wordVariants = {
  hidden: { y: '118%', rotateX: -40, opacity: 0 },
  show: {
    y: '0%', rotateX: 0, opacity: 1,
    transition: { type: 'spring', stiffness: 95, damping: 22, mass: 0.9 },
  },
  out: { y: '-65%', opacity: 0, transition: { duration: 0.4, ease: EASE_IN } },
}

const lineVariants = {
  hidden: { y: 18, opacity: 0, filter: 'blur(5px)' },
  show: { y: 0, opacity: 1, filter: 'blur(0px)', transition: { duration: 0.9, ease: EASE_OUT } },
  out: { y: -12, opacity: 0, transition: { duration: 0.4, ease: EASE_IN } },
}

const actionVariants = {
  hidden: { y: 16, opacity: 0, scale: 0.97 },
  show: {
    y: 0, opacity: 1, scale: 1,
    transition: { type: 'spring', stiffness: 110, damping: 22, mass: 0.8 },
  },
  out: { y: -10, opacity: 0, transition: { duration: 0.35, ease: EASE_IN } },
}

// No `y` here on purpose: the figures carry a parallax motion value on x/y and
// a variant animating the same channel would clobber it.
const objectVariants = {
  hidden: { opacity: 0, scale: 0.84 },
  show: (i = 0) => ({
    opacity: 1, scale: 1,
    transition: {
      type: 'spring', stiffness: 62, damping: 20, mass: 1.1,
      delay: 0.2 + i * 0.11,
    },
  }),
  out: { opacity: 0, transition: { duration: 0.45, ease: EASE_IN } },
}

/* --- Helpers --------------------------------------------------------------- */

const hexToRgb = (hex) => {
  const value = String(hex || '').replace('#', '')
  const full = value.length === 3 ? value.split('').map((c) => c + c).join('') : value
  const int = parseInt(full, 16)
  if (Number.isNaN(int)) return { r: 90, g: 140, b: 255 }
  return { r: (int >> 16) & 255, g: (int >> 8) & 255, b: int & 255 }
}

const splitWords = (text) => String(text).trim().split(/\s+/).filter(Boolean)

// Parallax travel per object slot — deeper slots travel further, faking a
// real camera dolly as the pointer moves across the stage.
const DEPTHS = [
  { x: 26, y: 18 },
  { x: 44, y: 30 },
  { x: 62, y: 42 },
  { x: 80, y: 54 },
]

/* --- Particle constellation ------------------------------------------------ */

function HeroParticles({ color, enabled }) {
  const canvasRef = useRef(null)
  // Held in a ref so a theme change re-tints the canvas without reseeding every
  // node — otherwise the constellation visibly "jumps" on each slide change.
  const colorRef = useRef(hexToRgb(color))
  colorRef.current = hexToRgb(color)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !enabled) return undefined
    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    const pointer = { x: -9999, y: -9999 }
    const tint = { ...colorRef.current }
    let width = 0
    let height = 0
    let nodes = []
    let frame = 0
    let running = true

    const seed = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = Math.max(1, Math.round(rect.width))
      height = Math.max(1, Math.round(rect.height))
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(72, Math.max(22, (width * height) / 30000)))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.18,
        vy: (Math.random() - 0.5) * 0.18,
        r: 0.7 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
      }))
    }

    const draw = () => {
      if (!running) return
      ctx.clearRect(0, 0, width, height)

      const target = colorRef.current
      tint.r += (target.r - tint.r) * 0.05
      tint.g += (target.g - tint.g) * 0.05
      tint.b += (target.b - tint.b) * 0.05
      const cr = Math.round(tint.r)
      const cg = Math.round(tint.g)
      const cb = Math.round(tint.b)

      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i]
        n.phase += 0.012
        n.x += n.vx
        n.y += n.vy

        if (n.x < -20) n.x = width + 20
        if (n.x > width + 20) n.x = -20
        if (n.y < -20) n.y = height + 20
        if (n.y > height + 20) n.y = -20

        const dx = n.x - pointer.x
        const dy = n.y - pointer.y
        const distSq = dx * dx + dy * dy
        if (distSq < 22000 && distSq > 0.01) {
          const dist = Math.sqrt(distSq)
          const push = (1 - dist / 148) * 0.7
          n.x += (dx / dist) * push
          n.y += (dy / dist) * push
        }

        const twinkle = 0.42 + 0.34 * Math.sin(n.phase)
        ctx.beginPath()
        ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${twinkle * 0.55})`
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()

        for (let j = i + 1; j < nodes.length; j += 1) {
          const o = nodes[j]
          const ox = n.x - o.x
          const oy = n.y - o.y
          const d2 = ox * ox + oy * oy
          if (d2 < 17000) {
            const alpha = (1 - Math.sqrt(d2) / 130) * 0.15
            ctx.beginPath()
            ctx.strokeStyle = `rgba(${cr}, ${cg}, ${cb}, ${alpha})`
            ctx.lineWidth = 1
            ctx.moveTo(n.x, n.y)
            ctx.lineTo(o.x, o.y)
            ctx.stroke()
          }
        }
      }

      frame = requestAnimationFrame(draw)
    }

    let pending = false
    const onPointerMove = (event) => {
      if (pending) return
      pending = true
      requestAnimationFrame(() => {
        pending = false
        const rect = canvas.getBoundingClientRect()
        pointer.x = event.clientX - rect.left
        pointer.y = event.clientY - rect.top
      })
    }
    const onPointerLeave = () => { pointer.x = -9999; pointer.y = -9999 }

    seed()
    draw()

    const observer = new ResizeObserver(seed)
    observer.observe(canvas)
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerleave', onPointerLeave)

    return () => {
      running = false
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [enabled])

  return <canvas className="hero-particles" ref={canvasRef} aria-hidden="true" />
}

/* --- Magnetic CTA ---------------------------------------------------------- */

function MagneticLink({ href, className, children, variants }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 190, damping: 14, mass: 0.35 })
  const sy = useSpring(y, { stiffness: 190, damping: 14, mass: 0.35 })

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    x.set(((event.clientX - rect.left) - rect.width / 2) * 0.28)
    y.set(((event.clientY - rect.top) - rect.height / 2) * 0.4)
  }
  const reset = () => { x.set(0); y.set(0) }

  return (
    <motion.div className="hero-btn-wrap" style={{ x: sx, y: sy }} variants={variants}>
      <Link href={href} className={className} onMouseMove={handleMove} onMouseLeave={reset}>
        <span className="hero-btn-label">{children}</span>
        <span className="hero-btn-shine" aria-hidden="true" />
      </Link>
    </motion.div>
  )
}

/* --- Component ------------------------------------------------------------- */

const HeroSlider = ({ slides = [], locale = 'fa' }) => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)
  const touchStartRef = useRef(null)
  const resumeTimerRef = useRef(null)
  const stageRef = useRef(null)
  const labels = copy[locale] || copy.fa
  const isRtl = locale === 'fa' || locale === 'ar'
  const reduceMotion = useReducedMotion()

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 60, damping: 20, mass: 0.6 })
  const smoothY = useSpring(pointerY, { stiffness: 60, damping: 20, mass: 0.6 })

  // Fixed-depth parallax: each slot sits on its own depth plane and drifts
  // further than the last, so the scene gains real dimension as the pointer moves.
  const depthParallax = DEPTHS.map((depth) => ({
    x: useTransform(smoothX, [-0.5, 0.5], [depth.x * -1, depth.x]),
    y: useTransform(smoothY, [-0.5, 0.5], [depth.y * -1, depth.y]),
  }))
  const contentX = useTransform(smoothX, [-0.5, 0.5], [16, -16])
  const contentY = useTransform(smoothY, [-0.5, 0.5], [12, -12])

  const pauseTemporarily = useCallback(() => {
    clearTimeout(resumeTimerRef.current)
    setIsAutoPlaying(false)
    resumeTimerRef.current = setTimeout(() => setIsAutoPlaying(true), RESUME_DELAY)
  }, [])

  const goToSlide = useCallback((index, pause = true) => {
    if (slides.length < 2) return
    setCurrentSlide(index)
    if (pause) pauseTemporarily()
  }, [pauseTemporarily, slides.length])

  const nextSlide = useCallback((pause = true) => {
    if (slides.length < 2) return
    setCurrentSlide((index) => (index + 1) % slides.length)
    if (pause) pauseTemporarily()
  }, [pauseTemporarily, slides.length])

  const previousSlide = useCallback((pause = true) => {
    if (slides.length < 2) return
    setCurrentSlide((index) => (index - 1 + slides.length) % slides.length)
    if (pause) pauseTemporarily()
  }, [pauseTemporarily, slides.length])

  useEffect(() => {
    setCurrentSlide((index) => Math.min(index, Math.max(slides.length - 1, 0)))
  }, [slides.length])

  useEffect(() => {
    if (!isAutoPlaying || slides.length < 2) return undefined
    const interval = setInterval(() => nextSlide(false), AUTOPLAY_DELAY)
    return () => clearInterval(interval)
  }, [isAutoPlaying, nextSlide, slides.length])

  useEffect(() => () => clearTimeout(resumeTimerRef.current), [])

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); isRtl ? nextSlide() : previousSlide() }
    if (event.key === 'ArrowRight') { event.preventDefault(); isRtl ? previousSlide() : nextSlide() }
  }

  const handleTouchStart = (event) => { touchStartRef.current = event.touches[0]?.clientX ?? null }
  const handleTouchEnd = (event) => {
    const start = touchStartRef.current
    const end = event.changedTouches[0]?.clientX
    touchStartRef.current = null
    if (start === null || typeof end !== 'number') return
    const distance = start - end
    if (Math.abs(distance) < 48) return
    distance > 0 ? nextSlide() : previousSlide()
  }

  const handlePointerMove = (event) => {
    if (reduceMotion) return
    const el = stageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5)
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const resetPointer = () => { pointerX.set(0); pointerY.set(0) }

  const getLink = (link) => {
    if (/^(https?:|mailto:|tel:|#)/.test(link)) return link
    if (link.startsWith(`/${locale}`)) return link
    return `/${locale}${link.startsWith('/') ? link : `/${link}`}`
  }

  const getTheme = (item, index) =>
    THEMES[item?.theme] || THEMES[THEME_ORDER[index % THEME_ORDER.length]] || THEMES.general

  const slide = slides[currentSlide]
  const theme = useMemo(
    () => (slide ? getTheme(slide, currentSlide) : THEMES.general),
    [slide, currentSlide]
  )
  const themeId = slide?.theme || THEME_ORDER[currentSlide % THEME_ORDER.length]
  const titleWords = useMemo(() => (slide?.title ? splitWords(slide.title) : []), [slide?.title])

  if (slides.length === 0) {
    return (
      <section className="hero-slider-empty" aria-label={labels.carousel}>
        <div><p>{labels.emptyTitle}</p><span>{labels.emptyDescription}</span></div>
      </section>
    )
  }

  return (
    <MotionConfig reducedMotion="user">
    <section
      className={`hero-slider-container hero-theme-${themeId}${isAutoPlaying ? '' : ' is-paused'}${reduceMotion ? ' reduce-motion' : ''}`}
      style={{ '--hero-accent': theme.accent, '--hero-accent-2': theme.accent2, '--hero-glow': theme.glow }}
      role="region"
      aria-roledescription="carousel"
      aria-label={labels.carousel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="hero-bg" aria-hidden="true">
        <span className="hero-bg-base" />
        <span className="hero-bg-aurora hero-bg-aurora--1" />
        <span className="hero-bg-aurora hero-bg-aurora--2" />
        <span className="hero-bg-aurora hero-bg-aurora--3" />
        <span className="hero-bg-motif" />
        <span className="hero-bg-scan" />
        <span className="hero-bg-grain" />
        <span className="hero-bg-vignette" />
        <HeroParticles color={theme.glow} enabled={!reduceMotion} />
      </div>

      <div
        className="hero-stage"
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
      >
        <AnimatePresence mode="sync">
          <div className="hero-layer" key={slide.id ?? currentSlide}>
            <motion.div
              className="hero-objects"
              variants={worldVariants}
              initial="hidden"
              animate="show"
              exit="out"
              aria-hidden="true"
            >
              {theme.objects.slice(0, SLOTS.length).map((src, i) => (
                <motion.figure
                  className={`hero-obj hero-obj--${SLOTS[i]}`}
                  key={`${src}-${i}`}
                  custom={i}
                  variants={objectVariants}
                  initial="hidden"
                  animate="show"
                  exit="out"
                  style={{ '--i': i, x: depthParallax[i]?.x, y: depthParallax[i]?.y }}
                >
                  <span className="hero-obj-fx">
                    <span className="hero-obj-tilt">
                      <span className="hero-obj-orbit" />
                      <span className="hero-obj-glow" />
                      <span className="hero-obj-floor" />
                      <Image
                        src={src}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 40vw, 320px"
                        quality={80}
                        priority={currentSlide === 0 && i < 2}
                        className="hero-obj-img"
                      />
                    </span>
                  </span>
                </motion.figure>
              ))}
            </motion.div>

            <motion.div
              className="hero-content"
              key={`content-${slide.id}`}
              variants={copyVariants}
              initial="hidden"
              animate="show"
              exit="out"
              style={{ x: contentX, y: contentY }}
            >
              <span className="hero-content-aura" aria-hidden="true" />

              {titleWords.length > 0 && (
                <h1 className="hero-title">
                  <span className="hero-title-mask">
                    {titleWords.map((word, i) => (
                      <span className="hero-title-slot" key={`${word}-${i}`}>
                        <motion.span className="hero-title-word" variants={wordVariants}>
                          {word}
                        </motion.span>
                      </span>
                    ))}
                  </span>
                </h1>
              )}

              {slide.subtitle && (
                <motion.p className="hero-subtitle" variants={lineVariants}>
                  {slide.subtitle}
                </motion.p>
              )}

              {((slide.primary_button_text && slide.primary_button_link) ||
                (slide.secondary_button_text && slide.secondary_button_link)) && (
                <motion.div className="hero-buttons" variants={copyVariants}>
                  {slide.primary_button_text && slide.primary_button_link && (
                    <MagneticLink
                      href={getLink(slide.primary_button_link)}
                      className="hero-btn hero-btn-primary"
                      variants={actionVariants}
                    >
                      {slide.primary_button_text}
                    </MagneticLink>
                  )}
                  {slide.secondary_button_text && slide.secondary_button_link && (
                    <MagneticLink
                      href={getLink(slide.secondary_button_link)}
                      className="hero-btn hero-btn-secondary"
                      variants={actionVariants}
                    >
                      {slide.secondary_button_text}
                    </MagneticLink>
                  )}
                </motion.div>
              )}
            </motion.div>
          </div>
        </AnimatePresence>
      </div>

      {slides.length > 1 && (
        <>



          <div className="hero-nav" role="tablist" aria-label={labels.carousel}>
            {slides.map((item, index) => (
              <button
                key={`dot-${item.id ?? index}`}
                type="button"
                role="tab"
                aria-selected={index === currentSlide}
                aria-label={`${labels.slide} ${index + 1} ${labels.of} ${slides.length}`}
                className={`hero-dot${index === currentSlide ? ' active' : ''}`}
                onClick={() => goToSlide(index)}
              >
                <i />
              </button>
            ))}
          </div>
        </>
      )}
    </section>
    </MotionConfig>
  )
}

export default HeroSlider
