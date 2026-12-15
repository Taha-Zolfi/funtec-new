'use client'
import { useState, useRef, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { Phone, Menu, X, Search, ChevronDown, Globe2, ArrowUpLeft } from 'lucide-react'
import { getUrl } from '@/lib/utils'
import { attractions } from '../attractions'
import { Wordmark, copy, cover } from '../studio/Kit'

export const labels = {
  fa: [
    'خانه',
    'محصولات',
    'کاتالوگ',
    'مجله فان‌تک',
    'درباره ما',
    'تماس با ما',
    'مشاوره رایگان',
    'فارسی',
    'جست‌وجوی محصول',
    'فهرست',
    'همه محصولات',
    'محصولی پیدا نشد',
  ],
  en: [
    'Home',
    'Products',
    'Catalogue',
    'Journal',
    'About',
    'Contact',
    'Free consultation',
    'English',
    'Find a product',
    'Menu',
    'All products',
    'No results',
  ],
  ar: [
    'الرئيسية',
    'المنتجات',
    'الكتالوج',
    'المجلة',
    'من نحن',
    'اتصل بنا',
    'استشارة مجانية',
    'العربية',
    'ابحث عن منتج',
    'القائمة',
    'كل المنتجات',
    'لا توجد نتائج',
  ],
}
const urls = ['/', '/products', '/catalogue', '/news', '/about', '/contact']
export const clean = (s) =>
  s
    .toLowerCase()
    .replace(/ك/g, 'ک')
    .replace(/ي/g, 'ی')
    .replace(/[\s\u200c-]/g, '')
export default function Navbar2({ locale = 'fa' }) {
  const [panel, set] = useState(null),
    [q, query] = useState('')
  const header = useRef(),
    box = useRef()
  const path = usePathname().replace(/^\/(fa|ar|en)(?=\/|$)/, '') || '/'
  const t = labels[locale] || labels.fa
  useEffect(() => {
    function close(e) {
      if (e.key === 'Escape' || !header.current?.contains(e.target)) set(null)
    }
    document.addEventListener('keydown', close)
    document.addEventListener('pointerdown', close)
    return () => {
      document.removeEventListener('keydown', close)
      document.removeEventListener('pointerdown', close)
    }
  }, [])
  function toggle(id) {
    set(panel === id ? null : id)
  }
  const matches = attractions.filter((a) =>
    clean([a.fa, a.en, a.ar, a.category].join(' ')).includes(clean(q)),
  )
  return (
    <header
      className="r-head"
      ref={header}
      onClick={(e) => {
        if (e.target.closest('a')) set(null)
      }}
    >
      <div className="r-bound r-bar">
        <Link href={getUrl(locale, '/')}>
          <Wordmark />
        </Link>
        <nav className={panel === 'mobile' ? 'shown' : ''}>
          {urls.map((url, i) => (
            <div key={url}>
              <Link
                prefetch={false}
                href={getUrl(locale, url)}
                aria-current={path === url || path.startsWith(url + '/') ? 'page' : undefined}
              >
                {t[i]}
              </Link>
              {i === 1 && (
                <button
                  aria-label={t[1]}
                  aria-expanded={panel === 'products'}
                  onClick={() => toggle('products')}
                >
                  <ChevronDown size={16} />
                </button>
              )}
            </div>
          ))}
        </nav>
        <div className="r-tools">
          <button
            aria-label={t[8]}
            onClick={() => {
              query('')
              box.current.showModal()
            }}
          >
            <Search size={22} />
          </button>
          <button aria-label={t[7]} onClick={() => toggle('lang')} aria-expanded={panel === 'lang'}>
            <Globe2 size={20} />
            <span>{locale.toUpperCase()}</span>
          </button>
          {panel === 'lang' && (
            <div className="r-langs">
              {Object.keys(labels).map((l) => (
                <Link key={l} href={getUrl(l, path)}>
                  {labels[l][7]}
                </Link>
              ))}
            </div>
          )}
        </div>
        <Link className="r-call" href={getUrl(locale, '/contact')}>
          <Phone size={17} />
          {t[6]}
        </Link>
        <button
          className="r-menu"
          aria-label={t[9]}
          aria-expanded={panel === 'mobile'}
          onClick={() => toggle('mobile')}
        >
          {panel === 'mobile' ? <X /> : <Menu />}
        </button>
      </div>
      {panel === 'products' && (
        <div className="r-mega">
          <div className="r-bound">
            {attractions.map((a) => (
              <Link key={a.slug} href={getUrl(locale, '/products/' + a.slug)}>
                <i style={{ background: a.color }} />
                {a[locale]}
              </Link>
            ))}
            <Link href={getUrl(locale, '/products')}>
              {t[10]} <ArrowUpLeft />
            </Link>
          </div>
        </div>
      )}
      <dialog
        ref={box}
        className="r-dialog"
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            e.preventDefault()
            box.current.close()
          }
        }}
        aria-label={t[8]}
        onClick={(e) => {
          if (e.target === box.current || e.target.closest('a')) box.current.close()
        }}
      >
        <div>
          <label>
            <Search />
            <input
              autoFocus
              type="search"
              value={q}
              placeholder={t[8]}
              onChange={(e) => query(e.target.value)}
            />
            <button aria-label="Close" onClick={() => box.current.close()}>
              <X />
            </button>
          </label>
          {matches.map((a) => (
            <Link key={a.slug} href={getUrl(locale, '/products/' + a.slug)}>
              <img alt="" width={54} height={54} src={cover(a)} />
              {a[locale]}
              <ArrowUpLeft />
            </Link>
          ))}
          {!matches.length && <p>{t[11]}</p>}
        </div>
      </dialog>
    </header>
  )
}
