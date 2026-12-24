"use client"

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, MotionConfig, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import './HeroSlider.css'

/* ============================================================================
   HERO — "Funtec Worlds" Atmospheric Theme Showcase
   - 7 unique procedural color worlds (NO static background photos).
   - Floating 3D transparent PNG objects in the air (desktop AND mobile).
   - NO numbers / counter (removed 1-5).
   - NO eyebrows / badges.
   - Massive, high-impact headline on mobile.
   - Smooth swipe support & minimal progress indicator.
   ============================================================================ */

const AUTOPLAY_DELAY = 6000
const RESUME_DELAY = 9000

const THEME_ORDER = ['general', 'lasertag', 'horror', 'lasermaze', 'kids', 'group', 'investment']
const SLOTS = ['a', 'b', 'c', 'd']

const THEMES = {
  general: {
    accent: '#3b82f6',
    accent2: '#ffb800',
    glow: '#3b82f6',
    objects: ['/hero/general-ferris.png', '/hero/general-carousel.png', '/hero/general-bumper-car.png', '/hero/general-tokens.png'],
  },
  lasertag: {
    accent: '#22d3ee',
    accent2: '#8b5cf6',
    glow: '#22d3ee',
    objects: ['/hero/lasertag-phaser.png', '/hero/lasertag-vest.png', '/hero/lasertag-beacon.png', '/hero/lasertag-beam.png'],
  },
  horror: {
    accent: '#dc2626',
    accent2: '#7f1d1d',
    glow: '#dc2626',
    objects: ['/hero/horror-door.png', '/hero/horror-lantern.png', '/hero/horror-mask.png'],
  },
  lasermaze: {
    accent: '#34d399',
    accent2: '#22d3ee',
    glow: '#34d399',
    objects: ['/hero/lasermaze-prism.png', '/hero/lasermaze-node.png', '/hero/lasermaze-cube.png'],
  },
  kids: {
    accent: '#fb7185',
    accent2: '#fbbf24',
    glow: '#fb7185',
    objects: ['/hero/kids-blocks.png', '/hero/kids-balls.png', '/hero/kids-slide.png', '/hero/kids-crane.png'],
  },
  group: {
    accent: '#f97316',
    accent2: '#ef4444',
    glow: '#f97316',
    objects: ['/hero/group-basketball.png', '/hero/group-buzzer.png', '/hero/group-trophy.png'],
  },
  investment: {
    accent: '#2563eb',
    accent2: '#ffb800',
    glow: '#ffb800',
    objects: ['/hero/investment-blueprint.png', '/hero/investment-coins.png', '/hero/investment-building.png', '/hero/investment-chart.png'],
  },
}

