'use client'
import NightLights from './NightLights'
import { useRef, useState } from 'react'
import { ArrowUpLeft, ArrowLeft, ArrowRight, Play, X } from 'lucide-react'
import { getUrl } from '@/lib/utils'
import { number, copy, Sign, Jump } from '../studio/Kit'

export function Film({ locale }) {
  const ref = useRef(),
    video = useRef()
  return (
    <>
      <button
        className="r-film"
        onClick={() => {
          ref.current.showModal()
          video.current.play().catch(() => {})
        }}
      >
        <span>
          <Play size={16} fill="currentColor" />
        </span>
        {copy(locale, 'تماشای ویدیو', 'Play film', 'شاهد الفيديو')}
      </button>
      <dialog
        aria-label="FunTec"
        className="r-dialog r-player"
        ref={ref}
        onClose={() => video.current.pause()}
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close()
        }}
      >
        <button onClick={() => ref.current.close()} aria-label="Close">
          <X />
        </button>
        <video ref={video} controls playsInline preload="none" src="/lazertagvid.mp4" />
      </dialog>
    </>
  )
}
export default function HeroSlider({ slides, locale, Heading = 'h1' }) {
  const [index, show] = useState(0),
    start = useRef(null)
  const slide = slides[index]
  if (!slide) return null
  const first = slide.theme === 'general',
    fa = locale === 'fa'
  const change = (n) => show((index + n + slides.length) % slides.length)
  const local = (url) =>
    url?.startsWith('/') && !/^\/(fa|en|ar)\//.test(url) ? getUrl(locale, url) : url
  return (
    <section
      className={'r-hero ' + (first ? 'r-rush' : 'r-other')}
      aria-roledescription="carousel"
      aria-label={copy(locale, 'معرفی فان‌تک', 'FunTec highlights', 'أبرز المنتجات')}
      onKeyDown={(e) => {
        if (e.target.closest('dialog')) return
        if (e.key === 'ArrowLeft') change(-1)
        if (e.key === 'ArrowRight') change(1)
      }}
      onTouchStart={(e) => (start.current = e.touches[0])}
      onTouchEnd={(e) => {
        const touch = e.changedTouches[0],
          dx = touch.clientX - start.current.clientX
        if (Math.abs(dx) > Math.max(60, Math.abs(touch.clientY - start.current.clientY)))
          change(Math.sign(dx) * (locale === 'en' ? -1 : 1))
      }}
    >
      <div key={index} className="park-scene">
        <img
          className="r-scene"
          fetchPriority="high"
          src={first ? '/studio/midnight.webp' : slide.image || '/seo-hero.webp'}
          alt=""
        />
        {first && Heading === 'h1' && <NightLights />}
      </div>
      <div className="r-bound r-deck">
        <div key={slide.id} className="r-story" aria-live="polite">
          {first && fa ? (
            <a className="r-offer" href={slide.primary_button_link}>
              <i />
              لیست قیمت تجهیزات ۱۴۰۵
              <ArrowUpLeft size={16} />
            </a>
          ) : (
            <Sign>FUNTEC　/　{number(index + 1)}</Sign>
          )}
          <Heading>
            {first && fa ? (
              <>
                <span>طراحی و ساخت</span>
                <br />
                <em>تجهیزات شهربازی</em>
              </>
            ) : (
              slide.title
            )}
          </Heading>
          <p>
            {first && fa
              ? 'از طراحی فضا تا تولید، نصب و راه‌اندازی شهربازی، فان‌تک کنار شماست.'
              : slide.subtitle}
          </p>
          <div className="r-actions">
            {first && fa ? (
              <>
                <Jump href="/products">مشاهده محصولات</Jump>
                <Film locale={locale} />
              </>
            ) : (
              <>
                {['primary', 'secondary'].map(
                  (key, i) =>
                    slide[key + '_button_link'] && (
                      <Jump key={key} ghost={!!i} href={local(slide[key + '_button_link'])}>
                        {slide[key + '_button_text']}
                      </Jump>
                    ),
                )}
              </>
            )}
          </div>
        </div>
        <div className="r-track" dir="ltr">
          <button aria-label={copy(locale, 'قبلی', 'Previous', 'السابق')} onClick={() => change(-1)}>
            <ArrowLeft />
          </button>
          <button aria-label={copy(locale, 'بعدی', 'Next', 'التالي')} onClick={() => change(1)}>
            <ArrowRight />
          </button>
          <strong>{number(index + 1)}</strong>
          <div>
            {slides.map((s, i) => (
              <button key={i} aria-label={s.title} aria-pressed={i === index} onClick={() => show(i)} />
            ))}
          </div>
          <span>{number(slides.length)}</span>
        </div>
      </div>
    </section>
  )
}
