import Image from 'next/image'
import {
  ArrowDown,
  ArrowUp,
  ArrowUpLeft,
  ArrowUpRight,
  Calculator as CalculatorIcon,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Clock3,
  House,
} from 'lucide-react'
import { getCatalogue } from '@/lib/catalogue'
import { serializeJsonLd } from '@/lib/serializeJsonLd'
import { getUrl } from '@/lib/utils'
import { videoPosterUrl } from '@/lib/staticContent'
import NewsPageVisualShell from '@/app/admin/components/NewsPageVisualShell'
import { copy } from '../../_landing/copy'
import Header from '../../_landing/Header'
import base from '../../_landing/landing.module.css'
import { labels } from '../../blog/copy'
import { readPost, schema, metadata } from '../post'
import { Actions, Contact, Contents } from '../Reader'
import Story from '../Story'
import Artwork, { Prop } from '../Artwork'
import { editions } from '../editions'
import FeatureArticle from '../features/FeatureArticle'
import press from '../post.module.css'
import custom from '../guide.module.css'

// Do not bake empty CI database responses into the article or the related links.
export const dynamic = 'force-dynamic'
export const viewport = { themeColor: '#04081a' }

const words = {
  fa: {
    minute: 'دقیقه مطالعه',
    contents: 'در این مقاله',
    related: 'به خواندن ادامه دهید',
    share: 'اشتراک‌گذاری',
    copied: 'پیوند کپی شد',
    save: 'ذخیره مقاله',
    saveOn: 'مقاله ذخیره شد',
    saveOff: 'ذخیره حذف شد',
    like: 'پسندیدن',
    likeOn: 'پسندیدید',
    likeOff: 'پسند حذف شد',
    updated: 'به‌روزرسانی',
    published: 'انتشار',
    catalogue: 'کاتالوگ محصولات',
  },
  en: {
    minute: 'min read',
    contents: 'In this article',
    related: 'Keep reading',
    share: 'Share article',
    copied: 'Link copied',
    save: 'Save article',
    saveOn: 'Saved',
    saveOff: 'Removed',
    like: 'Like',
    likeOn: 'Liked',
    likeOff: 'Like removed',
    updated: 'Updated',
    published: 'Published',
    catalogue: 'Product catalogue',
  },
  ar: {
    minute: 'دقائق للقراءة',
    contents: 'في هذا المقال',
    related: 'تابع القراءة',
    share: 'شارك المقال',
    copied: 'تم نسخ الرابط',
    save: 'حفظ المقال',
    saveOn: 'تم الحفظ',
    saveOff: 'تمت إزالة الحفظ',
    like: 'أعجبني',
    likeOn: 'أعجبك',
    likeOff: 'تمت إزالة الإعجاب',
    updated: 'تحديث',
    published: 'نشر',
    catalogue: 'دليل المنتجات',
  },
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params
  return metadata(await readPost(locale, slug))
}

function Headline({ title, highlight }) {
  const start = highlight ? title.indexOf(highlight) : -1
  if (start === -1) return title
  return (
    <>
      {title.slice(0, start)}
      <em>{highlight}</em>
      {title.slice(start + highlight.length)}
    </>
  )
}

function Cover({ src, alt, hero }) {
  const original = !src.startsWith('/') || src.startsWith('/api/')
  return (
    <Image
      src={src}
      alt={alt}
      fill
      unoptimized={original}
      preload={hero}
      sizes={hero ? '(max-width: 760px) 100vw, 65vw' : '(max-width: 760px) 34vw, 220px'}
    />
  )
}

