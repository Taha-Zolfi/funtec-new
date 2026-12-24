import Image from 'next/image'
import Photo from './Photo'
import { ArrowLeft, ArrowRight, BookOpen, Eye } from 'lucide-react'
import { getUrl, articlePath } from '@/lib/utils'
import { getNewsData } from '@/lib/data'
import { getCustomNewsSync, HARDCODED_NEWS_SLUGS } from '@/lib/staticContent'
import s from './landing.module.css'

const arabic = {
  'راهنمای-راه-اندازی-اتاق-فرار': 'دليل تجهيز غرفة الهروب والتكاليف والمعدات',
  'سود-لیزرتگ-تجهیزات': 'إيرادات مركز ليزر تاغ وكيفية اختيار المعدات',
  'تجهیزات-مدرن-شهربازی': 'متاهة الليزر وسينما الرعب في مدن الملاهي الحديثة',
  'لیست-قیمت-تجهیزات-شهربازی-1405': 'قائمة أسعار معدات الملاهي والاستشارات المجانية',
  'هزینه-راه-اندازی-شهربازی-سرپوشیده': 'تكلفة إنشاء مدينة ملاهٍ داخلية ودراسة الجدوى',
}

async function latest(locale) {
  const fallback = getCustomNewsSync(locale)
  let items = fallback
  if (process.env.DATABASE_URL) {
    try {
      items = await getNewsData({ locale })
    } catch (error) {
      console.warn('Using bundled FunTec articles', error.message)
    }
  }
  const selected = new Map()
  for (const article of [...items, ...fallback]) {
    const { slug, title } = article
    if (!slug || !title || selected.has(slug)) continue
    const base = fallback.find((item) => item.slug === slug)
    const translate = locale === 'ar' && arabic[slug] && title === base?.title
    selected.set(slug, {
      ...article,
      title: translate ? arabic[slug] : title,
      excerpt: translate
        ? 'تعرّف على مراحل الترخيص واختيار الموقع وكتابة السيناريو وتقدير تكاليف تجهيز غرفة الهروب.'
        : article.excerpt,
      image: article.image || base?.image || '/seo-hero.webp',
    })
    if (selected.size === 5) break
  }
  return [...selected.values()]
}

export default async function News({ locale, news }) {
  const Arrow = locale === 'en' ? ArrowRight : ArrowLeft
  const articles = await latest(locale)
  const categories = {
    fa: ['اتاق فرار', 'لیزرتگ', 'فناوری بازی', 'قیمت تجهیزات', 'سرمایه‌گذاری'],
    en: ['Escape rooms', 'Laser tag', 'Technology', 'Equipment prices', 'Investment'],
    ar: ['غرف الهروب', 'ليزر تاغ', 'التقنية', 'أسعار المعدات', 'الاستثمار'],
  }
  return (
    <section id="news" className={s.section} aria-labelledby="news-heading">
      <div className={s.wrap}>
        <div className={s.mast}>
          <div>
            <div className={s.kicker}>
              <BookOpen size={16} />
              {news.badge}
            </div>
            <h2 id="news-heading">{news.title}</h2>
            <p>{news.subtitle}</p>
          </div>
          <div aria-hidden="true" className={s.bulletin}>
            <Image
              fetchPriority="low"
              width={290}
              height={290}
              src="/images/landing/bulletin.webp"
              alt=""
              unoptimized
            />
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className={s.journal}>
          {articles.map(({ slug, image, title, excerpt, category, created_at, views }, i) => {
            // Bundled items have synthetic timestamps and view counts.
            const live = !HARDCODED_NEWS_SLUGS.includes(slug)
            return (
              <article key={slug}>
                <a href={articlePath(HARDCODED_NEWS_SLUGS.includes(slug) ? 'fa' : locale, slug)}>
                  <div className={s.crop}>
                    <Photo
                      src={image}
                      fetchPriority="low"
                      alt=""
                      width={840}
                      height={490}
                      sizes={i === 0 ? '(max-width: 900px) 92vw, 46vw' : '(max-width: 900px) 44vw, 24vw'}
                      unoptimized={!image.startsWith('/') || image.startsWith('/api/')}
                    />
                  </div>
                  <div className={s.byline}>
                    <div className={s.meta}>
                      {category || categories[locale][HARDCODED_NEWS_SLUGS.indexOf(slug)] || news.category}
                      {live && created_at && (
                        <time dateTime={created_at}>{new Date(created_at).toLocaleDateString(locale)}</time>
                      )}
                      {live && views > 0 && (
                        <span>
                          <Eye size={14} />
                          {views}
                        </span>
                      )}
                    </div>
                    {i !== 0 && (
                      <span className={s.go}>
                        <Arrow />
                      </span>
                    )}
                  </div>
                  <div>
                    <h3>{title}</h3>
                    {i === 0 && (
                      <>
                        <p>{excerpt}</p>
                        <span className={s.more}>
                          {news.readMore}
                          <Arrow />
                        </span>
                      </>
                    )}
                  </div>
                </a>
              </article>
            )
          })}
        </div>
        <div className={s.center}>
          <a className={s.outline} href={getUrl(locale, '/blog')}>
            {news.viewAll}
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  )
}
