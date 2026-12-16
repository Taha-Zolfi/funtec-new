'use client'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowUpLeft,
  ChevronLeft,
  ChevronRight,
  Gamepad2,
  Rotate3D,
  X,
  Zap,
  MoveHorizontal,
} from 'lucide-react'
import Link from 'next/link'
import { copy, number, cover } from '../studio/Kit'
import { attractions } from '../attractions'
import { getUrl } from '@/lib/utils'

export function Viewer({ locale }) {
  const dialog = useRef(),
    canvas = useRef(),
    model = useRef(null)
  const [open, setOpen] = useState(false),
    [status, setStatus] = useState('loading')
  const tr = (...v) => copy(locale, ...v)
  useEffect(() => {
    if (!open) return
    let live = true
    setStatus('loading')
    import('./Cabinet')
      .then(({ cabinet }) => {
        if (!live) return
        model.current = cabinet(canvas.current)
        setStatus('ready')
      })
      .catch(() => {
        if (live) setStatus('fallback')
      })
    return () => {
      live = false
      model.current?.dispose()
      model.current = null
    }
  }, [open])
  return (
    <>
      <button
        className="am-view"
        onClick={() => {
          setOpen(true)
          dialog.current.showModal()
        }}
      >
        <Rotate3D />
        {tr('نمای سه‌بعدی', 'Explore in 3D', 'عرض ثلاثي الأبعاد')}
      </button>
      <dialog
        ref={dialog}
        className="am-dialog"
        aria-label="3D Arcade"
        onClose={() => setOpen(false)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft' || e.key === 'ArrowRight')
            model.current?.turn(e.key === 'ArrowLeft' ? -0.3 : 0.3)
        }}
      >
        <button aria-label="Close" className="am-close" onClick={() => dialog.current.close()}>
          <X />
        </button>
        <strong>{tr('بسکتبال آرکید', 'Arcade Basketball', 'كرة السلة')}</strong>
        <p>{tr('مدل نمایشی', 'Concept model', 'نموذج توضيحي')}</p>
        {open && <canvas ref={canvas} hidden={status === 'fallback'} />}
        {status === 'loading' && (
          <span className="am-loading">{tr('در حال ساخت صحنه…', 'Loading…', 'جار التحميل…')}</span>
        )}
        {status === 'ready' && (
          <>
            <p>
              <MoveHorizontal size={18} />{' '}
              {tr('برای چرخاندن دستگاه بکشید', 'Drag to rotate', 'اسحب للتدوير')}
            </p>
            <div className="am-shoot">
              <button aria-label="Rotate right" onClick={() => model.current?.turn(0.36)}>
                <ChevronRight />
              </button>
              <button className="am-action" onClick={() => model.current?.shoot()}>
                {tr('پرتاب توپ', 'Shoot', 'ارم الكرة')} <Zap size={17} />
              </button>
              <button aria-label="Rotate left" onClick={() => model.current?.turn(-0.36)}>
                <ChevronLeft />
              </button>
            </div>
          </>
        )}
        {status === 'fallback' && (
          <>
            <img src="/basketball-hero.webp" alt="" />
            <p>{tr('نمای سه‌بعدی در این مرورگر فعال نیست.', '3D unavailable', 'العرض غير متاح')}</p>
          </>
        )}
        <Link href={getUrl(locale, '/products/بسکتبال-شهربازی')}>
          {tr('مشخصات محصول', 'View specs', 'التفاصيل')} <ArrowUpLeft size={17} />
        </Link>
      </dialog>
    </>
  )
}