const DEFAULT_SLIDES = {
  fa: [
    {
      id: 1,
      theme: 'general',
      title: 'بزرگترین تولید کننده تجهیزات شهربازی مدرن',
      subtitle: 'طراحی، تولید و راه‌اندازی جدیدترین دستگاه‌های شهربازی سرپوشیده و روباز با استاندارد ملی و گارانتی طلایی.',
      primary_button_text: 'لیست قیمت کارخانه',
      primary_button_link: '/contact',
      secondary_button_text: 'مشاهده محصولات',
      secondary_button_link: '/products',
    },
    {
      id: 2,
      theme: 'lasertag',
      title: 'خرید لیزرتگ و تجهیزات بازی لیزری',
      subtitle: 'تولید کننده لیزرتگ حرفه‌ای با سیستم بی‌سیم و جلیقه‌های هوشمند. راه‌اندازی لیزرتگ در شهربازی و مراکز تفریحی.',
      primary_button_text: 'خرید تجهیزات لیزرتگ',
      primary_button_link: '/products/لیزر-تگ',
      secondary_button_text: 'هزینه راه‌اندازی',
      secondary_button_link: '/contact',
    },
    {
      id: 3,
      theme: 'horror',
      title: 'تولید کننده کلبه وحشت و تونل وحشت',
      subtitle: 'ساخت و راه‌اندازی حریم وحشت شهربازی با ترسناک‌ترین سناریوها. قیمت کلبه وحشت و طراحی اختصاصی اتاق وحشت.',
      primary_button_text: 'تجهیزات کلبه وحشت',
      primary_button_link: '/products/حریم-وحشت',
      secondary_button_text: 'گالری طراحی‌ها',
      secondary_button_link: '/products',
    },
    {
      id: 4,
      theme: 'lasermaze',
      title: 'فروش لیزر ماز و تفریحات مدرن شهربازی',
      subtitle: 'خرید دستگاه لیزر ماز تجاری با چالش‌های متنوع. هزینه ساخت لیزر ماز و راه‌اندازی در خانه کودک و مراکز خرید.',
      primary_button_text: 'قیمت لیزر ماز',
      primary_button_link: '/products/لیزر-ماز',
      secondary_button_text: 'مشخصات فنی',
      secondary_button_link: '/products',
    },
    {
      id: 5,
      theme: 'kids',
      title: 'تجهیزات خانه بازی کودک و سافت پلی',
      subtitle: 'تولید و راه‌اندازی خانه کودک و تجهیزات بازی سرپوشیده با بالاترین ضریب ایمنی.',
      primary_button_text: 'تجهیزات خانه بازی',
      primary_button_link: '/products',
      secondary_button_text: 'مشاوره اختصاصی',
      secondary_button_link: '/contact',
    },
    {
      id: 6,
      theme: 'group',
      title: 'دستگاه‌های بازی گروهی و ورزشی شهربازی',
      subtitle: 'بسکتبال شهربازی و تجهیزات رقابتی گروهی با رکوردگیری آنلاین برای حداکثر هیجان.',
      primary_button_text: 'بسکتبال شهربازی',
      primary_button_link: '/products/بسکتبال-شهربازی',
      secondary_button_text: 'مشاهده همه',
      secondary_button_link: '/products',
    },
    {
      id: 7,
      theme: 'investment',
      title: 'مشاوره و راه‌اندازی صفر تا صد شهربازی',
      subtitle: 'طراحی نقشه، تأمین دستگاه‌ها و گارانتی طلایی بازگشت سرمایه در کوتاه‌ترین زمان.',
      primary_button_text: 'شروع مشاوره رایگان',
      primary_button_link: '/contact',
      secondary_button_text: 'کاتالوگ جامع',
      secondary_button_link: '/catalogue',
    },
  ],
  en: [
    {
      id: 1,
      theme: 'general',
      title: 'Leading Manufacturer of Modern Amusement Equipment',
      subtitle: 'End-to-end design, manufacturing, and setup of indoor and outdoor amusement centers with certified safety standards.',
      primary_button_text: 'Factory Price List',
      primary_button_link: '/contact',
      secondary_button_text: 'Explore Products',
      secondary_button_link: '/products',
    },
    {
      id: 2,
      theme: 'lasertag',
      title: 'Next-Gen Wireless Laser Tag Systems',
      subtitle: 'High-margin commercial laser tag equipment with smart haptic vests, multi-scenario software, and cloud arena analytics.',
      primary_button_text: 'Laser Tag Systems',
      primary_button_link: '/products/لیزر-تگ',
      secondary_button_text: 'Consultation',
      secondary_button_link: '/contact',
    },
  ],
  ar: [
    {
      id: 1,
      theme: 'general',
      title: 'الشركة الرائدة في تصنيع معدات الملاهي والترفيه',
      subtitle: 'تصميم وتصنيع وتشغيل أحدث ألعاب الملاهي المغلقة والمفتوحة وفقاً لأعلى المعايير العالمية.',
      primary_button_text: 'قائمة أسعار المصنع',
      primary_button_link: '/contact',
      secondary_button_text: 'استعراض المنتجات',
      secondary_button_link: '/products',
    },
  ],
}

