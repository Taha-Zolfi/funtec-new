import Link from 'next/link'
import { ArrowUpLeft, ArrowLeft, ArrowRight } from 'lucide-react'
import { getUrl } from '@/lib/utils'
import { attractions } from '../attractions'

export const copy = (locale, fa, en, ar) => ({ fa, en, ar })[locale] || fa
export const number = (n) => String(n).padStart(2, '0')
export function Wordmark() {
  return (
    <strong className="r-logo" dir="ltr" aria-label="FunTec">
      <svg viewBox="0 0 42 38" aria-hidden="true">
        <path fill="currentColor" d="M12 2H42L34 11H9L2 2H12ZM10 15H35L26 24H19L6 38Z" />
      </svg>
      FUN<span>TEC</span>
    </strong>
  )
}
export function Sign({ children }) {
  return (
    <span className="r-sign">
      <i aria-hidden="true" />
      {children}
    </span>
  )
}
export function Jump({ href, children, ghost = false }) {
  return (
    <Link prefetch={false} href={href} className={'r-jump' + (ghost ? ' ghost' : '')}>
      {children}
      <ArrowUpLeft size={20} />
    </Link>
  )
}
export function Title({ tag, title, children }) {
  return (
    <div className="r-title">
      <div>
        {tag && <Sign>{tag}</Sign>}
        <h2>{title}</h2>
      </div>
      {children}
    </div>
  )
}
export function cover(a) {
  const index = attractions.findIndex((x) => x.slug === a.slug)
  return index >= 0 && index < 4 ? '/studio/' + index + '.webp' : a.image
}
export function Poster({ a, locale, index, src, sub }) {
  return (
    <Link
      className="r-poster"
      prefetch={false}
      href={getUrl(locale, '/products/' + a.slug)}
      style={{ '--paint': a.color }}
    >
      <img loading="lazy" decoding="async" src={src || cover(a)} alt="" />
      <span className="r-id" dir="ltr">
        {number(index + 1)} / {a.en}
      </span>
      <div>
        <small>{sub || (locale === 'fa' ? a.category : a.en)}</small>
        <h3>{a[locale]}</h3>
      </div>
      <ArrowUpLeft />
    </Link>
  )
}
export function More({ href, children }) {
  return (
    <Link className="r-more" href={href}>
      {children}
      <ArrowLeft size={20} />
    </Link>
  )
}
export function Rail({ locale }) {
  return (
    <div className="r-strip">
      <div>
        {attractions.slice(0, 8).map((a) => (
          <Link key={a.slug} prefetch={false} href={getUrl(locale, '/products/' + a.slug)}>
            {a[locale]}
            <span aria-hidden="true">✳</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
