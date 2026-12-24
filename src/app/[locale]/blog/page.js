import { notFound } from 'next/navigation'
import { ArrowUp, ArrowUpLeft, ArrowUpRight, ChevronLeft, ChevronRight, House } from 'lucide-react'
import { getCatalogue } from '@/lib/catalogue'
import { serializeJsonLd } from '@/lib/serializeJsonLd'
import { getUrl, siteUrl } from '@/lib/utils'
import { copy } from '../_landing/copy'
import Header from '../_landing/Header'
import base from '../_landing/landing.module.css'
import { getArticles } from './articles'
import Archive from './Archive'
import { labels } from './copy'
import s from './blog.module.css'

// Populate the CMS cache on the running site, never from the offline CI build.
export const dynamic = 'force-dynamic'
export const viewport = { themeColor: '#04081a' }

const address = locale => siteUrl + getUrl(locale, '/blog')

export async function generateMetadata({ params, searchParams }) {
  const { locale } = await params
  if (!Object.hasOwn(labels, locale)) notFound()
  const t = labels[locale]
  const canonical = address(locale)
  const { title, description } = t
  const images = [{ url: '/images/blog/cover.jpg', width: 1200, height: 630, alt: t.image }]
  const { q, topic, sort } = await searchParams
  return {
    title: { absolute: title },
    description,
    robots: { index: !(q || topic || sort), follow: true, googleBot: { 'max-image-preview': 'large' } },
    alternates: {
      canonical,
      languages: { fa: address('fa'), en: address('en'), ar: address('ar'), 'x-default': address('fa') },
    },
    openGraph: {
      title, description, images, type: 'website', siteName: 'FunTec', url: canonical,
      locale: { fa: 'fa_IR', en: 'en_US', ar: 'ar_SA' }[locale],
    },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}

function schema(locale, articles) {
  const url = address(locale)
  const t = labels[locale]
  const home = siteUrl + getUrl(locale, '/')
  const breadcrumb = {
    '@type': 'BreadcrumbList',
    '@id': url + '#breadcrumb',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: copy[locale].nav.home, item: home },
      { '@type': 'ListItem', position: 2, name: copy[locale].news, item: url },
    ],
  }
  const collection = {
    '@type': 'CollectionPage',
    '@id': url + '#page',
    url,
    name: copy[locale].news,
    description: t.description,
    inLanguage: locale,
    image: siteUrl + '/images/blog/cover.jpg',
    publisher: { '@type': 'Organization', name: t.brand, url: home },
    breadcrumb: { '@id': breadcrumb['@id'] },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: articles.length,
      itemListElement: articles.map(({ href, title }, index) => ({
        '@type': 'ListItem', position: index + 1, url: siteUrl + href, name: title,
      })),
    },
  }
  return { '@context': 'https://schema.org', '@graph': [breadcrumb, collection] }
}

export default async function BlogPage({ params, searchParams }) {
  const { locale } = await params
  if (!Object.hasOwn(labels, locale)) notFound()
  const { q, topic, sort } = await searchParams
  const t = labels[locale]
  const { nav, news, featured, skip } = copy[locale]
  const products = getCatalogue(locale)
  const articles = await getArticles(locale)
  const url = path => getUrl(locale, path)
  const english = locale === 'en'
  const Arrow = english ? ArrowUpRight : ArrowUpLeft
  const Chevron = english ? ChevronRight : ChevronLeft

  return (
    <div id="top" className={base.page} dir={english ? 'ltr' : 'rtl'}>
      <link rel="preload" href="/fonts/YekanBakh-Black.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      {!(q || topic || sort) && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema(locale, articles)) }} />
      )}
      <a className={base.skip} href="#main">{skip}</a>
      <Header nav={nav} locale={locale} featured={featured} currentPath="/blog"
        products={[products[0], products[1], products[2], products[6]]} />
      <main className={s.main} id="main">
        <Archive locale={locale} items={articles} initialQuery={typeof q === 'string' ? q : ''}
          initialTopic={topic} initialSort={sort}>
          <nav aria-label={news} className={s.trail}>
            <a href={url('/')}><House size={16} />{nav.home}</a>
            <Chevron size={15} />
            <span aria-current="page">{news}</span>
          </nav>
          <h1>{english ? <><strong>{t.brand}</strong> {t.heading}</> : <>{t.heading} <strong>{t.brand}</strong></>}</h1>
          <p>{t.intro}</p>
        </Archive>
        <aside className={s.more}>
          <div className={s.wrap}>
            <h2>{t.next}</h2>
            <a href={url('/products')}>{t.products}<Arrow size={19} /></a>
            <a href={url('/contact')}>{t.contact}<Arrow size={19} /></a>
            <a href="#top" aria-label={t.top} title={t.top}><ArrowUp size={22} /></a>
          </div>
        </aside>
      </main>
    </div>
  )
}
