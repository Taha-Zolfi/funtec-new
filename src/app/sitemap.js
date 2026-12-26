import { getNewsWithSlugs, getProductsWithSlugs } from '@/lib/data'
import { features } from './[locale]/news/custom/features'
import { getCatalogue } from '@/lib/catalogue'
import { HARDCODED_NEWS_SLUGS } from '@/lib/staticContent'
import { canonicalUrl, articlePath } from '@/lib/utils'

export const dynamic = 'force-dynamic'

export default async function sitemap() {
  const urls = new Set()
  const add = path => urls.add(canonicalUrl('fa', path))
  const product = slug => add('/products/' + encodeURIComponent(slug))
  const article = slug => add(articlePath('fa', slug))
  for (const path of ['/', '/about', '/contact', '/products', '/blog', '/catalogue']) add(path)
  for (const { slug } of getCatalogue()) product(slug)
  HARDCODED_NEWS_SLUGS.forEach(article)
  if (!process.env.DATABASE_URL) features.forEach(({ slug }) => article(slug))

  if (process.env.DATABASE_URL) {
    const [products, news] = await Promise.allSettled([getProductsWithSlugs(), getNewsWithSlugs()])
    for (const { slug, id, has_fa } of products.value ?? []) {
      if (has_fa) product(slug || id)
    }
    for (const { slug, id, locale } of news.value ?? []) {
      if (locale === 'fa') article(slug || id)
    }
  }
  return Array.from(urls, url => ({ url }))
}
