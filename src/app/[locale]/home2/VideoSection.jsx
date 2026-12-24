"use client"

import { getUrl } from '@/lib/utils'
import { useRef, useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { FiZap, FiTarget, FiUsers, FiPlay, FiRadio, FiActivity, FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import { siteUrl } from '@/lib/utils'
import './VideoSection.css'

/* ============================================================================
   VIDEO SECTION — "Arena Live" tactical combat-feed redesign (home2)
   The laser-tag footage runs full-bleed behind a cinematic HUD: corner
   brackets, a live status bar, a specs readout and a telemetry panel — the
   AboutSection "dark luxury, zero glassmorphism" language applied to media.
   ============================================================================ */

const POSTER = '/laser-tag-mega-arena.webp'

const VideoSection = ({ locale = 'fa' }) => {
  const sectionRef = useRef(null)
  const [inView, setInView] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)

  // Lazy-mount the heavy video only when the section nears the viewport.
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Respect reduced-motion: hold on the poster frame instead of autoplaying.
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduceMotion(mq.matches)
    sync()
    mq.addEventListener?.('change', sync)
    return () => mq.removeEventListener?.('change', sync)
  }, [])

  const isFa = locale === 'fa'
  const localized = (path) => getUrl(locale, path)

  const c = isFa
    ? {
        badge: 'فناوری انحصاری فان‌تک',
        title: 'هیجان بی‌پایان با تجهیزات لیزرتگ حرفه‌ای',
        lead: 'تجربهٔ بازی اکشن و واقع‌گرایانه با جلیقه‌های ضدضربهٔ بی‌سیم، تفنگ‌های لیزری کالیبره‌شده و هستهٔ مرکزی ثبت لحظه‌ای امتیاز. انتخابی سودآور و پرمخاطب برای شهربازی‌های مدرن و مراکز تفریحی سراسر ایران.',
        specs: [
          { icon: FiRadio, text: 'ارتباط بی‌سیم امن و بدون لگ روی فرکانس اختصاصی' },
          { icon: FiTarget, text: 'سنسورهای فوتودیود میلی‌ثانیه‌ای با بازخورد صوت و ویبره' },
          { icon: FiUsers, text: 'پشتیبانی همزمان تا ۴۸ بازیکن در چند تیم مجزا' },
        ],
        primary: 'مشخصات فنی و قیمت لیزرتگ',
        secondary: 'درخواست دمو حضوری و مشاوره',
        panelKicker: 'تله‌متری آرنا',
        stats: [
          { value: '۱۶+', label: 'سناریوی بازی هوشمند', bars: 5 },
          { value: '۱۲۰۰m²', label: 'پوشش رادیویی یکپارچه', bars: 4 },
          { value: '۹۹.۹٪', label: 'پایداری بدون قطعی', bars: 5 },
          { value: '۲۴ ماه', label: 'گارانتی رسمی کارخانه', bars: 4 },
        ],
        calloutTitle: 'تست و بازدید حضوری در کارخانه یا پروژه',
        calloutSub: 'هماهنگی فوری با کارشناسان فنی برای تست تجهیزات و بررسی نقشهٔ پلان',
      }
    : {
        badge: 'FunTec Exclusive Tech',
        title: 'Limitless Action with Pro Laser Tag Systems',
        lead: 'Immersive tactical gameplay with wireless smart vests, calibrated laser phasers and a real-time synchronized scoring core — a high-traffic, high-margin attraction for modern arcades and entertainment centers.',
        specs: [
          { icon: FiRadio, text: 'Dedicated-frequency wireless link with zero latency' },
          { icon: FiTarget, text: 'Millisecond photodiode sensors with haptic & audio feedback' },
          { icon: FiUsers, text: 'Simultaneous support for up to 48 players across multiple teams' },
        ],
        primary: 'Specs & Pricing',
        secondary: 'Request Demo & Consult',
        panelKicker: 'Arena Telemetry',
        stats: [
          { value: '16+', label: 'Smart game scenarios', bars: 5 },
          { value: '1200m²', label: 'Unified radio range', bars: 4 },
          { value: '99.9%', label: 'System uptime', bars: 5 },
          { value: '24mo', label: 'Factory warranty', bars: 4 },
        ],
        calloutTitle: 'Live on-site demo',
        calloutSub: 'Schedule a live hardware test and floor-plan review with our engineers',
      }
  const videoSchema = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: isFa ? 'نمایش تجهیزات لیزرتگ فان‌تک' : 'FunTec laser tag equipment',
    description: c.lead,
    thumbnailUrl: [`${siteUrl}${POSTER}`],
    uploadDate: '2026-02-16',
    contentUrl: `${siteUrl}/lazertagvid.mp4`,
  }

  const Arrow = isFa ? FiChevronLeft : FiChevronRight

  return (
    <section
      ref={sectionRef}
      className="video-section uni-sec uni-sec--media"
      id="lasertag"
      aria-labelledby="video-section-title"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
      />

      {/* --- Cinematic media stage ---------------------------------------- */}
      <div className="vid-stage" aria-hidden="true">
        <div className="vid-media">
          {inView && !reduceMotion ? (
            <video className="vid-el" poster={POSTER} autoPlay muted loop playsInline preload="none">
              <source src="/lazertagvid.mp4" type="video/mp4" />
            </video>
          ) : (
            <Image src={POSTER} alt="" fill sizes="100vw" className="vid-el" priority={false} />
          )}
        </div>
        <div className="vid-scrim" />
        <div className="vid-sidefade" />
        <div className="vid-scan" />
        <div className="vid-vignette" />
        <span className="vid-bracket vid-bracket--tl" />
        <span className="vid-bracket vid-bracket--tr" />
        <span className="vid-bracket vid-bracket--bl" />
        <span className="vid-bracket vid-bracket--br" />
      </div>
      {/* --- HUD content -------------------------------------------------- */}
      <div className="vid-shell">
        <div className="vid-statusbar" aria-hidden="true">
          <span className="vid-live"><i className="vid-live-dot" />LIVE · ARENA FEED</span>
          <span className="vid-sys">FUNTEC ARENA OS</span>
          <span className="vid-tele">REC ● 12:47 · 60 FPS · SIGNAL ▮▮▮▮▯</span>
        </div>

        <div className="vid-grid">
          <div className="vid-copy">
            <span className="vid-badge"><FiZap className="vid-badge-ico" />{c.badge}</span>
            <h2 id="video-section-title" className="vid-title">{c.title}</h2>
            <p className="vid-lead">{c.lead}</p>

            <ul className="vid-specs">
              {c.specs.map((s, i) => {
                const Ico = s.icon
                return (
                  <li className="vid-spec" key={i}>
                    <span className="vid-spec-idx">{String(i + 1).padStart(2, '0')}</span>
                    <span className="vid-spec-ico"><Ico /></span>
                    <span className="vid-spec-text">{s.text}</span>
                  </li>
                )
              })}
            </ul>

            <div className="vid-actions">
              <Link href={localized('/products/لیزر-تگ')} className="vid-btn vid-btn--primary" prefetch={false}>
                <span>{c.primary}</span>
                <Arrow className="vid-btn-arrow" />
              </Link>
              <Link href={localized('/contact')} className="vid-btn vid-btn--ghost" prefetch={false}>
                <FiPlay className="vid-btn-ico" />
                <span>{c.secondary}</span>
              </Link>
            </div>
          </div>
          <aside className="vid-panel">
            <div className="vid-panel-head">
              <span className="vid-panel-kicker"><FiActivity className="vid-panel-ico" />{c.panelKicker}</span>
              <span className="vid-panel-id">#LZR-4802</span>
            </div>

            <div className="vid-readout">
              {c.stats.map((st, i) => (
                <div className="vid-stat" key={i}>
                  <span className="vid-stat-val">{st.value}</span>
                  <span className="vid-stat-label">{st.label}</span>
                  <span className="vid-stat-bars">
                    {[0, 1, 2, 3, 4].map((b) => (
                      <i key={b} className={b < st.bars ? 'on' : ''} />
                    ))}
                  </span>
                </div>
              ))}
            </div>

            <Link href={localized('/contact')} className="vid-callout" prefetch={false}>
              <span className="vid-callout-ico"><FiPlay /></span>
              <span className="vid-callout-text">
                <span className="vid-callout-title">{c.calloutTitle}</span>
                <span className="vid-callout-sub">{c.calloutSub}</span>
              </span>
              <Arrow className="vid-callout-arrow" />
            </Link>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default VideoSection
