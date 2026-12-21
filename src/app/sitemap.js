import { getNewsWithSlugs, getProductsWithSlugs } from '@/lib/data'
import { getCatalogue } from '@/lib/catalogue'
import { HARDCODED_NEWS_SLUGS } from '@/lib/staticContent'
import { featureBySlug, featureGuides, featurePath } from './[locale]/news/features/content'
import { getUrl, siteUrl } from '@/lib/utils'

export const dynamic = 'force-dynamic'

const locales = ['fa', 'en', 'ar']
// These legacy detail pages only permit indexing in Persian.
const faOnly = new Set(['آتش-نشان', 'خانه-کودک', 'تیراندازی-چهار-نفره', 'فان-تاچ', 'بسکتبال-شهربازی', 'بیل-مکانیکی'])
const basketballAliases = new Set(['فلای-بال', 'فلاي-بال', 'fall-ball', 'fly-ball'])

function pages(path, languages = locales) {
  return languages.map(locale => ({ url: siteUrl + getUrl(locale, path) }))
}

export default async function sitemap() {
  const productSlugs = new Set(getCatalogue().map(item => item.slug))
  const articlePaths = new Set(HARDCODED_NEWS_SLUGS.map(slug => '/fa/news/' + encodeURIComponent(slug)))

  // Built-in pages are still discoverable during a database outage. The
  // catalogue's synthetic dates are not page modification timestamps.
  if (process.env.DATABASE_URL) {
    const [products, news] = await Promise.allSettled([getProductsWithSlugs(), getNewsWithSlugs()])
    for (const product of products.value ?? []) {
      const slug = product.slug || product.id
      productSlugs.add(basketballAliases.has(slug) ? 'بسکتبال-شهربازی' : slug)
    }
    for (const { id, slug, locale } of news.value ?? []) {
      if (locales.includes(locale) && !HARDCODED_NEWS_SLUGS.includes(slug) && !featureBySlug.has(slug)) {
        articlePaths.add('/' + locale + '/news/' + encodeURIComponent(slug || id))
      }
    }
  }

  const languages = { fa: siteUrl + '/', en: siteUrl + '/en', ar: siteUrl + '/ar', 'x-default': siteUrl + '/' }
  return [
    ...pages('/').map(page => ({ ...page, alternates: { languages } })),
    ...pages('/about'), ...pages('/contact'),
    ...pages('/products'), ...pages('/blog'),
    ...Array.from(productSlugs).flatMap(slug => {
      return pages('/products/' + encodeURIComponent(slug), faOnly.has(slug) ? ['fa'] : locales)
    }),
    ...Array.from(articlePaths, path => ({ url: siteUrl + path })),
    ...featureGuides.map(({ slug }) => ({ url: siteUrl + featurePath(slug) })),
  ]
}
