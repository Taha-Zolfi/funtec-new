import './blocks.css'
import MobileSales from './MobileSales'
import { getCatalogue } from '@/lib/catalogue'
import { getUrl, siteUrl } from '@/lib/utils'
import { serializeJsonLd } from '@/lib/serializeJsonLd'
import ProductPageShell from '@/app/admin/components/ProductPageShell'
import Header from '../../_landing/Header'
import { copy } from '../../_landing/copy'
import base from '../../_landing/landing.module.css'
import { themes, words, palette } from './themes'
import s from './detail.module.css'
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react'

const pathFor = (slug) => '/products/' + encodeURIComponent(slug)
const address = (locale, slug) => siteUrl + getUrl(locale, pathFor(slug))
export function detailMetadata(locale, slug, meta) {
  const canonical = address(locale, slug)
  const image = siteUrl + '/' + themes[slug].photo
  const title = meta.title.replace(/\s*[|–-]\s*(فان[ ‌]?تک|FunTec|فانتك)$/i, '')
  return {
    ...meta,
    title,
    alternates: {
      canonical,
      languages: {
        ...Object.fromEntries(['fa', 'en', 'ar'].map((lang) => [lang, address(lang, slug)])),
        'x-default': address('fa', slug),
      },
    },
    openGraph: { ...meta.openGraph, url: canonical, images: [{ url: image, alt: title }] },
    twitter: {
      ...meta.twitter,
      card: 'summary_large_image',
      title,
      description: meta.description,
      images: [image],
    },
  }
}

export default function Detail({ locale, slug, children }) {
  const all = getCatalogue(locale)
  const item = all.find((p) => p.slug === slug)
  const t = copy[locale]
  const url = address(locale, slug)
  const related = all
    .filter((p) => p !== item)
    .sort((a, b) => Number(b.category === item.category) - Number(a.category === item.category))
    .slice(0, 3)
  const Icon = locale === 'en' ? ArrowUpRight : ArrowUpLeft
  const crumbs = [
    [t.nav.home, siteUrl + getUrl(locale, '/')],
    [t.nav.products, siteUrl + getUrl(locale, '/products')],
    [item.name, url],
  ]
  const graph = [
    {
      '@type': 'BreadcrumbList',
      '@id': url + '#trail',
      itemListElement: crumbs.map(([name, item], i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name,
        item,
      })),
    },
    {
      '@type': 'WebPage',
      url,
      inLanguage: locale,
      name: item.name,
      breadcrumb: { '@id': url + '#trail' },
      mainEntity: { '@id': url + '#product' },
    },
    {
      '@type': 'Product',
      '@id': url + '#product',
      url,
      name: item.name,
      description: item.short_description,
      image: [...new Set([siteUrl + '/' + themes[slug].photo, siteUrl + item.images[0]])],
      brand: { '@type': 'Brand', name: 'FunTec' },
      manufacturer: { '@type': 'Organization', name: 'FunTec', url: siteUrl },
      ...(slug === 'بسکتبال-شهربازی'
        ? {
            name: {
              fa: 'دستگاه بسکتبال شهربازی فلای‌بال پنج‌نفره',
              en: 'Fly Ball Five-Player Arcade Basketball',
              ar: 'جهاز كرة السلة فلاي بول لخمسة لاعبين',
            }[locale],
            model: 'Fly Ball',
            alternateName: 'دربی بسکتبال فلای بال',
            description:
              'دستگاه بسکتبال شهربازی فان‌تک با پنج سبد مستقل روی یک سازه تمام‌فلزی، نمایشگر مرکزی و چهار حالت بازی.',
            image: [themes[slug].photo, ...themes[slug].gallery].map((image) => siteUrl + '/' + image),
            additionalProperty: [
              ['تعداد بازیکن', '۵ نفر هم‌زمان'],
              ['جنس بدنه', 'تمام فلز'],
              ['وزن سازه', 'بیش از یک تن فلز'],
              ['ابعاد', '۲۷۰ × ۳۲۰ × ۲۹۰ سانتی متر'],
              ['سناریوهای بازی', 'دوز، شمارش معکوس، رنگ‌ها، تایم‌دار'],
            ].map(([name, value]) => ({ '@type': 'PropertyValue', name, value })),
          }
        : {}),
    },
  ]
  return (
    <div dir={locale === 'en' ? 'ltr' : 'rtl'} className={base.page + ' ' + s.detail} style={palette(slug)}>
      <link
        rel="preload"
        href="/fonts/YekanBakh-Black.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({ '@context': 'https://schema.org', '@graph': graph }),
        }}
      />
      <a className={base.skip} href="#product">
        {t.skip}
      </a>
      <Header
        locale={locale}
        nav={t.nav}
        currentPath={pathFor(slug)}
        featured={t.featured}
        products={[all[0], all[1], all[2], all[6]]}
      />
      <ProductPageShell slug={slug} locale={locale}>
        <div className={s.story + ' product-story'} data-game={slug}>
          {children}
          <MobileSales locale={locale} />
        </div>
      </ProductPageShell>
      <section className={s.related} id="related">
        <h2>{words[locale][5]}</h2>
        <div>
          {related.map((p) => (
            <a key={p.slug} href={getUrl(locale, pathFor(p.slug))} style={palette(p.slug)}>
              <img className={s.relatedArt} loading="lazy" src={themes[p.slug].object} alt="" />
              <span>
                <b>
                  {p.name}
                  <small>{p.short_description}</small>
                </b>
                <Icon size={22} />
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}
