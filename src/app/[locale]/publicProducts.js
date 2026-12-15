import { getProductsData } from '@/lib/data'
import { attractions, buyingNotes } from './attractions'

// Keep the CMS authoritative, including its visibility and sort order.
export async function publicProducts(locale) {
  const rows = process.env.DATABASE_URL ? await getProductsData({ locale }) : []
  if (rows.length)
    return rows.map((row) => ({
      ...row,
      color: attractions.find((a) => a.slug === row.slug)?.color,
    }))
  return attractions.map((a) => ({
    id: a.slug,
    slug: a.slug,
    name: a[locale],
    images: [a.image],
    color: a.color,
    short_description: locale === 'fa' ? buyingNotes[a.slug] : a[locale],
  }))
}
