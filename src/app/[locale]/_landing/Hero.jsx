'use client'

import { useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ChevronDown, Pause, Play, X } from 'lucide-react'
import { getUrl } from '@/lib/utils'
import s from './landing.module.css'

const scenes = [
  { image: 'park', link: '#products' },
  { image: 'maze', link: '/products/لیزر-ماز' },
  { image: 'arcade', link: '/products/بسکتبال-شهربازی' },
]

function Firework() {
  return (
    <svg viewBox="-54 -54 108 108" className={s.firework} fill="none" stroke="currentColor" strokeLinecap="round">
      {Array.from({ length: 12 }, (_, i) =>
        <path key={i} transform={`rotate(${i * 30})`}
          d="M0 -7L0 -47m0 -4v-.5 M2 -9L8 -34m1 -5v-.5 M3 -7L16 -42" />
      )}
    </svg>
  )
}

function Video({ t }) {
  const dialog = useRef(null)
  const [mounted, setMounted] = useState(false)
  function show() {
    setMounted(true)
    dialog.current.showModal()
  }
  return (
    <>
      <button type="button" className={s.watch} onClick={show} aria-haspopup="dialog">
        <span><Play size={16} fill="currentColor" /></span>{t.watch}
      </button>
      <dialog ref={dialog} className={s.modal} aria-labelledby="video-title"
        onClick={event => { if (event.target === dialog.current) dialog.current.close() }}
        onClose={() => setMounted(false)}>
        <div>
          <h2 id="video-title">{t.video}</h2>
          <button type="button" aria-label={t.close} onClick={() => dialog.current.close()}><X /></button>
        </div>
        {mounted && <video src="/lazertagvid.mp4" controls autoPlay playsInline aria-label={t.video} />}
      </dialog>
    </>
  )
}

export default function Hero({ locale, t, children }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const start = useRef(null)
  const rtl = locale !== 'en'
  const Forward = rtl ? ArrowLeft : ArrowRight
  const scene = scenes[index]
  const [eyebrow, title, highlight, text, action] = t.slides[index]

  function step(delta) {
    setIndex(value => (value + delta + scenes.length) % scenes.length)
  }
  function swipe(event) {
    if (!start.current) return
    const x = event.changedTouches[0].clientX - start.current.clientX
    const y = event.changedTouches[0].clientY - start.current.clientY
    start.current = null
    if (Math.abs(x) > Math.max(50, Math.abs(y) * 1.6)) step(Math.sign(x) * (rtl ? 1 : -1))
  }

  return (
    <section className={s.hero} aria-label={t.label} data-paused={paused} data-scene={index}
      onTouchStart={event => { start.current = !event.target.closest('dialog') && event.touches.length === 1 ? event.touches[0] : null }}
      onTouchEnd={swipe}>
      <div className={s.stage} aria-hidden="true">
        <picture key={scene.image}>
          {index === 0 && <source media="(max-width: 760px)" type="image/avif" srcSet="/images/landing/park-mobile.avif" />}
          <source media="(max-width: 760px)" srcSet={`/images/landing/${scene.image}-mobile.webp`} />
          <img src={`/images/landing/${scene.image}.webp`} alt="" fetchPriority="high" width="1881" height="836" />
        </picture>
        {index === 0 && <><Firework /><Firework /></>}
        <div className={s.sparks}>{Array.from({ length: 22 }, (_, i) =>
          <i key={i} style={{ left: (i * 43) % 97 + '%', top: (i * 29) % 93 + '%', animationDelay: -i * .71 + 's' }} />
        )}</div>
      </div>
      <div className={s.wrap}>
        <div className={s.copy}>
          <div aria-live="polite" aria-atomic="true">
            <div className={s.message} key={index}>
              <h1>
                <span className={s.kicker}>{eyebrow}</span>{' '}
                <span className={s.headline}>{title}</span>{' '}
                <span className={s.highlight}>{highlight}
                  <svg viewBox="0 0 360 28" preserveAspectRatio="none" fill="currentColor" aria-hidden="true">
                    <path d="M2 25Q134 -6 319 6L310 7L353 11Q367 13 351 15C206 7 110 17 10 28L21 24Z" />
                  </svg>
                </span>
              </h1>
              <p>{text}</p>
            </div>
          </div>
          <div className={s.actions}>
            <a className={s.primary} href={index ? getUrl(locale, scene.link) : scene.link}>
              {action}<Forward size={21} />
            </a>
            <Video t={t} />
          </div>
        </div>
        <div className={s.base}>
          <div className={s.controls} dir="ltr">
            <button type="button" aria-label={rtl ? t.next : t.previous} onClick={() => step(rtl ? 1 : -1)}><ArrowLeft /></button>
            <button type="button" aria-label={rtl ? t.previous : t.next} onClick={() => step(rtl ? -1 : 1)}><ArrowRight /></button>
            <div className={s.counter}>
              <b>0{index + 1}</b>
              <span><i style={{ transform: `translateX(${100 * index}%)` }} /></span>
              0{scenes.length}
            </div>
            <button type="button" className={s.pause} aria-label={paused ? t.resume : t.pause}
              onClick={() => setPaused(!paused)}>{paused ? <Play /> : <Pause />}</button>
          </div>
          <a href="#products" className={s.scroll} aria-label={t.scroll}>
            <span /><ChevronDown size={16} />
          </a>
          {children}
        </div>
      </div>
    </section>
  )
}
