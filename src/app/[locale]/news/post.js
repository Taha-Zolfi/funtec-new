import { cache } from 'react'
import { notFound, permanentRedirect, redirect } from 'next/navigation'
import { getNewsItemData } from '@/lib/data'
import { siteUrl, getUrl } from '@/lib/utils'
import { getArticles } from '../blog/articles'
import { labels } from '../blog/copy'
import { copy } from '../_landing/copy'
import { products } from './custom/prices'
import { editions } from './editions'
import { guideBySlug, chapters } from './guides'
import { featureBySlug, featureGuides, featurePublication } from './features/content'
import { description, prepareStory } from './cms'

const languages = ['fa', 'en', 'ar']
const address = (lang, slug) => '/' + lang + '/news/' + encodeURIComponent(slug)

function wordCount(value) {
  if (typeof value === 'string') return value.trim().split(/\s+/).length
  if (value && typeof value === 'object') {
    return Object.entries(value).reduce(
      (sum, [key, child]) =>
        sum + (['id', 'href', 'src', 'alt', 'image', 'icon', 'tool'].includes(key) ? 0 : wordCount(child)),
      0,
    )
  }
  return 0
}

async function cmsPost(slug, locale) {
  if (!process.env.DATABASE_URL) notFound()
  const item = await getNewsItemData(slug)
  if (!item) notFound()
  const translations = languages.filter((lang) => item.translations[lang]?.title?.trim())
  if (!translations.length) notFound()
  const key = String(item.slug || item.id)
  if (!translations.includes(locale)) redirect(address(translations[0], key))
  if (slug !== key) permanentRedirect(address(locale, key))
  const { title, excerpt, content } = item.translations[locale]
  const story = prepareStory(content, title)
  const lead = (excerpt || '').trim().replace(/\s+/g, ' ')
  return {
    ...story,
    translations,
    title: title.trim(),
    topic: 'news',
    video: item.video,
    excerpt: lead,
    description: description(lead || story.text || title),
    image: /^(?:\/(?!\/)|https?:\/\/)/i.test(item.image) ? item.image : '/images/blog/cover.jpg',
    published: item.created_at ? new Date(item.created_at).toISOString() : undefined,
    minutes: Math.max(1, Math.ceil(wordCount(story.text) / 200)),
  }
}

function bundledPost(guide, entry) {
  const sections = chapters(guide)
  const priceList = sections.some((section) => section.blocks.some((block) => block.tool === 'prices'))
  const words =
    wordCount(sections) +
    (priceList ? wordCount(products.map(({ name, subtitle, features }) => [name, subtitle, features])) : 0)
  const summary = editions[guide.edition].description || guide.description
  const date = entry.timestamp ? new Date(entry.timestamp).toISOString().slice(0, 10) : undefined
  return {
    ...entry,
    sections,
    guide,
    translations: ['fa'],
    published: guide.revised ? guide.published : date,
    modified: guide.revised ? date : undefined,
    description: description(summary || entry.excerpt || entry.title),
    words,
    minutes: Math.max(1, Math.ceil(words / 200)),
    toc: sections.map(({ id, title }) => ({ id, title })),
  }
}

// Metadata and the body must use exactly the same snapshot. In particular,
// one request for a CMS article should only increment its view count once.
export const readPost = cache(async (locale, rawSlug) => {
  if (!languages.includes(locale)) notFound()
  let slug
  try {
    slug = decodeURIComponent(rawSlug)
  } catch {
    notFound()
  }
  const feature = featureBySlug.get(slug)
  const guide = feature || guideBySlug.get(slug)
  if (guide && locale !== 'fa') permanentRedirect(address('fa', slug))
  const [articles, cms] = await Promise.all([getArticles(locale), guide ? null : cmsPost(slug, locale)])
  const path = address(locale, slug)
  const entry = articles.find((item) => item.href === path)
  const post = feature ? {
    ...entry,
    guide,
    feature,
    description: feature.description,
    published: featurePublication,
    translations: ['fa'],
    words: wordCount([feature.summary, feature.sections, feature.faqs]),
    toc: [
      { id: 'tool', title: feature.toolName },
      ...feature.sections.map(([id, title]) => ({ id, title })),
      { id: 'faq', title: 'پرسش‌های متداول' },
    ],
  } : cms ||
    bundledPost(
      guide,
      entry,
    )
  const suggested = guide?.related.map((slug) => address('fa', slug)) || []
  if (guide && !feature) {
    const linkedFeature = featureGuides.find((item) => item.related.includes(slug))
    if (linkedFeature) suggested.unshift(address('fa', linkedFeature.slug))
  }
  function relevance(item) {
    const rank = suggested.indexOf(item.href)
    return rank < 0 ? Number(item.topic === post.topic) : suggested.length + 1 - rank
  }
  const related = articles
    .filter((item) => item.href !== path)
    .sort((a, b) => relevance(b) - relevance(a))
    .slice(0, 2)
  return {
    ...post,
    minutes: post.minutes || Math.max(1, Math.ceil(post.words / 200)),
    path,
    slug,
    locale,
    related,
    canonical: siteUrl + path,
    alt: feature?.alt || guide?.heroAlt || post.title,
    category: labels[locale].categories[post.topic],
    languagePaths: Object.fromEntries(
      languages.map((lang) => [
        lang,
        post.translations.includes(lang) ? address(lang, slug) : getUrl(lang, '/blog'),
      ]),
    ),
  }
})

