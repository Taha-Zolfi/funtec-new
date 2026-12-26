import Image from 'next/image'
import { ChevronLeft, ChevronRight, House } from 'lucide-react'
import { getCatalogue } from '@/lib/catalogue'
import { canonicalUrl, getUrl, siteUrl } from '@/lib/utils'
import { serializeJsonLd } from '@/lib/serializeJsonLd'
import Header from '../_landing/Header'
import { SiteFooter, internationalNumber } from '../_landing/Information'
import { copy } from '../_landing/copy'
import base from '../_landing/landing.module.css'
import s from './company.module.css'

export function companyMetadata(locale, page, { title, description }) {
  const canonical = canonicalUrl(locale, '/' + page)
  const image = '/images/company/' + page + '-' + locale + '.jpg'
  const index = locale === 'fa'
  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    robots: {
      index,
      follow: true,
      googleBot: {
        index,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: 'FunTec',
      type: 'website',
      locale: { fa: 'fa_IR', ar: 'ar_SA', en: 'en_US' }[locale],
      images: [{ url: image, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

function schema(locale, page, text, contact) {
  const { nav } = copy[locale]
  const meta = companyMetadata(locale, page, text)
  const url = meta.alternates.canonical
  const org = { '@id': siteUrl + '/#organization' }
  const breadcrumb = { '@id': url + '#breadcrumb' }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...org,
        '@type': 'Organization',
        name: 'FunTec',
        alternateName: ['فان‌تک', 'فان تك'],
        url: siteUrl,
        logo: siteUrl + '/logo.png',
        sameAs: contact.socialLinks.map(({ href }) => href),
        address: contact.addresses.map(({ title, text }) => ({
          '@type': 'PostalAddress',
          name: title,
          streetAddress: text,
          addressLocality: 'Tehran',
          addressCountry: 'IR',
        })),
        contactPoint: contact.departments.flatMap(({ phones }, index) =>
          phones.map((phone) => ({
            '@type': 'ContactPoint',
            contactType: index === 0 ? 'sales' : 'customer support',
            telephone: internationalNumber(phone),
            url: canonicalUrl(locale, '/contact'),
          })),
        ),
      },
      {
        ...breadcrumb,
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', name: nav.home, position: 1, item: canonicalUrl(locale, '/') },
          { '@type': 'ListItem', name: nav[page], position: 2, item: url },
        ],
      },
      {
        '@type': page === 'about' ? 'AboutPage' : 'ContactPage',
        '@id': url + '#page',
        url,
        name: text.title,
        description: text.description,
        inLanguage: locale,
        isPartOf: { '@id': siteUrl + '/#website' },
        mainEntity: org,
        image: siteUrl + meta.openGraph.images[0].url,
        breadcrumb,
      },
    ],
  }
}

function Artwork({ page }) {
  const about = page === 'about'
  return (
    <div className={s.art} aria-hidden="true" dir="ltr">
      {about ? (
        <svg viewBox="0 0 640 480" fill="none" stroke="currentColor">
          <circle cx="320" cy="240" r="262" strokeDasharray="3 7" />
          <circle cx="320" cy="240" r="235" />
          <path d="M10 80h620M10 400h620M80 0v480M560 0v480" opacity=".55" />
          <path
            d="M68 80h24m-12-12v24M548 80h24m-12-12v24M68 400h24m-12-12v24M548 400h24m-12-12v24"
            stroke="#91beff"
            strokeWidth="2"
          />
        </svg>
      ) : (
        <svg viewBox="0 0 700 340" fill="none" stroke="currentColor" strokeLinecap="round">
          <defs>
            <linearGradient id="wave">
              <stop stopColor="#598bff" stopOpacity="0" />
              <stop offset=".18" stopColor="#81beff" />
              <stop offset=".5" stopColor="#2c5aff" />
              <stop offset=".82" stopColor="#81beff" />
              <stop offset="1" stopColor="#598bff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle cx="350" cy="170" r="157" />
          <circle cx="350" cy="170" r="184" strokeDasharray="2 9" />
          <path
            stroke="url(#wave)"
            strokeWidth="4"
            d={Array.from({ length: 87 }, (_, i) => {
              const h = 2 + 55 * Math.sin(i / 6) ** 2 * Math.cos(i / 2.8) ** 2
              return 'M' + (i * 8 + 6) + ' ' + (170 - Math.round(h)) + 'v' + 2 * Math.round(h)
            }).join('')}
          />
        </svg>
      )}
      <Image
        src={about ? '/images/landing/investment-blueprint.webp' : '/images/landing/concierge.webp'}
        alt=""
        width={about ? 600 : 540}
        height={about ? 479 : 528}
        unoptimized
        preload
      />
    </div>
  )
}

export default function CompanyPage({ locale, page, text, contact, actions, children }) {
  const t = copy[locale]
  const products = getCatalogue(locale)
  const Chevron = locale === 'en' ? ChevronRight : ChevronLeft
  return (
    <div className={base.page} id="top" dir={locale === 'en' ? 'ltr' : 'rtl'}>
      <link
        rel="preload"
        href="/fonts/YekanBakh-Black.woff2"
        as="font"
        type="font/woff2"
        crossOrigin="anonymous"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema(locale, page, text, contact)) }}
      />
      <a className={base.skip} href="#main">
        {t.skip}
      </a>
      <Header
        locale={locale}
        nav={t.nav}
        featured={t.featured}
        currentPath={'/' + page}
        products={[products[0], products[1], products[2], products[6]]}
      />
      <main className={s.main} id="main">
        <header className={s.hero} data-page={page}>
          <div className={base.wrap}>
            <div className={s.intro}>
              <nav className={s.trail} aria-label={t.nav[page]}>
                <a href={getUrl(locale, '/')}>
                  <House size={16} />
                  {t.nav.home}
                </a>
                <Chevron size={15} />
                <span aria-current="page">{t.nav[page]}</span>
              </nav>
              <h1>
                {text.heading} <span>{text.brand}</span>
              </h1>
              <p>{text.lead}</p>
              <div className={s.actions}>{actions}</div>
            </div>
            <Artwork page={page} />
          </div>
        </header>
        <div className={base.wrap}>{children}</div>
      </main>
      <div className={base.wrap}>
        <SiteFooter locale={locale} t={t} contact={contact} />
      </div>
    </div>
  )
}