const copy = {
  fa: { carousel: 'اسلایدر اصلی', slide: 'اسلاید', of: 'از' },
  en: { carousel: 'Featured slides', slide: 'Slide', of: 'of' },
  ar: { carousel: 'الشرائح المميزة', slide: 'شريحة', of: 'من' },
}

const EASE_OUT = [0.22, 1, 0.36, 1]
const EASE_IN = [0.4, 0, 1, 1]

const worldVariants = {
  hidden: { opacity: 0, scale: 1.04 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.9, ease: EASE_OUT } },
  out: { opacity: 0, transition: { duration: 0.45, ease: EASE_IN } },
}

const copyVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
  out: { opacity: 0, y: -16, transition: { duration: 0.35, ease: EASE_IN } },
}

const objectVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  show: (i = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 70,
      damping: 18,
      mass: 1.0,
      delay: 0.15 + i * 0.08,
    },
  }),
  out: { opacity: 0, scale: 0.85, transition: { duration: 0.35, ease: EASE_IN } },
}

const DEPTHS = [
  { x: 22, y: 16 },
  { x: 38, y: 26 },
  { x: 54, y: 36 },
  { x: 70, y: 46 },
]

const hexToRgb = (hex) => {
  const value = String(hex || '').replace('#', '')
  const full = value.length === 3 ? value.split('').map((c) => c + c).join('') : value
  const int = parseInt(full, 16)
  if (Number.isNaN(int)) return { r: 90, g: 140, b: 255 }
  return { r: (int >> 16) & 255, g: (int >> 8) & 255, b: int & 255 }
}

/* --- Particle Constellation ------------------------------------------------ */