export function Intro({ locale, slides }) {
  const tr = (...v) => copy(locale, ...v)
  return (
    <section className="am-intro">
      <div className="am-wrap am-stage">
        <div className="am-copy">
          <div className="am-eyebrow">
            <Gamepad2 size={23} />
            {tr(
              'طراحی و تولید تجهیزات شهربازی',
              'Arcade equipment manufacturer',
              'تصميم وتصنيع معدات الملاهي',
            )}
          </div>
          <h1>
            {locale === 'fa' ? (
              <>
                شهربازی
                <br />
                <em>نسل جدید</em>
              </>
            ) : (
              tr('', 'Next-gen arcade', 'جيل جديد من الملاهي')
            )}
          </h1>
          <p>
            {tr(
              'از اولین طرح تا روشن شدن دستگاه‌ها، فان‌تک برای ساخت و راه‌اندازی شهربازی کنار شماست.',
              slides[0].subtitle,
              slides[0].subtitle,
            )}
          </p>
          <div className="am-actions">
            <a className="am-action" href="#discover">
              {tr('کشف بازی‌ها', 'Explore games', 'استكشف الألعاب')}
              <ArrowLeft />
            </a>
            <Link href={slides[0].primary_button_link}>
              {tr('لیست قیمت ۱۴۰۵', 'Products', 'المنتجات')}
              <ArrowUpLeft size={19} />
            </Link>
          </div>
        </div>
        <figure className="am-machine">
          <img
            alt={tr('طرح مفهومی بسکتبال شهربازی', 'Arcade concept', 'تصميم توضيحي')}
            src="/studio/dunk.webp"
            width="1254"
            height="1254"
            fetchPriority="high"
          />
          <Viewer locale={locale} />
        </figure>
      </div>
      <div className="am-tape">
        <div className="am-wrap">
          {attractions.slice(0, 7).map((a) => (
            <Link href={getUrl(locale, '/products/' + a.slug)} key={a.slug}>
              {a[locale]}
              <Zap size={22} fill="currentColor" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ArcadeLibrary({ locale, slides }) {
  const [active, setActive] = useState(0),
    shelf = useRef(null)
  const move = (n) =>
    shelf.current.scrollBy({
      left: n * (shelf.current.firstChild.offsetWidth + 20) * (locale === 'en' ? 1 : -1),
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  const t = (...v) => copy(locale, ...v)
  const slide = slides[active]
  const [touch, setTouch] = useState(null)
  const choose = (i) => setActive((i + slides.length) % slides.length)
  const local = (url) =>
    url?.startsWith('/') && !/^\/(fa|ar|en)\//.test(url) ? getUrl(locale, url) : url
  return (
    <section className="am-wrap am-library" id="discover">
      <div className="am-heading">
        <h2>{t('انتخاب بازی', 'Game select', 'اختيار اللعبة')}</h2>
        <Link href={getUrl(locale, '/products')}>
          {t('همه محصولات', 'All products', 'كل المنتجات')} <ArrowLeft />
        </Link>
      </div>
      <div ref={shelf} className="am-shelf">
        {attractions.map((a, i) => (
          <Link
            prefetch={false}
            key={a.slug}
            href={getUrl(locale, '/products/' + a.slug)}
            style={{ '--tint': a.color }}
          >
            <img src={i === 1 ? '/studio/dunk.webp' : cover(a)} alt="" loading="lazy" />
            <small dir="ltr">
              {number(i + 1)}　/　{a.en}
            </small>
            <h3>
              {a[locale]}
              <ArrowUpLeft />
            </h3>
          </Link>
        ))}
      </div>
      <div className="am-skip">
        <button aria-label="Previous games" onClick={() => move(-1)}>
          <ChevronRight />
        </button>
        <button aria-label="More games" onClick={() => move(1)}>
          <ChevronLeft />
        </button>
      </div>
      <div
        className="am-index"
        onTouchStart={(e) => setTouch(e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const d = e.changedTouches[0].clientX - touch
          if (Math.abs(d) > 60) choose(active + Math.sign(d))
        }}
      >
        <div className="am-feature" key={active}>
          <img src={slide.image} alt="" loading="lazy" />
          <div>
            <small dir="ltr">FUNTEC　/　{number(active + 1)}</small>
            <h3>{slide.title}</h3>
            <p>{slide.subtitle}</p>
            {['primary', 'secondary'].map(
              (k) =>
                slide[k + '_button_link'] && (
                  <Link key={k} href={local(slide[k + '_button_link'])}>
                    {slide[k + '_button_text']} <ArrowUpLeft size={17} />
                  </Link>
                ),
            )}
          </div>
        </div>
        <div className="am-pager" dir="ltr">
          <button aria-label="Previous" onClick={() => choose(active - 1)}>
            <ChevronLeft />
          </button>
          {slides.map((s, i) => (
            <button
              key={s.id}
              aria-label={s.title}
              aria-pressed={i === active}
              onClick={() => choose(i)}
            />
          ))}
          <button aria-label="Next" onClick={() => choose(active + 1)}>
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  )
}
