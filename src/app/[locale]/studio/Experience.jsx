'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowLeft, ArrowUpLeft } from 'lucide-react'
import { getUrl } from '@/lib/utils'
import { attractions, buyingNotes } from '../attractions'
import { cover, Sign, Jump, number, copy, Title, Poster } from './Kit'

const albums = [
  ['laser_tag_players', 'laser_tag_equipment_news', 'laser-tag-mega-arena'],
  ['bb1', 'bb2', 'bb3', 'bb4'],
  ['lasermaze', 'laser-maze-detail'],
  ['escape-room-hero', 'escaperoom_lobby', 'escaperoom_control'],
  ['kids-club-softplay'],
  ['ft2', 'ft3'],
  ['horrorzone', 'horror-makeup-actor'],
  ['horrorcinema'],
  ['bil2', 'bil3', 'bil4'],
  ['ta1', 'ta2'],
  [],
]
const intros = [
  'یک بازی تیمی در زمین نورپردازی‌شده، با جلیقه‌های هوشمند، امتیاز زنده و سناریوهای گوناگون برای هر سانس.',
  'رقابت پرتاب توپ با امتیازشمار دیجیتال و حالت‌های متنوع بازی، از تمرین انفرادی تا مسابقه با دوستان.',
  'از میان پرتوهای نور عبور کنید، زمان را شکست دهید و رکوردتان را برای گروه بعدی به جا بگذارید.',
  'از اولین سرنخ تا آخرین قفل، سناریو، دکور و معماها را برای فضای شما طراحی می‌کنیم.',
  'فضایی برای کشف و بازی کودکان با مسیرهای حرکتی، سازه‌های نرم و چیدمان متناسب با گروه سنی.',
  'یک زمین نورانی تعاملی که با هر قدم تغییر می‌کند و بازیکنان را به چالش سرعت و هماهنگی دعوت می‌کند.',
  'با دکور سینمایی، نور و صدا، مسیر قدم‌زدن را به یک تجربهٔ گروهی پرتعلیق تبدیل کنید.',
  'تماشای گروهی با صندلی‌های متحرک و افکت‌های هماهنگ با تصویر برای یک تجربهٔ چندحسی.',
  'تجربهٔ کوچک یک کار بزرگ برای کودکان در فضایی مناسب بازی‌های کوتاه و نوبتی.',
  'مسابقهٔ آرکید چهارنفره با نمایش امتیاز هر بازیکن و امکان رقابت هم‌زمان در یک دستگاه.',
  'یک بازی تعاملی برای تجربهٔ نقش آتش‌نشان که دقت، سرعت عمل و همکاری را به چالش می‌کشد.',
]
export default function Experience({ current: a, locale, children }) {
  const [photo, select] = useState(0)
  if (!a) return children
  const i = attractions.indexOf(a),
    label = a[locale]
  const photos = [...new Set([cover(a), a.image, ...albums[i].map((x) => '/' + x + '.webp')])]
  const move = (n) => select((photo + n + photos.length) % photos.length)
  return (
    <div className="r-experience" style={{ '--paint': a.color }}>
      <div className="r-bound r-crumb">
        <Link href={getUrl(locale, '/')}>FunTec</Link> /{' '}
        <Link href={getUrl(locale, '/products')}>{copy(locale, 'محصولات', 'Products', 'المنتجات')}</Link>{' '}
        / {label}
      </div>
      <section className="r-bound r-lead">
        <div>
          <Sign>
            FUNTEC　/　{number(i + 1)}　/　{a.en.toUpperCase()}
          </Sign>
          <h1 className="r-display">{label}</h1>
          <p>{locale === 'fa' ? intros[i] : a.en}</p>
          <div className="r-actions">
            <Jump href={getUrl(locale, '/contact')}>
              {copy(locale, 'مشاوره و قیمت', 'Get a quote', 'طلب السعر')}
            </Jump>
            <a href="#specs">{copy(locale, 'معرفی کامل', 'Explore', 'التفاصيل')} ↓</a>
          </div>
        </div>
        <figure className="r-gallery">
          <img key={photo} src={photos[photo]} alt={label + ' ' + (photo + 1)} fetchPriority="high" />
          {photos.length > 1 && (
            <div dir="ltr">
              <button aria-label="Previous" onClick={() => move(-1)}>
                <ArrowLeft />
              </button>
              <span>
                {number(photo + 1)} / {number(photos.length)}
              </span>
              <button aria-label="Next" onClick={() => move(1)}>
                <ArrowRight />
              </button>
            </div>
          )}
        </figure>
      </section>
      <div className="r-railnav">
        <div className="r-bound">
          <strong>{label}</strong>
          <a href="#specs">{copy(locale, 'مشخصات', 'Details', 'مواصفات')}</a>
          {i === 0 && <a href="#packages">{copy(locale, 'پکیج‌ها', 'Packages', 'الباقات')}</a>}
          {locale === 'fa' && <a href="#purchase">راهنمای خرید</a>}
          <Link href={getUrl(locale, '/catalogue')}>
            {copy(locale, 'کاتالوگ', 'Catalogue', 'الكتالوج')}
          </Link>
          <Link href={getUrl(locale, '/contact')}>
            {copy(locale, 'تماس', 'Contact', 'اتصل بنا')} <ArrowUpLeft size={17} />
          </Link>
        </div>
      </div>
      <div className="r-chapters" id="specs">
        {children}
      </div>
      {locale === 'fa' && (
        <aside id="purchase" className="r-buy">
          <div className="r-bound">
            <h2>پیش از خرید {label}</h2>
            <p>{buyingNotes[a.slug]}</p>
            <Jump href="/fa/contact">مشاوره و استعلام قیمت</Jump>
          </div>
        </aside>
      )}
      <section className="r-bound r-block">
        <Title tag="MORE GAMES" title={copy(locale, 'بازی‌های دیگر', 'More games', 'ألعاب أخرى')} />
        <div className="r-grid">
          {[1, 2, 3, 4].map((n) => {
            const j = (i + n) % attractions.length
            return <Poster key={j} index={j} a={attractions[j]} locale={locale} />
          })}
        </div>
      </section>
    </div>
  )
}
