'use client'

import { useState, useRef } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Sparkle } from 'lucide-react'
import { getUrl } from '@/lib/utils'
import './HeroSlider.css'

export default function HeroSlider({ slides, locale }) {
  const [index, setIndex] = useState(0)
  const start = useRef(null)
  const move = (n) => setIndex((i) => (i + n + slides.length) % slides.length)
  const slide = slides[index]
  if (!slide) return null
  const en = locale === 'en'
  const Arrow = en ? ArrowRight : ArrowLeft
  const href = (path) => (/^(https?:|#|tel:)/.test(path) ? path : getUrl(locale, path))
  const general = !index && slide.theme === 'general'
  const actions = general && locale === 'fa' ? ['secondary', 'primary'] : ['primary', 'secondary']
  return (
    <section
      className="ft-stage"
      aria-roledescription="carousel"
      onTouchStart={(e) => (start.current = e.touches[0])}
      onTouchEnd={(e) => {
        const end = e.changedTouches[0],
          dx = end.clientX - start.current.clientX
        if (Math.abs(dx) > Math.max(55, Math.abs(end.clientY - start.current.clientY)))
          move(Math.sign(dx) * (en ? -1 : 1))
      }}
    >
      <div className="ft-wrap ft-scene">
        <div className="ft-copy" aria-live="polite">
          <div className="ft-kicker">
            <Sparkle fill="currentColor" size={16} />{' '}
            {locale === 'fa'
              ? 'فان‌تک، تولیدکننده تجهیزات تفریحی'
              : en
                ? 'FunTec Amusement Industries'
                : 'فان تك لصناعة معدات الترفيه'}
          </div>
          <h1>
            {general && locale === 'fa' ? (
              <>
                بزرگترین تولیدکننده
                <br />
                <em>تجهیزات شهربازی</em> مدرن
              </>
            ) : (
              slide.title
            )}
          </h1>
          <p>{slide.subtitle}</p>
          <div className="ft-actions">
            {actions.map(
              (k, i) =>
                slide[k + '_button_link'] && (
                  <Link
                    className={'ft-button ' + (i ? 'ft-outline' : '')}
                    key={k}
                    href={href(slide[k + '_button_link'])}
                  >
                    {slide[k + '_button_text']}
                    {!i && <Arrow size={20} />}
                  </Link>
                ),
            )}
          </div>
        </div>
        <div className="ft-art" aria-hidden="true">
          {general ? (
            <>
              <div className="ft-orbit" />
              <img className="ft-wheel" fetchPriority="high" src="/hero/general-ferris.webp" alt="" />
              <img className="ft-ride" src="/hero/general-carousel.webp" alt="" />
              <img className="ft-car" src="/hero/general-bumper-car.webp" alt="" />
              {[1, 2, 3, 4, 5].map((i) => (
                <Sparkle key={i} fill="currentColor" />
              ))}
            </>
          ) : (
            <img key={index} className="ft-photo" alt="" src={slide.image || '/seo-hero.webp'} />
          )}
        </div>
        <div className="ft-controls" dir="ltr">
          <button aria-label={en ? 'Previous' : 'اسلاید قبلی'} onClick={() => move(-1)}>
            <ChevronLeft />
          </button>
          <button aria-label={en ? 'Next' : 'اسلاید بعدی'} onClick={() => move(1)}>
            <ChevronRight />
          </button>
          {slides.map((s, i) => (
            <button
              key={i}
              aria-label={s.title}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
