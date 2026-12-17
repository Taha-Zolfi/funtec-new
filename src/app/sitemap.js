import { getNewsWithSlugs, getProductsWithSlugs } from '@/lib/data'
import { getCatalogue } from '@/lib/catalogue'
import { HARDCODED_NEWS_SLUGS } from '@/lib/staticContent'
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
  const newsSlugs = new Set(HARDCODED_NEWS_SLUGS)

  // Built-in pages are still discoverable during a database outage. The
  // catalogue's synthetic dates are not page modification timestamps.
  if (process.env.DATABASE_URL) {
    const [products, news] = await Promise.allSettled([getProductsWithSlugs(), getNewsWithSlugs()])
    for (const product of products.value ?? []) {
      const slug = product.slug || product.id
      productSlugs.add(basketballAliases.has(slug) ? 'بسکتبال-شهربازی' : slug)
    }
    for (const article of news.value ?? []) newsSlugs.add(article.slug || article.id)
  }

  const languages = { fa: siteUrl + '/', en: siteUrl + '/en', ar: siteUrl + '/ar', 'x-default': siteUrl + '/' }
  return [
    ...pages('/').map(page => ({ ...page, alternates: { languages } })),
    ...pages('/about'), ...pages('/contact'),
    ...pages('/products', ['fa']), ...pages('/news', ['fa']),
    ...Array.from(productSlugs).flatMap(slug => {
      return pages('/products/' + encodeURIComponent(slug), faOnly.has(slug) ? ['fa'] : locales)
    }),
    ...Array.from(newsSlugs, slug => ({ url: siteUrl + '/fa/news/' + encodeURIComponent(slug) })),
  ]
}
