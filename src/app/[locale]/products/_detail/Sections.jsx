import Image from 'next/image'
import { useRef, useEffect, useState } from 'react'
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  House,
  Plus,
  Maximize2,
  X,
  ScanLine,
  Layers,
  MessageCircleQuestion,
  LayoutGrid,
  MapPin,
  Check,
  Users,
  Timer,
  Puzzle,
  Settings,
  Monitor,
  Video,
  Drama,
  BadgeCheck,
  Armchair,
  Ruler,
  Sparkles,
  Glasses,
  Volume2,
  ShieldCheck,
  Clapperboard,
  Tv,
  Lightbulb,
  Wrench,
} from 'lucide-react'
import { getUrl } from '@/lib/utils'
import { serializeJsonLd } from '@/lib/serializeJsonLd'
import { getCatalogue } from '@/lib/catalogue'
import { themes, words } from './themes'
import Sales from '../Sales'
import s from './detail.module.css'

export function ProductHero({ slug, locale, title, lead, secondary, intro, features, facts, slides }) {
  const { label, photo, object, charm, gallery } = themes[slug]
  const photos = [photo, ...gallery]
  const [index, setIndex] = useState(0)
  const rtl = locale !== 'en'
  const move = (step) => setIndex((current) => (current + step + photos.length) % photos.length)
  const name = getCatalogue(locale).find((p) => p.slug === slug).name
  const t = words[locale]
  const Chevron = locale === 'en' ? ChevronRight : ChevronLeft
  const dialog = useRef(null)
  const links = [intro, features, 'faq', 'related']
  return (
    <div className={s.cover} id="product" dir={locale === 'en' ? 'ltr' : 'rtl'}>
      <div className={s.hero}>
        <div className={s.scene}>
          <div className={s.orbit} aria-hidden="true">
            <img className={s.prop} src={object} fetchPriority="high" alt="" />
            <i />
            <i />
            <i />
            {charm && <img className={s.charm} src={charm} alt="" />}
          </div>
          <button
            type="button"
            className={s.preview}
            aria-label={t[8]}
            onClick={() => {
              setIndex(0)
              dialog.current.showModal()
            }}
          >
            <Image src={'/' + photo} width={84} height={58} alt={name} />
            <span>{t[8]}</span>
            <Maximize2 size={16} />
          </button>
        </div>
        <div className={s.copy}>
          <nav aria-label={t[7]}>
            <a href={getUrl(locale, '/')} aria-label={t[6]}>
              <House size={16} />
            </a>
            <Chevron size={14} />
            <a href={getUrl(locale, '/products')}>{t[7]}</a>
            <Chevron size={14} />
            <span aria-current="page">{name}</span>
          </nav>
          <div className={s.label} dir="ltr">
            {label}
          </div>
          <h1>{title}</h1>
          <p>{lead}</p>
          <div className={s.actions}>
            <Sales locale={locale} />
            {secondary || (
              <a href={getUrl(locale, '/catalogue')}>
                <BookOpen size={19} />
                {t[4]}
              </a>
            )}
          </div>
        </div>
      </div>
      <nav className={s.shortcuts} aria-label={name}>
        {[ScanLine, Layers, MessageCircleQuestion, LayoutGrid].map((Icon, i) => (
          <a key={i} href={'#' + links[i]}>
            <Icon size={22} />
            {t[i]}
          </a>
        ))}
      </nav>
      {slides?.length > 0 && (
        <div className={s.slides}>
          {slides.map((slide) => (
            <article key={slide.id}>
              {slide.image && (
                <picture>
                  {slide.image_mobile && <source media="(max-width:760px)" srcSet={slide.image_mobile} />}
                  <img src={slide.image} alt={slide.title || name} loading="lazy" />
                </picture>
              )}
              <div>
                <h2>{slide.title}</h2>
                <p>{slide.subtitle}</p>
                {['primary', 'secondary'].map((kind) => {
                  const href = slide[kind + '_button_link']
                  const label = slide[kind + '_button_text']
                  if (!href || !label) return null
                  return (
                    <a
                      key={kind}
                      href={
                        /^(https?:|mailto:|tel:|#)/.test(href) || href.startsWith('/' + locale + '/')
                          ? href
                          : getUrl(locale, '/' + href.replace(/^\/+/, ''))
                      }
                    >
                      {label}
                    </a>
                  )
                })}
              </div>
            </article>
          ))}
        </div>
      )}
      {facts && <div className={s.facts}>{facts}</div>}
      <dialog
        ref={dialog}
        aria-label={name}
        className={s.zoom}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current.close()
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') move(rtl ? -1 : 1)
          if (e.key === 'ArrowLeft') move(rtl ? 1 : -1)
        }}
      >
        <button type="button" aria-label={t[9]} onClick={() => dialog.current.close()}>
          <X />
        </button>
        <img loading="lazy" src={'/' + photos[index]} alt={name} />
        {photos.length > 1 && (
          <div className={s.pager}>
            <button
              type="button"
              aria-label={{ fa: 'تصویر قبلی', en: 'Previous image', ar: 'الصورة السابقة' }[locale]}
              onClick={() => move(-1)}
            >
              {rtl ? <ChevronRight /> : <ChevronLeft />}
            </button>
            <span dir="ltr" aria-live="polite">
              {index + 1} / {photos.length}
            </span>
            <button
              type="button"
              aria-label={{ fa: 'تصویر بعدی', en: 'Next image', ar: 'الصورة التالية' }[locale]}
              onClick={() => move(1)}
            >
              <Chevron />
            </button>
          </div>
        )}
      </dialog>
    </div>
  )
}

