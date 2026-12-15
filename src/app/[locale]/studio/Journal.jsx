import Link from 'next/link'
import { ArrowUpLeft } from 'lucide-react'
import { copy } from './Kit'
export default function Journal({ items, locale }) {
  return (
    <div className="r-journal">
      {items.map((a, i) => (
        <Link prefetch={false} key={a.slug || a.id} href={'/' + locale + '/news/' + (a.slug || a.id)}>
          <img loading={i ? 'lazy' : 'eager'} src={a.image || '/seo-hero.webp'} alt="" />
          <div>
            <small>
              {a.category || 'FUNTEC'}　
              {a.created_at && new Date(a.created_at).toLocaleDateString(locale, { timeZone: 'UTC' })}　
              {a.author}
            </small>
            <h3>
              {a.title} <ArrowUpLeft size={22} />
            </h3>
            {a.excerpt && <p>{a.excerpt}</p>}
            <span>
              {copy(locale, 'مطالعه', 'Read', 'اقرأ')} ·{' '}
              {Math.max(1, Math.ceil((a.excerpt || '').split(' ').length / 100))}{' '}
              {copy(locale, 'دقیقه', 'min', 'دقيقة')}
            </span>
          </div>
        </Link>
      ))}
    </div>
  )
}
