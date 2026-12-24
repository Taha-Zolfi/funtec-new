import { notFound } from 'next/navigation'
import { getCatalogue } from '@/lib/catalogue'
import { getProductsData } from '@/lib/data'
import { serializeJsonLd } from '@/lib/serializeJsonLd'
import { siteUrl, getUrl } from '@/lib/utils'
import { copy } from '../_landing/copy'
import Header from '../_landing/Header'
import base from '../_landing/landing.module.css'
import { faqs } from './guide'
import { labels } from './copy'
import Products from './Products'

export const revalidate = 3600
export const viewport = { themeColor: '#060711' }
export function generateStaticParams() {
  return Object.keys(labels).map((locale) => ({ locale }))
}

const path = '/products'
const address = (locale) => siteUrl + getUrl(locale, path)
export async function generateMetadata({ params }) {
  const { locale } = await params
  if (!Object.hasOwn(labels, locale)) notFound()
  const title = {
    fa: 'خرید تجهیزات شهربازی و دستگاه بازی گروهی | قیمت کارخانه',
    en: 'Amusement Park Equipment & Group Games | Product Catalogue',
    ar: 'معدات الملاهي والألعاب الجماعية | كتالوج المنتجات',
  }[locale]
  const description = labels[locale].intro
  const images = [{ url: '/laser-tag-profit-hero.webp', width: 1408, height: 768, alt: labels[locale].title }]
  return {
    title,
    description,
    robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large' } },
    alternates: {
      canonical: address(locale),
      languages: { fa: address('fa'), en: address('en'), ar: address('ar'), 'x-default': address('fa') },
    },
    openGraph: {
      title,
      description,
      type: 'website',
      siteName: 'FunTec',
      locale: { fa: 'fa_IR', en: 'en_US', ar: 'ar_SA' }[locale],
      url: address(locale),
      images,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}

const aliases = new Set(['فلای-بال', 'فلاي-بال', 'fall-ball', 'fly-ball'])
async function getItems(locale, catalogue) {
  let rows = []
  if (process.env.DATABASE_URL) {
    try {
      rows = await getProductsData({ locale })
    } catch (error) {
      console.warn('Using bundled product catalogue', error.message)
    }
  }
  const defaults = new Map(catalogue.map((item) => [item.slug, item]))
  const selected = new Map()
  for (const row of rows.length ? rows : catalogue) {
    if (/اسلپر|هند ?اسپید|ایرهاکی/.test(row.name)) continue
    const slug = aliases.has(row.slug?.toLowerCase()) ? 'بسکتبال-شهربازی' : String(row.slug || row.id)
    if (selected.has(slug) && slug !== row.slug) continue
    const fallback = defaults.get(slug)
    const comingSoon = row.name?.includes('آتش نشان')
    selected.set(slug, {
      slug,
      name: row.name || fallback?.name || slug.replaceAll('-', ' '),
      short_description: row.short_description || fallback?.short_description || '',
      image: row.images?.[0] || fallback?.images[0] || '/seo-hero.webp',
      category: fallback?.category || 'active',
      color: fallback?.color || '#89b9ff',
      href: comingSoon ? null : getUrl(locale, path + '/' + encodeURIComponent(slug)),
    })
  }
  return [...selected.values()]
}

function schema(locale, products) {
  const url = address(locale)
  const nav = copy[locale].nav
  const items = products
    .filter((p) => p.href)
    .map(({ href, name }, i) => ({ '@type': 'ListItem', position: i + 1, name, url: siteUrl + href }))
  const trail = {
    '@type': 'BreadcrumbList',
    '@id': url + '#breadcrumb',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: nav.home, item: siteUrl + getUrl(locale, '/') },
      { '@type': 'ListItem', position: 2, name: nav.products, item: url },
    ],
  }
  const graph = [
    trail,
    {
      '@type': 'CollectionPage',
      url,
      name: nav.products,
      description: labels[locale].intro,
      inLanguage: locale,
      breadcrumb: { '@id': trail['@id'] },
      mainEntity: { '@type': 'ItemList', numberOfItems: items.length, itemListElement: items },
    },
  ]
  if (locale === 'fa')
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    })
  return { '@context': 'https://schema.org', '@graph': graph }
}

export default async function ProductsPage({ params }) {
  const { locale } = await params
  if (!Object.hasOwn(labels, locale)) notFound()
  const catalogue = getCatalogue(locale)
  const [
    items,
    {
      default: { list },
    },
  ] = await Promise.all([getItems(locale, catalogue), import('@/locales/' + locale + '/products.json')])
  const t = copy[locale]
  return (
    <div className={base.page} id="top">
      <link
        rel="preload"
        href="/fonts/YekanBakh-Black.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      <link
        rel="preload"
        href="/fonts/YekanBakh-Regular.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema(locale, items)) }}
      />
      <a className={base.skip} href="#main">
        {t.skip}
      </a>
      <Header
        locale={locale}
        nav={t.nav}
        currentPath={path}
        featured={t.featured}
        products={[catalogue[0], catalogue[1], catalogue[2], catalogue[6]]}
      />
      <Products locale={locale} items={items} list={list} />
    </div>
  )
}