export function metadata(post) {
  const { locale, canonical, description, image, alt, translations, languagePaths, category } = post
  const title = post.title + ' | ' + labels[locale].brand
  const images = [{ url: new URL(image, siteUrl).href, alt }]
  const alternates = { canonical }
  if (translations.length > 1) {
    alternates.languages = Object.fromEntries(
      translations.map((lang) => [lang, siteUrl + languagePaths[lang]]),
    )
    alternates.languages['x-default'] = siteUrl + languagePaths[translations[0]]
  }
  return {
    title: { absolute: title },
    description,
    alternates,
    ...(post.guide && {
      authors: [{ name: labels[locale].brand, url: siteUrl + getUrl(locale, '/about') }],
      category,
    }),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      type: 'article',
      title,
      description,
      url: canonical,
      siteName: 'FunTec',
      images,
      locale: { fa: 'fa_IR', ar: 'ar_SA', en: 'en_US' }[locale],
      publishedTime: post.published,
      modifiedTime: post.modified,
      section: category,
      authors: [siteUrl + getUrl(locale, '/about')],
      videos: post.video ? [{ url: new URL(post.video, siteUrl).href }] : undefined,
    },
    twitter: { card: 'summary_large_image', title, description, images },
  }
}

export function schema(post) {
  const { canonical, title, image, description, locale, category, guide } = post
  const home = siteUrl + getUrl(locale, '/')
  const archive = siteUrl + getUrl(locale, '/blog')
  const brand = {
    '@type': 'Organization',
    name: labels[locale].brand,
    url: home,
    logo: { '@type': 'ImageObject', url: siteUrl + '/images/landing/logo.webp' },
  }
  const graph = [
    {
      '@type': 'BreadcrumbList',
      ...(guide && { '@id': canonical + '#breadcrumb' }),
      itemListElement: [
        [copy[locale].nav.home, home],
        [copy[locale].news, archive],
        [title, canonical],
      ].map(([name, item], index) => ({ '@type': 'ListItem', name, item, position: index + 1 })),
    },
    {
      '@type': 'BlogPosting',
      '@id': canonical + '#article',
      mainEntityOfPage: canonical,
      url: canonical,
      headline: title,
      description,
      inLanguage: locale,
      articleSection: category,
      author: guide ? { ...brand, url: siteUrl + getUrl(locale, '/about') } : brand,
      publisher: brand,
      isPartOf: { '@id': archive + '#page' },
      image: [
        ...new Set([
          new URL(image, siteUrl).href,
          ...(guide?.gallery || []).map((item) => siteUrl + item.src),
          ...(post.sections || []).flatMap((section) =>
            section.blocks.filter((block) => block.src).map((block) => siteUrl + block.src),
          ),
        ]),
      ],
      ...(guide && {
        wordCount: post.words,
        timeRequired: 'PT' + post.minutes + 'M',
        hasPart: post.toc.map(({ id, title }) => ({
          '@type': 'WebPageElement',
          name: title,
          url: canonical + '#' + id,
        })),
      }),
      datePublished: post.published,
      dateModified: post.modified,
    },
  ]
  if (guide) {
    graph.push({
      '@type': 'WebPage',
      '@id': canonical,
      url: canonical,
      name: title,
      inLanguage: locale,
      breadcrumb: { '@id': canonical + '#breadcrumb' },
      mainEntity: { '@id': canonical + '#article' },
      relatedLink: post.related.map((item) => siteUrl + item.href),
    })
  }
  if (guide?.faqs?.length)
    graph.push({
      '@type': 'FAQPage',
      '@id': canonical + (guide.faqTitle ? '#faq-title' : '#faq'),
      inLanguage: locale,
      mainEntity: guide.faqs.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    })
  return { '@context': 'https://schema.org', '@graph': graph }
}
