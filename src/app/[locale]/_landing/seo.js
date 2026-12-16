import { siteUrl, getUrl } from '@/lib/utils'
import { copy } from './copy'

const locales = { fa: 'fa_IR', ar: 'ar_SA', en: 'en_US' }
const shareImage = '/images/landing/share.jpg'

export function homeMetadata(locale) {
  const { title, description, cover } = copy[locale]
  const canonical = getUrl(locale, '/')
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical,
      languages: { fa: '/', en: '/en', ar: '/ar', 'x-default': '/' },
    },
    robots: {
      index: true, follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
    },
    openGraph: {
      title, description, url: canonical, type: 'website', siteName: 'FunTec',
      locale: locales[locale],
      alternateLocale: Object.values(locales).filter(value => value !== locales[locale]),
      images: [{ url: shareImage, width: 1200, height: 630, alt: cover }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [shareImage] },
  }
}

export function homeSchema(locale, products) {
  const t = copy[locale]
  const url = siteUrl + getUrl(locale, '/')
  const org = { '@id': siteUrl + '/#organization' }
  const site = { '@id': siteUrl + '/#website' }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...org, '@type': 'Organization', name: 'FunTec', alternateName: ['فان‌تک', 'فان تك'],
        url: siteUrl, logo: siteUrl + '/logo.png',
        address: { '@type': 'PostalAddress', addressLocality: 'Tehran', addressCountry: 'IR' },
        sameAs: ['https://instagram.com/Funtec.co', 'https://t.me/funtec_co'],
        contactPoint: [
          { '@type': 'ContactPoint', contactType: 'sales', telephone: '+989191771727' },
          { '@type': 'ContactPoint', contactType: 'customer support', telephone: '+982133477355' },
        ],
      },
      { ...site, '@type': 'WebSite', name: 'FunTec', url: siteUrl, publisher: org, inLanguage: Object.keys(locales) },
      {
        '@type': 'WebPage', '@id': url + '#page', url, name: t.title, description: t.description,
        inLanguage: locale, isPartOf: site, about: org, image: siteUrl + shareImage,
        mainEntity: { '@id': url + '#products' },
      },
      {
        '@type': 'ItemList', '@id': url + '#products', name: t.featured,
        itemListElement: products.map(({ slug, name }, index) => ({
          '@type': 'ListItem', position: index + 1, name,
          url: siteUrl + getUrl(locale, '/products/' + slug),
        })),
      },
      {
        '@type': 'FAQPage', '@id': url + '#faq', inLanguage: locale, isPartOf: { '@id': url + '#page' },
        mainEntity: t.questions.map(([name, text]) => ({
          '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text },
        })),
      },
    ],
  }
}