function HeroParticles({ color, enabled }) {
  const canvasRef = useRef(null)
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
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = Math.max(1, Math.round(rect.width))
      height = Math.max(1, Math.round(rect.height))
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(54, Math.max(20, (width * height) / 32000)))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        r: 0.8 + Math.random() * 1.3,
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
        if (distSq < 20000 && distSq > 0.01) {
          const dist = Math.sqrt(distSq)
          const push = (1 - dist / 140) * 0.65
          n.x += (dx / dist) * push
          n.y += (dy / dist) * push
        }

        const twinkle = 0.4 + 0.3 * Math.sin(n.phase)
        ctx.beginPath()
        ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${twinkle})`
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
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
    const onPointerLeave = () => {
      pointer.x = -9999
      pointer.y = -9999
    }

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

/* --- Magnetic Link CTA ----------------------------------------------------- */

function MagneticLink({ href, className, children }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 180, damping: 14, mass: 0.35 })
  const sy = useSpring(y, { stiffness: 180, damping: 14, mass: 0.35 })

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - rect.left - rect.width / 2) * 0.22)
    y.set((event.clientY - rect.top - rect.height / 2) * 0.32)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div className="hero-btn-wrap" style={{ x: sx, y: sy }}>
      <Link href={href} className={className} onMouseMove={handleMove} onMouseLeave={reset}>
        <span className="hero-btn-label">{children}</span>
        <span className="hero-btn-shine" aria-hidden="true" />
      </Link>
    </motion.div>
  )
}

/* --- Hero Slider Component ------------------------------------------------ */

const HeroSlider = ({ slides = [], locale = 'fa' }) => {
  const labels = copy[locale] || copy.fa
  const isRtl = locale === 'fa' || locale === 'ar'
  const reduceMotion = useReducedMotion()

  const activeSlides = useMemo(() => {
    if (Array.isArray(slides) && slides.length > 0) {
      return slides
    }
    return DEFAULT_SLIDES[locale] || DEFAULT_SLIDES.fa
  }, [slides, locale])

  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  const touchStartXRef = useRef(null)
  const touchStartYRef = useRef(null)
  const resumeTimerRef = useRef(null)
  const stageRef = useRef(null)

  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, { stiffness: 60, damping: 20, mass: 0.6 })
  const smoothY = useSpring(pointerY, { stiffness: 60, damping: 20, mass: 0.6 })

  const depthParallax = DEPTHS.map((depth) => ({
    x: useTransform(smoothX, [-0.5, 0.5], [depth.x * -1, depth.x]),
    y: useTransform(smoothY, [-0.5, 0.5], [depth.y * -1, depth.y]),
  }))
  const contentX = useTransform(smoothX, [-0.5, 0.5], [14, -14])
  const contentY = useTransform(smoothY, [-0.5, 0.5], [10, -10])

  const pauseTemporarily = useCallback(() => {
    clearTimeout(resumeTimerRef.current)
    setIsAutoPlaying(false)
    resumeTimerRef.current = setTimeout(() => setIsAutoPlaying(true), RESUME_DELAY)
  }, [])

  const goToSlide = useCallback(
    (index, pause = true) => {
      if (activeSlides.length < 2) return
      setCurrentSlide(index)
      if (pause) pauseTemporarily()
    },
    [pauseTemporarily, activeSlides.length]
  )

  const nextSlide = useCallback(
    (pause = true) => {
      if (activeSlides.length < 2) return
      setCurrentSlide((index) => (index + 1) % activeSlides.length)
      if (pause) pauseTemporarily()
    },
    [pauseTemporarily, activeSlides.length]
  )

  const previousSlide = useCallback(
    (pause = true) => {
      if (activeSlides.length < 2) return
      setCurrentSlide((index) => (index - 1 + activeSlides.length) % activeSlides.length)
      if (pause) pauseTemporarily()
    },
    [pauseTemporarily, activeSlides.length]
  )

  useEffect(() => {
    setCurrentSlide((index) => Math.min(index, Math.max(activeSlides.length - 1, 0)))
  }, [activeSlides.length])

  useEffect(() => {
    if (!isAutoPlaying || activeSlides.length < 2) return undefined
    const interval = setInterval(() => nextSlide(false), AUTOPLAY_DELAY)
    return () => clearInterval(interval)
  }, [isAutoPlaying, nextSlide, activeSlides.length])

  useEffect(() => () => clearTimeout(resumeTimerRef.current), [])

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      isRtl ? nextSlide() : previousSlide()
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      isRtl ? previousSlide() : nextSlide()
    }
  }

  // Mobile Touch Swipe Handling
  const handleTouchStart = (event) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null
    touchStartYRef.current = event.touches[0]?.clientY ?? null
  }

  const handleTouchEnd = (event) => {
    const startX = touchStartXRef.current
    const startY = touchStartYRef.current
    const endX = event.changedTouches[0]?.clientX
    const endY = event.changedTouches[0]?.clientY
    touchStartXRef.current = null
    touchStartYRef.current = null

    if (startX === null || startY === null || typeof endX !== 'number' || typeof endY !== 'number') {
      return
    }

    const deltaX = startX - endX
    const deltaY = startY - endY

    if (Math.abs(deltaX) > 36 && Math.abs(deltaX) > Math.abs(deltaY) * 1.3) {
      if (isRtl) {
        deltaX > 0 ? previousSlide() : nextSlide()
      } else {
        deltaX > 0 ? nextSlide() : previousSlide()
      }
    }
  }

  const handlePointerMove = (event) => {
    if (reduceMotion) return
    const el = stageRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5)
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5)
  }

  const resetPointer = () => {
    pointerX.set(0)
    pointerY.set(0)
  }

  const getLink = (link) => {
    if (!link) return '/'
    if (/^(https?:|mailto:|tel:|#)/.test(link)) return link
    if (locale === 'fa') return link.startsWith('/') ? link : `/${link}`
    if (link.startsWith(`/${locale}`)) return link
    return `/${locale}${link.startsWith('/') ? link : `/${link}`}`
  }

  const slide = activeSlides[currentSlide] || activeSlides[0]
  const themeId = slide?.theme || THEME_ORDER[currentSlide % THEME_ORDER.length]
  const theme = THEMES[themeId] || THEMES.general

  return (
    <MotionConfig reducedMotion="user">
      <section
        className={`hero-slider-container hero-theme-${themeId}${isAutoPlaying ? '' : ' is-paused'}${reduceMotion ? ' reduce-motion' : ''}`}
        style={{
          '--hero-accent': slide?.primary_button_color || theme.accent,
          '--hero-accent-2': theme.accent2,
          '--hero-glow': theme.glow,
        }}
        role="region"
        aria-roledescription="carousel"
        aria-label={labels.carousel}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Procedural Atmospheric Color Worlds (NO photos) */}
        <div className="hero-bg" aria-hidden="true">
          <span className="hero-bg-base" />
          <span className="hero-bg-spotlight" />
          <span className="hero-bg-aurora hero-bg-aurora--1" />
          <span className="hero-bg-aurora hero-bg-aurora--2" />
          <span className="hero-bg-aurora hero-bg-aurora--3" />
          <span className="hero-bg-motif" />
          <span className="hero-bg-grain" />
          <span className="hero-bg-vignette" />
          <HeroParticles color={theme.glow} enabled={!reduceMotion} />
        </div>

        {/* Stage & Floating 3D Objects */}
        <div
          className="hero-stage"
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetPointer}
        >
          <AnimatePresence mode="sync">
            <div className="hero-layer" key={slide.id ?? currentSlide}>
              {/* Themed 3D Objects floating in the air (Desktop & Mobile) */}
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
                          sizes="(max-width: 768px) 35vw, 320px"
                          quality={82}
                          priority={currentSlide === 0 && i < 2}
                          className="hero-obj-img"
                        />
                      </span>
                    </span>
                  </motion.figure>
                ))}
              </motion.div>

              {/* Central Copy: NO Eyebrow, NO Numbers, Just High-Impact Headline */}
              <motion.div
                className="hero-content"
                key={`content-${slide.id ?? currentSlide}`}
                variants={copyVariants}
                initial="hidden"
                animate="show"
                exit="out"
                style={{ x: contentX, y: contentY }}
              >
                <span className="hero-content-aura" aria-hidden="true" />

                {/* Main Headline - Extra Large on Mobile */}
                <h1 className="hero-title">{slide.title}</h1>

                {/* Subtitle */}
                {slide.subtitle && <p className="hero-subtitle">{slide.subtitle}</p>}

                {/* CTA Action Buttons */}
                {((slide.primary_button_text && slide.primary_button_link) ||
                  (slide.secondary_button_text && slide.secondary_button_link)) && (
                  <div className="hero-buttons">
                    {slide.primary_button_text && slide.primary_button_link && (
                      <MagneticLink
                        href={getLink(slide.primary_button_link)}
                        className="hero-btn hero-btn-primary"
                      >
                        {slide.primary_button_text}
                      </MagneticLink>
                    )}
                    {slide.secondary_button_text && slide.secondary_button_link && (
                      <MagneticLink
                        href={getLink(slide.secondary_button_link)}
                        className="hero-btn hero-btn-secondary"
                      >
                        {slide.secondary_button_text}
                      </MagneticLink>
                    )}
                  </div>
                )}
              </motion.div>
            </div>
          </AnimatePresence>
        </div>

        {/* Minimal Progress Dots - Pure Visual Lines, NO NUMBERS */}
        {activeSlides.length > 1 && (
          <div className="hero-nav" role="tablist" aria-label={labels.carousel}>
            {activeSlides.map((item, index) => (
              <button
                key={`dot-${item.id ?? index}`}
                type="button"
                role="tab"
                aria-selected={index === currentSlide}
                aria-label={`${labels.slide} ${index + 1} ${labels.of} ${activeSlides.length}`}
                className={`hero-dot${index === currentSlide ? ' active' : ''}`}
                onClick={() => goToSlide(index)}
              >
                <i />
              </button>
            ))}
          </div>
        )}
      </section>
    </MotionConfig>
  )
}

export default HeroSlider
