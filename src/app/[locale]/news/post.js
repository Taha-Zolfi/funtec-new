import { cache } from 'react'
import { notFound, permanentRedirect, redirect } from 'next/navigation'
import { getNewsItemData } from '@/lib/data'
import { siteUrl, getUrl, articlePath as address } from '@/lib/utils'
import { getArticles } from '../blog/articles'
import { labels } from '../blog/copy'
import { copy } from '../_landing/copy'
import { guideBySlug, chapters } from './guides'
import { featureFor, featureSummary, usesOriginalBody } from './feature'
import { description, prepareStory } from './cms'

const languages = ['fa', 'en', 'ar']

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
  const feature = featureFor(locale, slug)
  if (!process.env.DATABASE_URL) {
    if (!feature) notFound()
    return featuredPost(feature)
  }
  const item = await getNewsItemData(slug)
  if (!item) notFound()
  const translations = languages.filter((lang) => item.translations[lang]?.title?.trim())
  if (!translations.length) notFound()
  const key = String(item.slug || item.id)
  if (!translations.includes(locale)) redirect(address(translations[0], key))
  if (slug !== key) permanentRedirect(address(locale, key))
  const translation = item.translations[locale]
  const story = prepareStory(translation.content, translation.title)
  const current = { ...translation, image: item.image }
  const summary = feature ? featureSummary(feature, current) : current
  const { title, excerpt } = summary
  if (feature && usesOriginalBody(feature, story)) {
    return featuredPost(feature, summary, item, translations)
  }
  const lead = (excerpt || '').trim().replace(/\s+/g, ' ')
  return {
    ...story,
    translations,
    title: title.trim(),
    topic: 'news',
    video: item.video,
    excerpt: lead,
    description: description(lead || story.text || title),
    image: /^(?:\/(?!\/)|https?:\/\/)/i.test(summary.image) ? summary.image : '/images/blog/cover.jpg',
    published: item.created_at ? new Date(item.created_at).toISOString() : undefined,
    minutes: Math.max(1, Math.ceil(wordCount(story.text) / 200)),
  }
}

function featuredPost(feature, summary = featureSummary(feature), item, translations = ['fa']) {
  const { title, excerpt, image } = summary
  const cover = /^(?:\/(?!\/)|https?:\/\/)/i.test(image) ? image : feature.image
  return {
    title,
    excerpt,
    translations,
    topic: 'news',
    image: cover,
    alt: cover === feature.image ? feature.heroAlt : title,
    video: item?.video,
    published: item?.created_at ? new Date(item.created_at).toISOString() : feature.published,
    description: description(excerpt || title),
    feature,
    sections: feature.sections,
    minutes: Math.max(1, Math.ceil(wordCount(feature.sections) / 200)),
    toc: feature.sections.map(({ id, title }) => ({ id, title })),
  }
}

function bundledPost(guide, entry) {
  const sections = chapters(guide)
  const date = entry.timestamp ? new Date(entry.timestamp).toISOString().slice(0, 10) : undefined
  return {
    ...entry,
    sections,
    guide,
    translations: ['fa'],
    published: guide.revised ? guide.published : date,
    modified: guide.revised ? date : undefined,
    description: description(entry.excerpt || entry.title),
    minutes: Math.max(1, Math.ceil(wordCount(sections) / 200)),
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
  const guide = guideBySlug.get(slug)
  if (guide && locale !== 'fa') permanentRedirect(address('fa', slug))
  const [articles, cms] = await Promise.all([getArticles(locale), guide ? null : cmsPost(slug, locale)])
  const path = address(locale, slug)
  const post =
    cms ||
    bundledPost(
      guide,
      articles.find((item) => item.href === path),
    )
  const related = articles
    .filter((item) => item.href !== path)
    .sort((a, b) => Number(b.topic === post.topic) - Number(a.topic === post.topic))
    .slice(0, 2)
  return {
    ...post,
    path,
    slug,
    locale,
    related,
    canonical: siteUrl + path,
    alt: post.alt || guide?.heroAlt || post.title,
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
  const { locale, canonical, description, image, alt, category } = post
  const brand = labels[locale].brand
  const title = post.feature && post.title.includes(brand) ? post.title : post.title + ' | ' + brand
  const images = [{ url: new URL(image, siteUrl).href, alt }]
  const alternates = { canonical }
  return {
    title: { absolute: title },
    description,
    alternates,
    robots: {
      index: locale === 'fa',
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
    '@id': siteUrl + '/#organization',
    name: labels[locale].brand,
    url: home,
    logo: { '@type': 'ImageObject', url: siteUrl + '/images/landing/logo.webp' },
  }
  const graph = [
    {
      '@type': 'BreadcrumbList',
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
      author: brand,
      publisher: brand,
      isPartOf: { '@id': archive + '#page' },
      image: [new URL(image, siteUrl).href, ...(guide?.gallery || []).map((item) => siteUrl + item.src)],
      hasPart:
        post.feature &&
        post.toc.map(({ id, title }) => ({
          '@type': 'WebPageElement',
          name: title,
          url: canonical + '#' + id,
        })),
      datePublished: post.published,
      dateModified: post.modified,
    },
  ]
  if (guide?.faqs?.length)
    graph.push({
      '@type': 'FAQPage',
      mainEntity: guide.faqs.map(({ question, answer }) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    })
  return { '@context': 'https://schema.org', '@graph': graph }
}
