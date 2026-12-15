import Link from 'next/link'
import { ArrowUpLeft, ArrowLeft, ArrowRight } from 'lucide-react'
import { getUrl } from '@/lib/utils'
import { attractions } from '../attractions'

export default function Showcase({ locale }) {
  const [title, all] = {
    fa: ['محصولات منتخب', 'همه محصولات'],
    ar: ['منتجات مختارة', 'كل المنتجات'],
    en: ['Featured attractions', 'All products'],
  }[locale]
  return (
    <section className="ft-wrap ft-show">
      <div>
        <h2>{title}</h2>
        <Link href={getUrl(locale, '/products')}>
          {all}
          {locale === 'en' ? <ArrowRight /> : <ArrowLeft />}
        </Link>
      </div>
      <div>
        {attractions.slice(0, 4).map((a) => (
          <Link
            prefetch={false}
            key={a.slug}
            href={getUrl(locale, '/products/' + a.slug)}
            style={{ '--tone': a.color }}
          >
            <img src={a.image} loading="lazy" alt="" />
            <span>
              <small>{locale === 'fa' ? a.category : a.en}</small>
              {a[locale]}
            </span>
            <ArrowUpLeft />
          </Link>
        ))}
      </div>
    </section>
  )
}
