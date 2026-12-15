'use client'
import { useRef, useEffect, useState } from 'react'
import { ArrowUp, Pause, Play } from 'lucide-react'
import { copy } from '../studio/Kit'

export default function LandingMotion({ locale }) {
  const root = useRef(null)
  const [quiet, setQuiet] = useState(false)
  useEffect(() => {
    const page = root.current.closest('.park')
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    function sync() {
      setQuiet(preference.matches)
    }
    sync()
    preference.addEventListener('change', sync)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (target.matches('.r-hero')) {
            page.classList.toggle('away', !isIntersecting)
            continue
          }
          if (isIntersecting) {
            target.classList.add('arrived')
            observer.unobserve(target)
          }
        }
      },
      { rootMargin: '0px 0px -4% 0px' },
    )
    page
      .querySelectorAll(
        '.r-hero,.r-cinema .r-split,.about-pillars-grid,.about-stats-strip,.guide-columns,.r-title,.products-header,.r-journal,.faq-header-v2,.seo-feature,.seo-steps,.seo-block-head,.contact-blocks-wrapper',
      )
      .forEach((el) => observer.observe(el))
    return () => {
      observer.disconnect()
      preference.removeEventListener('change', sync)
    }
  }, [])
  useEffect(() => {
    root.current.closest('.park').classList.toggle('quiet', quiet)
  }, [quiet])
  const label = quiet
    ? copy(locale, 'فعال کردن حرکت', 'Enable motion', 'تشغيل الحركة')
    : copy(locale, 'توقف حرکت', 'Pause motion', 'إيقاف الحركة')
  return (
    <div ref={root} className="park-controls">
      <button
        type="button"
        className="park-pause"
        title={label}
        aria-label={label}
        onClick={() => setQuiet(!quiet)}
      >
        {quiet ? <Play size={14} /> : <Pause size={14} />}
      </button>
      <a
        className="park-top"
        href="#park-top"
        aria-label={copy(locale, 'بازگشت به بالا', 'Back to top', 'العودة للأعلى')}
      >
        <ArrowUp size={20} />
      </a>
      <div className="park-progress" aria-hidden="true" />
    </div>
  )
}
