import { siteUrl, getUrl } from '@/lib/utils'
import { copy } from './copy'

const locales = { fa: 'fa_IR', ar: 'ar_SA', en: 'en_US' }
const coverImage = (locale) => '/images/landing/share-' + locale + '.jpg'

export function homeMetadata(locale) {
  const { title, description } = copy[locale]
  const shareImage = coverImage(locale)
  const canonical = getUrl(locale, '/')
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical,
      languages: { fa: '/', en: '/en', ar: '/ar', 'x-default': '/' },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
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
      type: 'website',
      siteName: 'FunTec',
      locale: locales[locale],
      alternateLocale: Object.values(locales).filter((value) => value !== locales[locale]),
      images: [{ url: shareImage, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [shareImage] },
  }
}

export function homeSchema(locale, products, questions, guide, video, contact) {
  const t = copy[locale]
  const url = siteUrl + getUrl(locale, '/')
  const org = { '@id': siteUrl + '/#organization' }
  const site = { '@id': siteUrl + '/#website' }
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
        address: contact.addresses.map(({ text }) => ({
          '@type': 'PostalAddress',
          addressLocality: 'Tehran',
          addressCountry: 'IR',
          streetAddress: text,
        })),
        sameAs: ['https://instagram.com/Funtec.co', 'https://t.me/funtec_co'],
        contactPoint: [
          { '@type': 'ContactPoint', contactType: 'sales', telephone: '+989191771727' },
          { '@type': 'ContactPoint', contactType: 'customer support', telephone: '+982133477355' },
        ],
      },
      {
        ...site,
        '@type': 'WebSite',
        name: 'FunTec',
        url: siteUrl,
        publisher: org,
        inLanguage: Object.keys(locales),
      },
      {
        '@type': 'WebPage',
        '@id': url + '#page',
        url,
        name: t.title,
        description: t.description,
        inLanguage: locale,
        isPartOf: site,
        about: org,
        image: siteUrl + coverImage(locale),
        mainEntity: { '@id': url + '#products' },
        hasPart: ['video', 'roadmap', 'investment', 'faq'].map((anchor) => ({ '@id': url + '#' + anchor })),
      },
      {
        '@type': 'VideoObject',
        '@id': url + '#video',
        name: video.title,
        description: video.lead,
        thumbnailUrl: siteUrl + '/laser-tag-mega-arena.webp',
        contentUrl: siteUrl + '/lazertagvid.mp4',
        uploadDate: '2026-02-16',
        duration: 'PT51S',
        publisher: org,
        inLanguage: locale,
      },
      {
        '@type': 'Article',
        '@id': url + '#investment',
        headline: guide.article.title,
        description: guide.article.lead,
        author: org,
        publisher: org,
        inLanguage: locale,
        image: siteUrl + '/seo-hero.webp',
        isPartOf: { '@id': url + '#page' },
      },
      {
        '@type': 'HowTo',
        '@id': url + '#roadmap',
        name: guide.roadmap.title,
        inLanguage: locale,
        step: [1, 2, 3, 4].map((position) => {
          const step = guide.roadmap['step' + position]
          return { '@type': 'HowToStep', position, name: step.title, text: step.desc }
        }),
      },
      {
        '@type': 'Service',
        provider: org,
        name: guide.roadmap.title,
        areaServed: { '@type': 'Country', name: 'Iran' },
        url: url + '#guide',
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: t.equipment,
          itemListElement: products.map(({ slug, name }) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Service', name, url: siteUrl + getUrl(locale, '/products/' + slug) },
          })),
        },
      },
      {
        '@type': 'ItemList',
        '@id': url + '#products',
        name: t.featured,
        itemListElement: products.map(({ slug, name }, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name,
          url: siteUrl + getUrl(locale, '/products/' + slug),
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': url + '#faq',
        inLanguage: locale,
        isPartOf: { '@id': url + '#page' },
        mainEntity: questions.map(({ question: name, answer: text }) => ({
          '@type': 'Question',
          name,
          acceptedAnswer: { '@type': 'Answer', text },
        })),
      },
    ],
  }
}