export function ProductFAQ({ items, title, intro }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  }
  return (
    <section className={s.faq} id="faq">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }} />
      <div className={s.faqHeading}>
        <img loading="lazy" src="/images/landing/answers.webp" alt="" width={210} height={210} />
        <h2>{title}</h2>
        {intro && <p>{intro}</p>}
      </div>
      <div>
        {items.map(({ q, a }) => (
          <details key={q} name="product-answers">
            <summary>
              {q}
              <Plus size={19} />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

// Keep all copy in the initial HTML, including chapters reached from saved links.
export function Chapters({ items }) {
  const book = useRef(null)
  useEffect(() => {
    function reveal() {
      const chapter = document.getElementById(location.hash.slice(1))
      if (chapter && book.current?.contains(chapter) && chapter.tagName === 'DETAILS') {
        chapter.open = true
        chapter.scrollIntoView({ block: 'start' })
      }
    }
    reveal()
    window.addEventListener('hashchange', reveal)
    return () => window.removeEventListener('hashchange', reveal)
  }, [])
  return (
    <article ref={book} className={s.chapters}>
      {items.map(({ id, title, paragraphs }, index) => (
        <details key={id} id={id} open={index === 0}>
          <summary>
            <h3>
              <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              {title}
              <Plus size={18} />
            </h3>
          </summary>
          {paragraphs.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
        </details>
      ))}
    </article>
  )
}

export function Panorama({ image, children }) {
  return (
    <div className={s.panorama}>
      <Image src={'/' + image + '.webp'} alt="" fill sizes="(max-width:760px) 95vw, 55vw" />
      <div>{children}</div>
    </div>
  )
}

export function Spotlight({ art, children }) {
  return (
    <div className="game-spotlight">
      <div className="game-spotlight-art" aria-hidden="true">
        <img loading="lazy" src={'/images/landing/' + art + '.webp'} width={290} height={260} alt="" />
      </div>
      {children}
    </div>
  )
}

const specSymbols = {
  '📍': MapPin,
  '✓': Check,
  '👥': Users,
  '⏱️': Timer,
  '🧩': Puzzle,
  '⚙️': Settings,
  '🖥️': Monitor,
  '📹': Video,
  '🎭': Drama,
  '✅': BadgeCheck,
  '💺': Armchair,
  '📐': Ruler,
  '✨': Sparkles,
  '👓': Glasses,
  '🔊': Volume2,
  '🛡️': ShieldCheck,
  '🎬': Clapperboard,
  '📺': Tv,
  '💡': Lightbulb,
  '🔧': Wrench,
}
export function SpecIcon({ code }) {
  const Icon = specSymbols[code] || Check
  return <Icon size={22} strokeWidth={1.7} aria-hidden="true" />
}