export default async function PostPage({ params }) {
  const { locale, slug } = await params
  const post = await readPost(locale, slug)
  if (post.feature) return <FeatureArticle post={post} />
  const { guide, image, title, video, category, excerpt, minutes, topic, toc } = post
  const edition = guide && editions[guide.edition]
  const s = guide ? custom : press
  const { nav, news, featured, skip } = copy[locale]
  const t = labels[locale]
  const l = words[locale]
  const url = (path) => getUrl(locale, path)
  const archive = url('/blog')
  const english = locale === 'en'
  const Chevron = english ? ChevronRight : ChevronLeft
  const Arrow = english ? ArrowUpRight : ArrowUpLeft
  const date = post.modified || post.published
  const products = getCatalogue(locale)
  const shortcut = post.sections?.find((section) => section.id === edition?.jump)
  const ActionIcon = ['calculator', 'payback', 'sessions'].includes(shortcut?.id) ? CalculatorIcon : ArrowDown
  const product =
    guide?.primaryProduct ||
    (guide?.product
      ? { href: '/products/' + guide.product, label: guide.product.replaceAll('-', ' ') }
      : null)

  const page = (
    <div id="top" className={base.page} dir={english ? 'ltr' : 'rtl'}>
      <link
        rel="preload"
        href="/fonts/YekanBakh-Black.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema(post)) }}
      />
      <a className={base.skip} href="#content">
        {skip}
      </a>
      <Header
        locale={locale}
        nav={nav}
        featured={featured}
        currentPath={'/news/' + encodeURIComponent(post.slug)}
        languagePaths={post.languagePaths}
        products={[products[0], products[1], products[2], products[6]]}
      />
      <main
        className={s.main}
        data-edition={guide?.edition}
        style={edition && { '--accent': edition.color, '--glow': edition.light }}
      >
        <article id="post">
          <header className={s.hero} data-press={!guide}>
            {!guide && (
              <div className={s.art}>
                <Cover src={image} alt={post.alt} hero />
              </div>
            )}
            <div className={s.wrap}>
              <div className={s.head}>
                <nav className={s.trail} aria-label={news}>
                  <a href={url('/')} aria-label={nav.home}>
                    <House size={17} />
                  </a>
                  <Chevron size={15} />
                  <a href={archive}>{news}</a>
                  <Chevron size={15} />
                  <a href={archive + '?topic=' + topic}>{category}</a>
                </nav>
                <h1 data-long={title.length > 53}>
                  <Headline
                    title={title}
                    highlight={guide?.highlight || (title.includes('؛') ? title.split('؛')[0] + '؛' : '')}
                  />
                </h1>
                {excerpt && <p>{excerpt}</p>}
                <div className={s.meta}>
                  <a rel="author" href={url('/about')}>
                    {t.brand}
                  </a>
                  <span>
                    <Clock3 />
                    {minutes.toLocaleString(locale)} {l.minute}
                  </span>
                  {date && (
                    <time dateTime={date} title={post.modified ? l.updated : l.published}>
                      <CalendarDays />
                      {new Date(date).toLocaleDateString(locale, {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                        timeZone: 'Asia/Tehran',
                      })}
                    </time>
                  )}
                </div>
                <div className={s.buttons}>
                  <a className={s.primary} href={shortcut ? '#' + shortcut.id : '#content'}>
                    {shortcut ? edition.action : t.read}
                    <ActionIcon size={20} />
                  </a>
                  <Actions custom={!!guide} title={title} link={post.canonical} labels={l} like={!guide} />
                </div>
              </div>
              {guide && (
                <Artwork edition={edition}>
                  <Cover src={image} alt={post.alt} hero />
                </Artwork>
              )}
            </div>
          </header>
          <div className={s.reading} id="content" tabIndex={-1}>
            <Contents custom={!!guide} items={toc} label={l.contents} />
            <div className={s.prose}>
              {video && (
                <video
                  aria-label={title}
                  src={video}
                  poster={videoPosterUrl(video)}
                  controls
                  playsInline
                  preload="none"
                />
              )}
              <Story icon={edition?.icon} sections={post.sections} html={post.html} />
            </div>
          </div>
        </article>
        <aside className={s.end}>
          {guide && <Prop name="concierge" className={s.advisor} />}
          <div>
            <h2>
              {guide?.cta?.title ||
                edition?.next ||
                (locale === 'fa' ? 'برای خرید تجهیزات مشاوره می‌خواهید؟' : t.next)}
            </h2>
            {guide?.cta?.text && <p>{guide.cta.text}</p>}
            <div className={s.buttons}>
              <Contact custom={!!guide} locale={locale}>
                {t.contact}
              </Contact>
              <a href={product ? '/fa' + product.href : url('/products')}>
                {product?.label || t.products}
                <Arrow size={18} />
              </a>
              <a href={url('/catalogue')}>
                {l.catalogue}
                <Arrow size={18} />
              </a>
            </div>
          </div>
        </aside>
        <section className={s.related}>
          <div>
            <h2>{l.related}</h2>
            <a href={archive}>
              {news}
              <Arrow size={20} />
            </a>
          </div>
          <div>
            {post.related.map((item) => (
              <a key={item.href} href={item.href} hrefLang={item.language}>
                <div>
                  <Cover src={item.image} alt="" />
                </div>
                <div>
                  <span>
                    {t.categories[item.topic]}
                    {item.language !== locale && ' · ' + t.persian}
                  </span>
                  <h3>{item.title}</h3>
                </div>
                {guide && <Arrow size={22} />}
              </a>
            ))}
          </div>
          <a href="#top">
            {t.top}
            <ArrowUp size={18} />
          </a>
        </section>
      </main>
    </div>
  )
  return guide?.gallery || (guide && !process.env.DATABASE_URL) ? (
    page
  ) : (
    <NewsPageVisualShell slug={post.slug} locale={locale}>
      {page}
    </NewsPageVisualShell>
  )
}
