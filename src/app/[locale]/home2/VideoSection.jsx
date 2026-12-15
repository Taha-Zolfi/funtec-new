'use client'

import { useRef, useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import {
  FiZap,
  FiTarget,
  FiUsers,
  FiPlay,
  FiRadio,
  FiActivity,
  FiChevronLeft,
  FiChevronRight,
} from 'react-icons/fi'
import { siteUrl, getUrl } from '@/lib/utils'

/* ============================================================================
   VIDEO SECTION — "Arena Live" tactical combat-feed redesign (home2)
   The laser-tag footage runs full-bleed behind a cinematic HUD: corner
   brackets, a live status bar, a specs readout and a telemetry panel — the
   AboutSection "dark luxury, zero glassmorphism" language applied to media.
   ============================================================================ */

const POSTER = '/laser-tag-mega-arena.webp'

const VideoSection = ({ locale = 'fa' }) => {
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

  return (
    <section className="r-cinema r-block" id="video">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }}
      />
      <div className="r-bound r-split">
        <div>
          <Sign>{c.badge}</Sign>
          <h2>{c.title}</h2>
          <p>{c.lead}</p>
          <ul>
            {c.specs.map((s) => (
              <li key={s.text}>{s.text}</li>
            ))}
          </ul>
          <div className="r-actions">
            <Jump href={localized('/products/لیزر-تگ')}>{c.primary}</Jump>
            <Link href={localized('/contact')}>{c.secondary}</Link>
          </div>
        </div>
        <div>
          <video controls playsInline preload="none" poster={POSTER} src="/lazertagvid.mp4" />
          <aside aria-label={c.panelKicker}>
            {c.stats.map((st) => (
              <div key={st.label}>
                <strong>{st.value}</strong>
                {st.label}
              </div>
            ))}
          </aside>
          <Link href={localized('/contact')}>
            {c.calloutTitle} ← {c.calloutSub}
          </Link>
        </div>
      </div>
    </section>
  )
}
export default VideoSection
import { Sign, Jump } from '../studio/Kit'
